{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
    flake-parts.url = "github:hercules-ci/flake-parts";
  };

  outputs =
    inputs@{ flake-parts, ... }:
    flake-parts.lib.mkFlake { inherit inputs; } {

      systems = [
        "x86_64-linux"
        "aarch64-darwin"
      ];

      imports = [
        ./nix/modules/devshell-fragments.nix
        ./nix/go.nix
        ./nix/typescript.nix
      ];

      perSystem =
        {
          pkgs,
          config,
          lib,
          ...
        }:
        let
          merged = lib.foldl' lib.recursiveUpdate { } config.devShellFragments;
        in
        {
          devShells.default = pkgs.mkShell {
            inherit (merged) buildInputs packages shellHook;
          };
        };
    };
}

{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-parts.url = "github:hercules-ci/flake-parts";
    rust-overlay = {
      url = "github:oxalica/rust-overlay";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    inputs@{ flake-parts, ... }:
    flake-parts.lib.mkFlake { inherit inputs; } {
      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "x86_64-darwin"
        "aarch64-darwin"
      ];

      perSystem =
        {
          system,
          lib,
          ...
        }:
        let
          pkgs = import inputs.nixpkgs {
            inherit system;
            overlays = [ (import inputs.rust-overlay) ];
          };

          rustToolchain = pkgs.rust-bin.fromRustupToolchainFile ./rust-toolchain.toml;

          typescriptToolchain = with pkgs; [
            nodejs_24
            pnpm
          ];

          commonBuildInputs =
            with pkgs;
            [
              cargo-watch
              sqlx-cli
              pkg-config
              openssl
              hl-log-viewer
            ]
            ++ lib.optionals pkgs.stdenv.isDarwin [
              pkgs.apple-sdk
              pkgs.libiconv
            ];

        in
        {
          devShells.default = pkgs.mkShell {
            name = "strawberry";

            buildInputs = [
              rustToolchain
              typescriptToolchain
            ]
            ++ commonBuildInputs;

            shellHook = ''
              export PNPM_HOME="$HOME/.local/share/pnpm"
              export PATH="$PNPM_HOME:$PATH"
            '';
          };
        };
    };
}

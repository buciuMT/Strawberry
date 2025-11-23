{ lib, ... }:

{
  perSystem = {
    options.devShellFragments = lib.mkOption {
      type = lib.types.listOf (lib.types.attrs);
      default = [ ];
      description = "Fragments of devShell configuration merged into the default shell.";
    };
  };
}

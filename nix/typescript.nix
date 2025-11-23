{ ... }:
{
  perSystem =
    { pkgs, ... }:
    {
      devShellFragments = [
        {
          buildInputs = with pkgs; [
            nodejs_24
            pnpm
          ];

          shellHook = ''
            if ! pnpm list -g @antfu/ni >/dev/null 2>&1; then
              echo "Package `@antfu/ni` not found. Installing globally..."
              pnpm i -g @antfu/ni
            fi
          '';
        }
      ];
    };
}

{
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { nixpkgs, ... }:
    let
      inherit (nixpkgs) lib;
      each = f: lib.genAttrs [ "x86_64-linux" "aarch64-linux" ] (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = each (pkgs:
        let
          # Each file in nix/shell.d is a function of pkgs returning { packages, buildInputs, env }.
          parts = map (file: import (./nix/shell.d + "/${file}") pkgs) (lib.attrNames (builtins.readDir ./nix/shell.d));
          collect = key: lib.concatMap (part: part.${key} or [ ]) parts;
          env = lib.foldl' (all: part: all // (part.env or { })) { } parts;
          shell = extra: pkgs.mkShell (env // {
            packages = collect "packages" ++ extra;
            buildInputs = collect "buildInputs";
          });
        in
        {
          default = shell [ ];
          # `nix develop .#full`: Firefox for `pnpm assets` and the security tools, which only some tasks need:
          #   semgrep scan --metrics=off --config p/typescript src manifest.ts   static analysis (needs network)
          #   gitleaks git                                                      secrets in the git history
          #   osv-scanner scan source -L pnpm-lock.yaml                          vulnerable dependencies (network)
          full = shell (with pkgs; [ firefox semgrep gitleaks osv-scanner ]);
        });
    };
}

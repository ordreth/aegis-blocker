# Aegis's own tools. This file sorts before the others, so its pnpm is the one on PATH: package.json pins 11.x
# (nixpkgs' `pnpm` is 12), and a slightly older 11 is used as it is instead of downloading the pinned one.
pkgs: {
  packages = with pkgs; [ pnpm_11 zip unzip jq ];
  env.pnpm_config_pm_on_fail = "ignore";
}

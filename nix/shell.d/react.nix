pkgs: {
  packages = [ pkgs.nodejs_24 pkgs.pnpm ];
  env = {
    PLAYWRIGHT_BROWSERS_PATH = "${pkgs.playwright-driver.browsers}";
    PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS = "true";
    NIX_PLAYWRIGHT = pkgs.playwright-driver.version;
  };
}

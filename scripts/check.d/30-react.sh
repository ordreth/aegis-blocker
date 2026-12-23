# shellcheck shell=sh
# The project's package.json scripts are the contract: lint, typecheck, test, build, test:e2e, test:visual.
run web-install pnpm install --frozen-lockfile --prefer-offline
run web-lint pnpm run lint
run web-types pnpm run typecheck
run web-unit pnpm run test
if full; then
  run web-build pnpm run build
  # In the dev shell the browsers come from nixpkgs, so the package must be that version.
  run web-playwright sh -c 'test -z "${NIX_PLAYWRIGHT:-}" || grep -q "\"@playwright/test\": \"$NIX_PLAYWRIGHT\"" package.json || { echo "package.json must pin @playwright/test $NIX_PLAYWRIGHT"; exit 1; }'
  run web-e2e pnpm run test:e2e
  run web-visual pnpm run test:visual
fi

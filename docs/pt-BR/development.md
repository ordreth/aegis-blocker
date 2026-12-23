---
title: "Desenvolvimento"
description: "Os comandos, a stack e a organização do código-fonte."
group: "Project"
order: 4
source: "README.md"
source_hash: "e9632ce53fd1f109347a468812a8f3cc77dfde95f4a733c9c2bbe2b24c8cd91a"
---

```bash
pnpm dev          # Vite + CRXJS com hot reload (carregue dist/ sem compactação)
pnpm typecheck    # TypeScript 7 (compilador nativo)
pnpm lint         # Biome: lint e formatação
pnpm format       # aplica as correções do Biome
pnpm test         # testes unitários e de interface (Vitest)
pnpm build && pnpm test:extension   # a extensão compilada em um navegador real (Playwright)
pnpm build && pnpm test:e2e         # acessibilidade de cada tela (axe)
pnpm build && pnpm test:visual      # capturas comparadas com e2e/__screenshots__ (no shell do Nix)
scripts/check.sh  # tudo acima, como no CI (sem as capturas)
pnpm zip          # compila e compacta dist/ para a Chrome Web Store
pnpm icons        # renderiza de novo os ícones a partir de scripts/assets/icon.svg
pnpm assets       # gera de novo as capturas de tela da loja (precisa do Firefox no PATH ou de AEGIS_FIREFOX: `nix develop .#full`)
```

Os testes em navegador usam o Chromium do Playwright, que o `nix develop` traz; fora dele, rode
`pnpm exec playwright install chromium` uma vez, ou aponte `AEGIS_CHROME` para um Chromium.

Stack: TypeScript 7, React 19, Vite 8, CRXJS, Tailwind CSS 4, Radix UI, Vitest, Playwright — Manifest V3.
Organização: `src/shared` (lógica pura: padrões, horários, esquema, criptografia), `src/background` (service worker),
`src/ui` + `src/popup` + `src/options` (React), `src/blocked` (tela de bloqueio, sem dependências), `src/i18n`.

Os textos da página da loja e as imagens prontas ficam em [`store-assets/`](https://github.com/ordreth/aegis-blocker/blob/main/store-assets/README.md).

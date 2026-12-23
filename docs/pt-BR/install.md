---
title: "Instalação"
description: "Instalar pela Chrome Web Store, compilar a partir do código-fonte e a configuração que cobre as janelas privadas."
group: "Start"
order: 1
source: "README.md"
source_hash: "ea431ba5da96bb1cf7b23cabcc3903953ac94549d3604f64e5083eb66e446e12"
---

**Pela Chrome Web Store** (a forma recomendada, e a que se mantém atualizada sozinha): abra o
[Aegis Blocker na Chrome Web Store](https://chromewebstore.google.com/detail/aegis-blocker/akpenkikehfjnegapideebekbpaijmjd)
e adicione-o ao navegador. Depois abra os **Detalhes** da extensão e ative **Permitir no modo anônimo**
para que as janelas privadas também fiquem cobertas.

**A partir do código-fonte**, para quem prefere compilar (navegadores baseados em Chromium):

```bash
git clone https://github.com/ordreth/aegis-blocker.git
cd aegis-blocker
pnpm install --frozen-lockfile
pnpm build
```

Depois abra `chrome://extensions`, ative o **Modo do desenvolvedor**, clique em **Carregar sem compactação** e selecione a pasta `dist`.
Por fim, abra os **Detalhes** da extensão e ative **Permitir no modo anônimo** para que as janelas privadas também fiquem cobertas.

Requisitos: Node.js ≥ 24 e [pnpm](https://pnpm.io). No NixOS/Nix, `nix develop` traz os dois.

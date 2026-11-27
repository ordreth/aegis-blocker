---
title: "Recursos"
description: "Regras granulares, exceções, horários, pacotes rápidos, Modo Absoluto, senhas, a tela de bloqueio e cinco idiomas."
group: "Start"
order: 3
source: "README.md"
source_hash: "651bff52a90119ea0b180b6478a573da615b2c4a5aa5ad23e3d28bab09066de1"
---

- **Regras granulares** — sites inteiros, páginas ou seções, palavras e expressões regulares.
  Digite qualquer coisa na caixa e o Aegis detecta o que é.
  - `reddit.com` → o site e todos os seus subdomínios
  - `reddit.com/r/memes` → só essa seção (respeita os segmentos: `/r/memesstudy` não é bloqueado)
  - `cat videos` → qualquer endereço (ou título de página) que contenha as palavras, inclusive buscas
  - `/(shorts|reels)/` → expressões regulares completas (RE2, validadas e protegidas contra ReDoS)
- **Exceções “sempre permitir”** — regras de permissão vencem as de bloqueio.
- **Horários** — bloqueie só nos dias úteis, das 09:00 às 17:00, inclusive janelas que atravessam a meia-noite.
- **Pacotes rápidos** — um clique para redes sociais, vídeos curtos, streaming, chat, notícias, jogos, compras, memes.
- **Pega aplicativos de página única** — a navegação dentro do site (por exemplo, YouTube → Shorts) também é bloqueada, e as abas abertas são varridas na hora.
- **Modo Absoluto** — uma trava com tempo: você ainda pode adicionar bloqueios, mas nada pode ser removido, pausado ou
  enfraquecido até o fim. Imposto pelo service worker em segundo plano, e qualquer adulteração do armazenamento durante a trava é desfeita.
- **Proteção por senha** — opcional; PBKDF2-SHA256 (600 mil iterações), limitação contra tentativas repetidas, código de recuperação de uso único
  que nunca funciona durante o Modo Absoluto.
- **Uma tela de bloqueio que é sua** — temas, cores, layouts, formatos, ícones, fontes, sua própria imagem ou vídeo
  de fundo (guardado localmente), suas próprias frases, botões de link (anotações, curso, agenda), um redirecionamento automático
  e uma *pausa consciente* opcional (uma espera deliberada e com tempo).
- **Importar / exportar** — backup em JSON, com validação. Importações do Aegis 1.x também funcionam.
- **Cinco idiomas** — English, Português, Español, Deutsch, 简体中文.

---
title: "Política de privacidade"
description: "O que o Aegis processa, o que ele guarda e por que nada sai do dispositivo."
group: "Reference"
order: 4
source: "PRIVACY.md"
source_hash: "80493bbca0d4860233cc491c01920794241151e5053ad313d1ff398ed7d8e025"
---

_Última atualização: 2026-11-09_

O Aegis Blocker não coleta, transmite, vende nem compartilha dados. Não tem servidores nem análise de uso.

**O que o Aegis processa localmente.** Para bloquear o que você pede, o Aegis compara o endereço (e,
nas regras de palavra que incluem títulos de página, o título) das páginas que você abre com as regras que
você criou. Isso acontece dentro do seu navegador, na memória, e nada disso é registrado nem enviado a lugar algum.
O Aegis nunca lê o conteúdo das páginas da web e não executa código dentro delas.

**O que o Aegis guarda.** Suas regras, configurações, a personalização da tela de bloqueio (incluindo qualquer imagem ou vídeo que você
escolha, guardado no IndexedDB do navegador), o timer da trava e — se você ativar — um hash com sal da sua
senha e do seu código de recuperação. Tudo fica em `chrome.storage.local` / IndexedDB, só no seu
dispositivo, e nunca é sincronizado com a sua conta Google. Remover a extensão apaga tudo.

**Rede.** As próprias páginas do Aegis são proibidas de fazer requisições de rede (`connect-src 'none'`).
Os botões de link ou um redirecionamento na tela de bloqueio são navegações comuns que **você** configurou e que
só acontecem quando você clica neles (ou quando você ativou o redirecionamento automático).

**Permissões.** `declarativeNetRequest` (redireciona as navegações bloqueadas para a tela de bloqueio), `storage`
(guarda seus dados localmente), `alarms` (horários, fim da trava, desbloqueios temporários) e acesso a sites
http(s) (exigido pelo navegador para os redirecionamentos e para ler o endereço das abas abertas).

**Contato.** Escreva para contact@ordreth.com, visite https://ordreth.com/apps/aegis/ ou abra uma issue em
https://github.com/ordreth/aegis-blocker. Para vulnerabilidades, use o relato privado descrito em
SECURITY.md.

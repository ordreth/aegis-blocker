# Permissions

Every permission and host permission of the manifest, and why Aegis needs it. `manifest.ts` declares them;
`scripts/check.sh` fails when one is not listed here.

| Permission | What Aegis does with it |
| --- | --- |
| `declarativeNetRequest` | Redirects a blocked navigation to the block page, using rules the browser applies itself. |
| `storage` | Saves rules and settings on this device (`chrome.storage.local`). v1 data found in `storage.sync` is moved there and wiped. |
| `alarms` | Schedules, lock expiry and temporary unblocks. |
| `http://*/*` | Host access, required by the browser to redirect a blocked page and to read the address and title of open tabs. |
| `https://*/*` | The same, for secure sites: a rule can name any of them. |

There is no `tabs` permission and no content script: Aegis never reads what a page shows.

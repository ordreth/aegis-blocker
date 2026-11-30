# Brazilian Portuguese pages

These are the Brazilian Portuguese pages of Aegis's documentation on
[ordreth.com/apps/aegis/docs](https://ordreth.com/apps/aegis/docs), one file per page, named by the page's slug. They
are written here: this repository is the only source of everything about Aegis, in every language. The website
copies them as they are with `pnpm sync:aegis` and never edits them; ordreth-ops holds no copy.

- Each file translates the English page the website builds from the file named in `source` (a section of the
  README becomes a page of its own, so a page and a file do not always match one to one).
- The front matter has `title` and `description` in Portuguese, `group`, `order` and `source` as in the
  English page, and `source_hash`: the hash of the English page the translation was made from. The website's
  `pnpm i18n:check` fails when the English page has changed since.
- After bringing a translation up to date, run `pnpm i18n:stamp aegis/<slug>` in the website: it writes the new
  `source_hash` into this file and into the website's copy. Then commit it here.
- Links point to the website's routes: `/apps/aegis/<slug>` for the legal pages (privacy, terms, security),
  `/apps/aegis/docs/<slug>` for the others. These pages are read there.
- `terms.md` keeps the MIT License in English, unchanged, under a short summary: the English text is the
  license.
- A page without a file here is shown in English, with a notice.
- This README is not a page; the sync skips it.

# AGENTS.md

StartOS service package for [Orange Dots](https://github.com/JorgeBTCX21/orange-dots). It builds a `.s9pk`; the packaging guide is at <https://docs.start9.com/packaging>.

## This repo

- **`SOURCES` must never contain `public`** — the package promises that mainnet addresses and prices stay on the server.
- **`TOR` stays `always`**, even with test networks off: it is what makes a missing Tor an error instead of a direct connection.
- **Do not replace `ALLOWED_HOSTS` with `*`** — StartOS puts no login in front of the page, so the app's Host check is the only protection against DNS rebinding.
- **`setPassword.ts` writes the format of upstream's `auth.py`** (`salt`, `hash`, `iterations`). If it changes there, change it here: a record the app cannot read keeps it locked.
- Host ids and ports of Mempool, Fulcrum, Electrs and Tor are literals in `startos/utils.ts`. Check them against those packages when raising a `versionRange`.

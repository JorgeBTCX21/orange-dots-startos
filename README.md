<p align="center">
  <img src="icon.svg" alt="Orange Dots logo" width="21%">
</p>

# Orange Dots on StartOS

> [!WARNING]
> **Not tested on a real StartOS server yet.** The package builds for x86_64 and aarch64, but nobody has confirmed that it installs and runs. If you try it, please [open an issue](https://github.com/JorgeBTCX21/orange-dots-startos/issues) and tell us how it went. Never paste your xpub, descriptor or addresses there.

> Everything not listed in this document behaves as in upstream Orange Dots.

[Orange Dots](https://github.com/JorgeBTCX21/orange-dots) draws every bitcoin entry of a wallet as an orange dot on the price chart, with the average cost and the return. It is watch-only.

- **Upstream repo:** <https://github.com/JorgeBTCX21/orange-dots>
- **Wrapper repo:** <https://github.com/JorgeBTCX21/orange-dots-startos>

## Image and Container Runtime

| Property      | Value                                                     |
| ------------- | --------------------------------------------------------- |
| Image         | `ghcr.io/jorgebtcx21/orange-dots`, pinned by digest       |
| Architectures | x86_64, aarch64                                           |
| Command       | Image default (`python server.py --no-browser`), uid 1000 |
| Subcontainer  | `orange-dots-sub`                                         |

## Volume and Data Layout

| Volume    | Mount Point | Purpose                                             |
| --------- | ----------- | --------------------------------------------------- |
| `main`    | `/data`     | `auth.json`: PBKDF2 hash of the password, if one is set |
| `startos` | not mounted | `store.json`: the choices made in **Configure**     |

Descriptors, xpubs and addresses are never written to disk.

## File Models

| File         | Keys                                                                            |
| ------------ | ------------------------------------------------------------------------------- |
| `store.json` | `addressSource` (`mempool`, `fulcrum`, `electrs`), `testNetworks` (true, false) |

## Dependencies

| Package    | Required                               | Used for                                     |
| ---------- | -------------------------------------- | -------------------------------------------- |
| `mempool`  | Yes                                    | Prices, transaction links, default lookups   |
| `fulcrum`  | When chosen in **Configure**           | Address lookups over the Electrum protocol   |
| `electrs`  | When chosen in **Configure**           | Address lookups over the Electrum protocol   |
| `tor`      | When **Test networks** is on           | Test-network lookups to mempool.space        |

Addresses are resolved over the StartOS bridge. Transaction links open Mempool at its public domain, its `.local` name or, without either, its first LAN address. A missing Mempool or indexer holds the start until it appears.

## Network Access and Interfaces

| Interface | Id   | Type | Port |
| --------- | ---- | ---- | ---- |
| Web UI    | `ui` | ui   | 8735 |

The app answers only the hostnames and IPs StartOS assigns to this interface and rejects any other `Host` with 421.

Outbound: none on mainnet. Test networks go to mempool.space through Tor and fail without it.

## Installation and First-Run Flow

No credential is set on install. The page is open until there is a password, so an `important` task asks the user to run **Set Password**. It does not block the start: the page keeps nothing about the wallet.

## Actions

| Action            | Id                | Effect                                                     |
| ----------------- | ----------------- | ---------------------------------------------------------- |
| Configure         | `configure`       | Writes `store.json`; the service restarts with the change  |
| Set Password      | `set-password`    | Generates a password, writes its hash to `auth.json`, restarts the service if it is running and shows the password once |
| Remove Password   | `remove-password` | Deletes `auth.json` and restarts the service if it is running |

## Tasks

| Task         | Severity  | When                                  |
| ------------ | --------- | ------------------------------------- |
| Set Password | important | On install, or any init without `auth.json` |

## Health Checks

| Check     | Displayed       | Method                 |
| --------- | --------------- | ---------------------- |
| `primary` | "Web Interface" | Port 8735 is listening |

## Backups and Restore

Both volumes are copied. Preferences and edited prices live in the browser and are not included.

## Limitations and Differences

1. mempool.space is not offered for mainnet; only this server's services are.
2. The node and Electrum addresses are fixed by the package and cannot be edited in the page.

## Building

See <https://docs.start9.com/packaging>. With a packaging workspace, `make` builds both architectures. The **Build** workflow does the same on GitHub.

# Orange Dots

## Documentation

- [Orange Dots README](https://github.com/JorgeBTCX21/orange-dots/blob/main/README.md) — what the app does and which descriptors it accepts.
- [Privacy model](https://github.com/JorgeBTCX21/orange-dots/blob/main/PRIVACY.md) — what is sent where, for each source.

## What you get on StartOS

- A **Web UI**, in English and Spanish, that draws your bitcoin entries on the price chart with your average cost and your return.
- Address lookups answered by your own **Mempool**, **Fulcrum** or **Electrs**. Prices and transaction links come from your Mempool.

## Getting set up

1. Install and start **Mempool**.
2. Choose who answers address lookups:
   - **Mempool** is the default. It needs an indexer: run **Select Indexer** in Mempool and pick Fulcrum or Electrs.
   - To ask **Fulcrum** or **Electrs** directly, run the **Configure** action in Orange Dots.
3. Start Orange Dots and open the **Web UI**.
4. Run **Set Password** in Orange Dots and save the password it shows. Until you do, anyone who can reach the page can open it.

## Using Orange Dots

Paste an xpub, an output descriptor or single addresses, one per line, and press **Analyze**. Never paste a seed or a private key: the app does not need them.

### Configure

- **Address lookups** — Mempool, Fulcrum or Electrs.
- **Test networks** — adds testnet and signet, to practise. Your server does not run those networks, so the lookups go to mempool.space through the **Tor** service.

### Set Password

Generates a password, replacing the current one, and signs every browser out. To choose your own, log in and use **Password** at the bottom of the page.

### Remove Password

Removes the password and signs every browser out. It is also the way out if the app says that its password file is damaged.

### Backups

The backup holds the password (as a hash) and your choices in Configure. Edited prices and preferences stay in your browser and are not part of it.

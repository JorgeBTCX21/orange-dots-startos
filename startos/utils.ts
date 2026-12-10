import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'

export const uiPort = 8735
export const uiHostId = 'ui-multi'
export const uiInterfaceId = 'ui'

/** Password hash the app writes when a password is set from its own page. */
export const authFile = 'auth.json'

export type AddressSource = 'mempool' | 'fulcrum' | 'electrs'

// Published host ids and ports of the services Orange Dots can talk to. They are
// literals so this package needs no npm dependency on theirs.
const MEMPOOL = { packageId: 'mempool', hostId: 'main', internalPort: 8080 }
const TOR = { packageId: 'tor', hostId: 'socks', internalPort: 9050 }
const INDEXERS = {
  fulcrum: { packageId: 'fulcrum', hostId: 'main', internalPort: 50001 },
  electrs: { packageId: 'electrs', hostId: 'electrum', internalPort: 50001 },
}

/** `host:port` of Mempool's web UI over the bridge; null while it is absent. */
export const mempoolBridge = (effects: T.Effects) =>
  sdk.host.getBridgeAddress(effects, { ...MEMPOOL, ssl: false }).const()

/** `host:port` of the chosen indexer's plaintext Electrum port, or null. */
export const indexerBridge = (
  effects: T.Effects,
  indexer: keyof typeof INDEXERS,
) =>
  sdk.host
    .getBridgeAddress(effects, { ...INDEXERS[indexer], ssl: false })
    .const()

/**
 * `host:port` of Tor's SOCKS proxy, or null. There is no fallback: without Tor
 * the app refuses test-network lookups instead of making them directly.
 */
export const torBridge = (effects: T.Effects) =>
  sdk.host.getBridgeAddress(effects, TOR).const()

/** Address the user's browser can open Mempool at, for transaction links. */
export const mempoolBrowserUrl = (effects: T.Effects) =>
  sdk.host
    .get(
      effects,
      { packageId: MEMPOOL.packageId, hostId: MEMPOOL.hostId },
      (host) => {
        const addr =
          host &&
          Object.values(host.bindings)
            .flatMap((b) => Object.values(b.interfaces))
            .find((i) => i.id === 'webui')?.addressInfo
        if (!addr) return ''
        return (
          addr.filter({ visibility: 'public', kind: 'domain' }).format()[0] ??
          addr.filter({ kind: 'mdns' }).format()[0] ??
          addr.nonLocal.format()[0] ??
          ''
        )
      },
    )
    .const()

/**
 * Every name and IP StartOS serves the page at. The app answers only these, so
 * another website cannot reach it through DNS rebinding.
 */
export const ownHostnames = (effects: T.Effects) =>
  sdk.host
    .getOwn(effects, uiHostId, (host) => {
      const addr =
        host &&
        Object.values(host.bindings)
          .flatMap((b) => Object.values(b.interfaces))
          .find((i) => i.id === uiInterfaceId)?.addressInfo
      if (!addr) return []
      return addr
        .format('hostname-info')
        .map((h) => h.hostname.replace(/^\[|\]$/g, ''))
    })
    .const()

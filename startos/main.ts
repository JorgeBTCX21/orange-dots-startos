import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  authFile,
  indexerBridge,
  mempoolBridge,
  mempoolBrowserUrl,
  ownHostnames,
  torBridge,
  uiPort,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Orange Dots'))

  const store = await storeJson.read().const(effects)
  const source = store?.addressSource ?? 'mempool'
  const testNetworks = store?.testNetworks ?? false

  // Each address is a reactive read: main restarts the app only when the address
  // itself changes, never on a routine update of the other service.
  const mempool = await mempoolBridge(effects)
  if (!mempool) throw new Error('Waiting for Mempool to be reachable')
  const indexer =
    source === 'mempool' ? null : await indexerBridge(effects, source)
  if (source !== 'mempool' && !indexer)
    throw new Error(`Waiting for ${source} to be reachable`)
  const tor = testNetworks ? await torBridge(effects) : null

  const explorer = await mempoolBrowserUrl(effects)
  const hostnames = (await ownHostnames(effects)) ?? []

  const subcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'orange-dots' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.main,
      subpath: null,
      mountpoint: '/data',
      readonly: false,
    }),
    'orange-dots-sub',
  )

  return (
    sdk.Daemons.of(effects)
      // StartOS mounts volumes root-owned; the image runs as uid 1000.
      .addOneshot('chown', {
        subcontainer,
        exec: { command: ['chown', '-R', '1000:1000', '/data'], user: 'root' },
        requires: [],
      })
      .addDaemon('primary', {
        subcontainer,
        exec: {
          command: sdk.useEntrypoint(),
          env: {
            HOST: '0.0.0.0',
            PORT: String(uiPort),
            // Never 'public': mainnet addresses and prices stay on this server.
            SOURCES: indexer ? 'node,electrum' : 'node',
            DEFAULT_SOURCE: indexer ? 'electrum' : 'node',
            NODE_URL: `http://${mempool}`,
            NODE_FIXED: 'true',
            NODE_EXPLORER_URL: explorer ?? '',
            // An empty host turns the Electrum source off.
            ELECTRUM_URL: `tcp://${indexer ?? ':'}`,
            ELECTRUM_FIXED: 'true',
            TESTNETS: String(testNetworks),
            // 'always': test networks go through Tor or fail, never directly.
            TOR: 'always',
            TOR_PROXY: tor ?? ':',
            ALLOWED_HOSTS: hostnames.join(','),
            AUTH_FILE: `/data/${authFile}`,
          },
        },
        ready: {
          display: i18n('Web Interface'),
          fn: () =>
            sdk.healthCheck.checkPortListening(effects, uiPort, {
              successMessage: i18n('The web interface is ready'),
              errorMessage: i18n('The web interface is not ready'),
            }),
        },
        requires: ['chown'],
      })
  )
})

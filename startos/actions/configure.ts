import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  addressSource: Value.select({
    name: i18n('Address lookups'),
    description: i18n(
      'Which service on this server answers address lookups. Mempool needs an indexer selected in its own settings. Prices and transaction links always come from Mempool.',
    ),
    default: 'mempool',
    values: {
      mempool: i18n('Mempool'),
      fulcrum: i18n('Fulcrum'),
      electrs: i18n('Electrs'),
    },
  }),
  testNetworks: Value.toggle({
    name: i18n('Test networks'),
    description: i18n(
      'Offer testnet and signet. Those lookups go to mempool.space through Tor, never directly, and need the Tor service.',
    ),
    default: false,
  }),
})

export const configure = sdk.Action.withInput(
  'configure',
  {
    name: i18n('Configure'),
    description: i18n(
      'Choose where addresses are looked up and whether test networks are offered.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  inputSpec,
  async ({ effects }) => {
    const store = await storeJson.read().once()
    return {
      addressSource: store?.addressSource ?? 'mempool',
      testNetworks: store?.testNetworks ?? false,
    }
  },
  async ({ effects, input }) => {
    await storeJson.merge(effects, {
      addressSource: input.addressSource,
      testNetworks: input.testNetworks,
    })
  },
)

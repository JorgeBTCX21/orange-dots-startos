import { storeJson } from './fileModels/store.json'
import {
  electrsDescription,
  fulcrumDescription,
  mempoolDescription,
  torDescription,
} from './manifest/i18n'
import { sdk } from './sdk'

// Prices and transaction links always come from Mempool.
const mempool = sdk.Dependency.required('mempool', {
  description: mempoolDescription,
  metadata: {
    title: 'Mempool',
    icon: 'https://raw.githubusercontent.com/Start9Labs/mempool-startos/refs/heads/master/icon.svg',
  },
  versionRange: '>=3.3.1:18',
  kind: 'running',
  healthChecks: ['webui'],
})

const fulcrum = sdk.Dependency.optional('fulcrum', {
  description: fulcrumDescription,
  metadata: {
    title: 'Fulcrum',
    icon: 'https://raw.githubusercontent.com/Start9Labs/fulcrum-startos/refs/heads/master/icon.png',
  },
  versionRange: '>=2.1.1:8',
  kind: 'running',
  healthChecks: ['primary', 'sync-progress'],
  enabled: async ({ effects }) =>
    (await storeJson.read((s) => s.addressSource).const(effects)) === 'fulcrum',
})

const electrs = sdk.Dependency.optional('electrs', {
  description: electrsDescription,
  metadata: {
    title: 'Electrs',
    icon: 'https://raw.githubusercontent.com/Start9Labs/electrs-startos/refs/heads/master/icon.svg',
  },
  versionRange: '>=0.11.1:11',
  kind: 'running',
  healthChecks: ['electrs', 'sync'],
  enabled: async ({ effects }) =>
    (await storeJson.read((s) => s.addressSource).const(effects)) === 'electrs',
})

const tor = sdk.Dependency.optional('tor', {
  description: torDescription,
  metadata: {
    title: 'Tor',
    icon: 'https://raw.githubusercontent.com/Start9Labs/tor-startos/refs/heads/master/icon.svg',
  },
  versionRange: '>=0.4.9.11:4',
  kind: 'running',
  healthChecks: ['tor'],
  enabled: async ({ effects }) =>
    !!(await storeJson.read((s) => s.testNetworks).const(effects)),
})

export const dependencies = sdk.Dependencies.of()
  .addDependency(mempool)
  .addDependency(fulcrum)
  .addDependency(electrs)
  .addDependency(tor)

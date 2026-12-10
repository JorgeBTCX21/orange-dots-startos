import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.4:0',
  releaseNotes: {
    en_US: 'First StartOS package of Orange Dots.',
    es_ES: 'Primer paquete de Orange Dots para StartOS.',
    de_DE: 'Erstes StartOS-Paket von Orange Dots.',
    pl_PL: 'Pierwszy pakiet Orange Dots dla StartOS.',
    fr_FR: 'Premier paquet StartOS de Orange Dots.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// StartOS-level choices made in the Configure action. The app itself has no
// configuration file: main.ts turns these into environment variables.
const shape = z.looseObject({
  addressSource: z.enum(['mempool', 'fulcrum', 'electrs']).catch('mempool'),
  testNetworks: z.boolean().catch(false),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: '/store.json' },
  shape,
)

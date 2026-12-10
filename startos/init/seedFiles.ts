import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'

// Writes the defaults on install and repairs missing keys on every other init.
export const seedFiles = sdk.setupOnInit(async (effects) => {
  await storeJson.merge(effects, {})
})

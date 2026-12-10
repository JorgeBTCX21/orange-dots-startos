import { sdk } from '../sdk'
import { configure } from './configure'
import { removePassword } from './removePassword'
import { setPassword } from './setPassword'

export const actions = sdk.Actions.of()
  .addAction(configure)
  .addAction(setPassword)
  .addAction(removePassword)

import { access } from 'fs/promises'
import { setPassword } from '../actions/setPassword'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { authFile } from '../utils'

// The page stores nothing about the wallet, so this is a reminder and not a block:
// `important`, never `critical`.
export const taskSetPassword = sdk.setupOnInit(async (effects) => {
  const hasPassword = await access(sdk.volumes.main.subpath(authFile)).then(
    () => true,
    () => false,
  )
  if (hasPassword) return
  await sdk.action.createOwnTask(effects, setPassword, 'important', {
    reason: i18n(
      'Anyone who can reach the web interface can open it until it has a password',
    ),
  })
})

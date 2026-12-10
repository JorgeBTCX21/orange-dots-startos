import { rm } from 'fs/promises'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { authFile } from '../utils'

// The app reads the hash only at startup and keeps sessions in memory, so the
// restart is what removes the password and signs every browser out.
export const removePassword = sdk.Action.withoutInput(
  'remove-password',
  async () => ({
    name: i18n('Remove Password'),
    description: i18n(
      'Forgot the password set in Orange Dots? This removes it. You can then set a new one at the bottom of the page.',
    ),
    warning: i18n(
      'Until you set a new password, anyone who can reach the web interface can open it.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    await rm(sdk.volumes.main.subpath(authFile), { force: true })
    const status = await sdk.getStatus(effects).once()
    if (status?.desired.main === 'running') await sdk.restart(effects)
  },
)

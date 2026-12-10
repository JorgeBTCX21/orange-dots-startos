import { utils } from '@start9labs/start-sdk'
import { pbkdf2Sync, randomBytes } from 'crypto'
import { rename, writeFile } from 'fs/promises'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { authFile } from '../utils'

// Same record as `set_password` in upstream's auth.py: PBKDF2-SHA256 with a random salt.
const ITERATIONS = 600_000

// The app reads the hash only at startup, so a running service is restarted. That also
// signs every browser out, and the `chown` oneshot hands the file to the app's user.
export const setPassword = sdk.Action.withoutInput(
  'set-password',
  async () => ({
    name: i18n('Set Password'),
    description: i18n(
      'Generate a password to open Orange Dots. You can change it at the bottom of the page.',
    ),
    warning: i18n(
      'This replaces the current password, if there is one, and signs every browser out.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    const password = utils.getDefaultString({
      charset: 'a-z,A-Z,0-9',
      len: 24,
    })
    const salt = randomBytes(16)
    const hash = pbkdf2Sync(password, salt, ITERATIONS, 32, 'sha256')
    const path = sdk.volumes.main.subpath(authFile)
    // Written aside and renamed, so the app never finds half a file.
    await writeFile(
      `${path}.new`,
      JSON.stringify({
        salt: salt.toString('hex'),
        hash: hash.toString('hex'),
        iterations: ITERATIONS,
      }),
      { mode: 0o600 },
    )
    await rename(`${path}.new`, path)

    const status = await sdk.getStatus(effects).once()
    if (status?.desired.main === 'running') await sdk.restart(effects)

    return {
      version: '1',
      title: i18n('Password'),
      message: i18n(
        'Save it in your password manager. It cannot be shown again.',
      ),
      result: {
        type: 'single',
        value: password,
        masked: true,
        copyable: true,
        qr: false,
        launchable: false,
      },
    }
  },
)

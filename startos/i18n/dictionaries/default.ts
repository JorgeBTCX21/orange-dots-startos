export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Orange Dots': 0,
  'Web Interface': 1,
  'The web interface is ready': 2,
  'The web interface is not ready': 3,

  // interfaces.ts
  'Web UI': 4,
  'The web interface of Orange Dots': 5,

  // actions/configure.ts
  'Address lookups': 6,
  'Which service on this server answers address lookups. Mempool needs an indexer selected in its own settings. Prices and transaction links always come from Mempool.': 7,
  Mempool: 8,
  Fulcrum: 9,
  Electrs: 10,
  'Test networks': 11,
  'Offer testnet and signet. Those lookups go to mempool.space through Tor, never directly, and need the Tor service.': 12,
  Configure: 13,
  'Choose where addresses are looked up and whether test networks are offered.': 14,

  // actions/removePassword.ts
  'Remove Password': 15,
  'Forgot the password set in Orange Dots? This removes it. You can then set a new one at the bottom of the page.': 16,
  'Until you set a new password, anyone who can reach the web interface can open it.': 17,

  // actions/setPassword.ts
  'Set Password': 18,
  'Generate a password to open Orange Dots. You can change it at the bottom of the page.': 19,
  'This replaces the current password, if there is one, and signs every browser out.': 20,
  Password: 21,
  'Save it in your password manager. It cannot be shown again.': 22,

  // init/taskSetPassword.ts
  'Anyone who can reach the web interface can open it until it has a password': 23,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict

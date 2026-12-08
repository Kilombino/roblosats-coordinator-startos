export const DEFAULT_LANG = 'en_US'

const dict = {
  'Starting Roblosats Coordinator': 0,
  'Web Interface': 1,
  'The web interface is ready': 2,
  'The web interface is not ready': 3,
  Coordinator: 4,
  "The coordinator's page (status, settings, joining the federation) and its admin panel": 5,
  'Admin credentials': 6,
  "The login of the coordinator's page and of its admin panel (/coordinator/)": 7,
  "Use them for the coordinator's page and, once more, for the admin panel. If you change the password in the admin panel, only the admin panel's changes.": 8,
  Username: 9,
  Password: 10,
  'The service has not been set up yet': 11,
  Tor: 12,
  "Creating the coordinator's onion": 13,
  "The coordinator's onion is ready": 14,
  'Tor is not running': 15,
  'Roblosats server': 16,
  'The coordinator is running': 17,
  'The coordinator is not answering': 18,
  'Waiting for Lightning Fork: it must be running, with a wallet': 19,
  'Starting: it waits for Tor, the database and Lightning Fork, then migrates the database': 20,
  'Nostr relay': 21,
  'The relay is running': 22,
  'The relay is not running': 23,
  'Bitcoin Node': 24,
  "Any Bitcoin Knots 29.4.3 or later on the BLAKE2b chain:\n- Bitcoin Knots (BLAKE2b) Companion: Paul Lamb's node for the BLAKE2b chain (package knots-blake2b).\n- Bitcoin Knots: Bitcoin Knots under the standard Bitcoin id (package bitcoind), version 29.4.3 or later, as on the mempool.guide and Kilombino registries. Bitcoin Core does not follow the BLAKE2b chain and is never accepted.\nAutomatic uses the one installed on this server (the Companion if both are) and keeps the node in use while it stays installed. Choose one to force it.": 25,
  'Bitcoin Knots (BLAKE2b) Companion': 26,
  'Bitcoin Knots': 27,
  'Choose the Bitcoin node the coordinator uses': 28,
  'With on-chain escrow on, switch nodes only when no on-chain order or bond is open: the new node does not follow the addresses the old one was watching.': 29,
  Automatic: 30,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict

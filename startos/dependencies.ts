import { chosenNode } from './fileModels/store.json'
import { lndDescription, nodeDescription } from './manifest/i18n'
import { sdk } from './sdk'
import { lightningId, nodeRange } from './utils'

// The Bitcoin node is any Bitcoin Knots 29.4.3 or later on the BLAKE2b chain: Knots (BLAKE2b)
// Companion or Bitcoin Knots under the standard `bitcoind` id (by default the one installed, see
// chosenNode; the Bitcoin Node action can force one). Both are optional and only the node in use
// is required, so StartOS shows that one's requirement. Running and answering RPC is enough:
// the coordinator starts while the node syncs, and the app's page reports the sync and checks
// the chain.
const knotsBlake2b = sdk.Dependency.optional('knots-blake2b', {
  description: nodeDescription,
  metadata: {
    title: 'Bitcoin Knots (BLAKE2b) Companion',
    icon: 'https://raw.githubusercontent.com/paulscode/knots-blake2b-startos/main/dep-icon.png',
  },
  kind: 'running',
  versionRange: nodeRange['knots-blake2b'],
  healthChecks: ['node'],
  enabled: async ({ effects }) =>
    (await chosenNode(effects)) === 'knots-blake2b',
})

const bitcoind = sdk.Dependency.optional('bitcoind', {
  description: nodeDescription,
  metadata: {
    title: 'Bitcoin Knots',
    icon: 'https://raw.githubusercontent.com/horizon-btc/knots-startos/master/dep-icon.svg',
  },
  kind: 'running',
  // Knots only (#knots >=29.4.3 or #kilombino): Bitcoin Core never satisfies it (nodeRange).
  versionRange: nodeRange.bitcoind,
  // `bitcoind` is its RPC daemon (ready once the cookie exists and RPC listens).
  healthChecks: ['bitcoind'],
  enabled: async ({ effects }) => (await chosenNode(effects)) === 'bitcoind',
})

// LND answering is enough to start: run.sh waits for its wallet's credentials, and the app's
// page shows its sync, channels and liquidity.
const lightningFork = sdk.Dependency.required(lightningId, {
  description: lndDescription,
  metadata: {
    title: 'Lightning Fork',
    icon: 'https://raw.githubusercontent.com/paulscode/lightning-fork-startos/master/icon.png',
  },
  kind: 'running',
  versionRange: '>=0.21.4-beta.18:0',
  healthChecks: ['lnd'],
})

export const dependencies = sdk.Dependencies.of()
  .addDependency(knotsBlake2b)
  .addDependency(bitcoind)
  .addDependency(lightningFork)

import { ExtendedVersion, T, VersionRange } from '@start9labs/start-sdk'
import { sdk } from './sdk'

/** The StartOS interface: nginx's port 81 (the app's page and the admin panel). */
export const uiPort = 81
export const uiHostId = 'ui'
export const uiInterfaceId = 'ui'
/** Username of the interface's login and of the Django superuser (ESCROW_USERNAME). */
export const adminUser = 'admin'

/** Ports inside the service, all on 127.0.0.1 (one network namespace, as on Umbrel). */
export const ports = {
  gunicorn: 8000,
  daphne: 9000,
  panel: 8090,
  relay: 7778,
  socks: 9050,
  postgres: 5432,
  redis: 6379,
  nodeRpc: 8332,
} as const

// Lightning Fork (github.com/paulscode/lightning-fork-startos): LND on the BLAKE2b chain, its
// volume laid out as LND's. Copied, not imported: that package is on another SDK version.
export const lightningId = 'lightning-fork'
export const lfGrpcHostId = 'grpc'
export const lfGrpcPort = 10009

/**
 * The Bitcoin nodes the coordinator can use, any Bitcoin Knots 29.4.3 or later on the BLAKE2b chain
 * (by default the one installed, see fileModels/store.json.ts; the Bitcoin Node action can force
 * one):
 * - `knots-blake2b`: Knots (BLAKE2b) Companion (github.com/paulscode/knots-blake2b-startos), the
 *   one preferred when both are installed and the only node of every install from before
 *   0.9.17:3; RPC host `rpc`, port 18443.
 * - `bitcoind`: Bitcoin Knots under the standard Bitcoin id (Horizon's horizon-btc/knots-startos,
 *   flavor #knots, as on the mempool.guide and Kilombino registries; Kilombino's flavor #kilombino);
 *   RPC host `rpc`, port 8332 (with pruning on, a proxy answers there in front of bitcoind). Bitcoin
 *   Core (the same id with no flavor) does not follow the BLAKE2b chain: its versions never satisfy
 *   the dependency's range.
 * Both keep their RPC cookie, `.cookie`, at the root of their 'main' volume.
 */
export const nodeIds = ['knots-blake2b', 'bitcoind'] as const
export type NodeId = (typeof nodeIds)[number]
/** The node preferred when both are installed, and required while neither is. */
export const defaultNodeId: NodeId = 'knots-blake2b'
/**
 * The versions accepted of each node (the dependencies' ranges). 29.4.3 is the release that
 * follows the chain past block 979919. For `bitcoind`, only Knots follows the BLAKE2b chain:
 * Horizon's flavor #knots from 29.4.3 on, and Kilombino's flavor #kilombino, every release of
 * which does. Bitcoin Core (`bitcoind` with no flavor) satisfies neither.
 */
export const nodeRange: Record<NodeId, string> = {
  'knots-blake2b': '>=29.4.3:0',
  bitcoind: '>=#knots:29.4.3:0 || #kilombino',
}
export const nodeRpc: Record<NodeId, { hostId: string; port: number }> = {
  'knots-blake2b': { hostId: 'rpc', port: 18443 },
  bitcoind: { hostId: 'rpc', port: 8332 },
}
export const nodeTitle: Record<NodeId, string> = {
  'knots-blake2b': 'Bitcoin Knots (BLAKE2b) Companion',
  bitcoind: 'Bitcoin Knots',
}

/**
 * The Bitcoin Node setting: `auto` (the default since 0.9.17:4) uses the node installed, or a node
 * forced by the Bitcoin Node action.
 */
export const nodePrefs = ['auto', ...nodeIds] as const
export type NodePref = (typeof nodePrefs)[number]

/**
 * What is installed under a node's id:
 * - `none`: nothing.
 * - `ok`: a version in the node's range (nodeRange), as the dependency requires.
 * - `outdated`: the right node, too old (a Knots before 29.4.3): updating it is the fix.
 * - `other`: another node under the same id (Bitcoin Core as `bitcoind`), never acceptable.
 */
export type NodeState = 'none' | 'ok' | 'outdated' | 'other'

/** A node's state from its manifest's version and `satisfies` (null: not installed). */
export function nodeState(
  id: NodeId,
  installed: { version: string; satisfies?: string[] } | null,
): NodeState {
  if (!installed) return 'none'
  try {
    const versions = [installed.version, ...(installed.satisfies ?? [])].map(
      (v) => ExtendedVersion.parse(v),
    )
    // As StartOS checks a dependency (start-core's installedVersionSatisfied).
    if (VersionRange.parse(nodeRange[id]).satisfiedByRelease(versions))
      return 'ok'
  } catch {
    return 'other'
  }
  if (id === 'knots-blake2b') return 'outdated'
  return /^#(knots|kilombino):/.test(installed.version) ? 'outdated' : 'other'
}

/**
 * The node the coordinator uses.
 * - Forced by the Bitcoin Node action: that one.
 * - Automatic: the node it last ran with while that is still acceptable (installing the other
 *   one later never moves a running coordinator, whose on-chain escrow wallet lives on its node);
 *   otherwise the acceptable one, Knots (BLAKE2b) Companion first when both are. With none
 *   acceptable, an outdated Knots (so StartOS asks to update it), else the Companion (so StartOS
 *   asks to install it).
 */
export function pickNode(
  pref: NodePref,
  last: NodeId | undefined,
  state: Record<NodeId, NodeState>,
): NodeId {
  if (pref !== 'auto') return pref
  const order: NodeId[] = [
    ...(last ? [last] : []),
    defaultNodeId,
    ...nodeIds.filter((id) => id !== defaultNodeId),
  ]
  return (
    order.find((id) => state[id] === 'ok') ??
    order.find((id) => state[id] === 'outdated') ??
    defaultNodeId
  )
}

/**
 * A file's read, retried while it is being written: a half-written JSON file throws SyntaxError
 * for a moment.
 */
export async function settled<A>(read: () => Promise<A>): Promise<A> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await read()
    } catch (e) {
      if ((e as Error)?.name !== 'SyntaxError' || attempt >= 20) throw e
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
  }
}

/** Mountpoints in the coordinator's subcontainers. */
export const mnt = {
  assets: '/startos',
  panel: '/data/panel',
  /** The whole 'main' volume, for the app's page only (backups write the onion and secrets). */
  main: '/main',
  tor: '/tor',
  static: '/usr/src/static',
  lnd: '/lnd',
  bitcoind: '/mnt/bitcoind',
} as const

/** Lightning Fork's gRPC address on StartOS's bridge, `null` until its wallet is unlocked. */
export const lndGrpcBridge = (effects: T.Effects) =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId: lightningId,
      hostId: lfGrpcHostId,
      internalPort: lfGrpcPort,
    })
    .const()

/** The chosen node's RPC address on the bridge, `null` while it is absent. */
export const nodeRpcBridge = (effects: T.Effects, packageId: NodeId) =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId,
      hostId: nodeRpc[packageId].hostId,
      internalPort: nodeRpc[packageId].port,
      ssl: false,
    })
    .const()

/**
 * The Roblosats server's environment, as in the Umbrel app's docker-compose.yml (x-roblosats).
 * The operator's settings (name, fees, limits…) are not here: run.sh reads them from
 * defaults.env (Kilobot's) and the app page's settings.local.env (what the user changed).
 */
export const roblosatsEnv = {
  SKIP_COLLECT_STATIC: 'true',
  LNVENDOR: 'LND',
  REDIS_URL: `redis://127.0.0.1:${ports.redis}/1`,
  POSTGRES_DB: 'roblosats',
  POSTGRES_USER: 'roblosats',
  POSTGRES_HOST: '127.0.0.1',
  POSTGRES_PORT: String(ports.postgres),
  USE_TOR: 'True',
  TOR_PROXY: `127.0.0.1:${ports.socks}`,
  STRFRY_HOST: '127.0.0.1',
  STRFRY_PORT: String(ports.relay),
  NETWORK: 'mainnet',
  // Price of Bitcoin (BLAKE2b): NonKYC (its BTCB2/USDT and BTCB2/BTC books), through
  // mempool.kilombino.com (it blocks Tor). Neoxa is shutting down, so NonKYC is the only venue
  // and BTCB2_MIN_VENUES=1 (with 2 the price would freeze for an hour on every start).
  MARKET_PRICE_APIS: 'https://mempool.kilombino.com/nonkyc-ticker',
  BTCB2_MIN_VENUES: '1',
  MEMPOOL_FEES_URL: 'https://mempool.kilombino.com',
  BTCB2_FALLBACK_USD: '300',
  I2P_ALIAS: '',
  I2P_LONG: '',
  GEOBLOCKED_COUNTRIES: '',
  ALTERNATIVE_SITE: '',
  ALTERNATIVE_NAME: '',
  CHAT_NOTIFICATION_TIMEGAP: '5',
  PENALTY_TIMEOUT: '60',
  RETRY_TIME: '1',
  // BLAKE2b blocks come every ~9 minutes, with bursts: the hold invoices' timelocks count on it.
  BLOCK_TIME: '6',
  MAX_MINING_NETWORK_SPEEDUP_EXPECTED: '2.0',
  EXP_MAKER_BOND_INVOICE: '300',
  EXP_TAKER_BOND_INVOICE: '200',
  PROPORTIONAL_ROUTING_FEE_LIMIT: '0.001',
  MIN_FLAT_ROUTING_FEE_LIMIT_REWARD: '2',
  REWARDS_TIMEOUT_SECONDS: '20',
  REWARD_RECONCILE_AFTER_SECONDS: '300',
  PAYOUT_TIMEOUT_SECONDS: '90',
  DEBUG_PERMISSIONED_PAYOUTS: 'False',
  ALLOW_SELF_KEYSEND: 'False',
  SWAP_FEE_SHAPE: 'exponential',
  SWAP_LAMBDA: '8.8',
  MIN_SWAP_FEE: '0.008',
  MAX_SWAP_FEE: '0.1',
  SPEND_UNCONFIRMED: 'False',
  SUGGESTED_TARGET_CONF: '4',
  MINIMUM_TARGET_CONF: '24',
  SLASHED_BOND_REWARD_SPLIT: '0.5',
  ESCROW_USERNAME: adminUser,
  DISABLE_ORDER_LOGS: 'False',
  // Rewards and payouts (Roblosats hardening): limits on what can leave.
  HOLD_SLASHED_RETURN_ABOVE: '20000',
  REWARD_WITHDRAW_DELAY: '3600',
  REWARD_WITHDRAW_DAILY_MAX: '250000',
  REWARD_WITHDRAW_COOLDOWN: '86400',
  REWARD_WITHDRAW_GLOBAL_DAILY_MAX: '500000',
  // On-chain escrow (optional, off by default; switched on from the app's page): the watch-only
  // descriptor wallet (no private keys) the server keeps on the Bitcoin node to follow bond and
  // deposit addresses. ESCROW_SECRET comes from secrets.env.
  ESCROW_WATCH_WALLET: 'roblosats-coordinator-escrow',
  // The node, through node-rpc.py (which signs each call with the node's cookie).
  NODE_KNOTS_BLAKE2B_IP: '127.0.0.1',
  NODE_KNOTS_BLAKE2B_PORT: String(ports.nodeRpc),
  NODE_KNOTS_BLAKE2B_USER: 'roblosats',
  NODE_KNOTS_BLAKE2B_PASS: 'cookie',
} as const

/**
 * The coordinator's Nostr public key (x-only, hex) from NOSTR_NSEC (hex), or '' if it is not 64 hex
 * characters. Plain secp256k1 with BigInt: only the relay gets the result, never the secret (its
 * write policy must take this coordinator's orders even before federation.json lists it).
 */
export function nostrPubkeyHex(secretHex: string | undefined): string {
  const h = (secretHex ?? '').trim().replace(/^['"]|['"]$/g, '')
  if (!/^[0-9a-fA-F]{64}$/.test(h)) return ''
  const P = 2n ** 256n - 2n ** 32n - 977n
  const N = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n
  const k = BigInt('0x' + h)
  if (k === 0n || k >= N) return ''
  const mod = (a: bigint) => ((a % P) + P) % P
  const inv = (a: bigint) => {
    let [r, x, e] = [1n, mod(a), P - 2n]
    while (e > 0n) {
      if (e & 1n) r = mod(r * x)
      x = mod(x * x)
      e >>= 1n
    }
    return r
  }
  type Pt = [bigint, bigint] | null
  const add = (p: Pt, q: Pt): Pt => {
    if (!p) return q
    if (!q) return p
    if (p[0] === q[0] && mod(p[1] + q[1]) === 0n) return null
    const l =
      p[0] === q[0] && p[1] === q[1]
        ? mod(3n * p[0] * p[0] * inv(2n * p[1]))
        : mod((q[1] - p[1]) * inv(q[0] - p[0]))
    const x = mod(l * l - p[0] - q[0])
    return [x, mod(l * (p[0] - x) - p[1])]
  }
  let r: Pt = null
  let g: Pt = [
    0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,
    0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,
  ]
  for (let e = k; e > 0n; e >>= 1n) {
    if (e & 1n) r = add(r, g)
    g = add(g, g)
  }
  return r ? r[0].toString(16).padStart(64, '0') : ''
}

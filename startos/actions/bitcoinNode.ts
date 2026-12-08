import { nodePref, storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
const { InputSpec, Value } = sdk

// Automatic (the default, see chosenNode) or a forced node. Both are Bitcoin Knots on the BLAKE2b
// chain, so the coordinator's database stays valid across a switch: only the node's address and
// cookie change. The on-chain escrow's watch-only wallet is
// made again on the new node, without the addresses the old one was following.
const inputSpec = InputSpec.of({
  node: Value.select({
    name: i18n('Bitcoin Node'),
    description: i18n(
      "Any Bitcoin Knots 29.4.3 or later on the BLAKE2b chain:\n- Bitcoin Knots (BLAKE2b) Companion: Paul Lamb's node for the BLAKE2b chain (package knots-blake2b).\n- Bitcoin Knots: Bitcoin Knots under the standard Bitcoin id (package bitcoind), version 29.4.3 or later, as on the mempool.guide and Kilombino registries. Bitcoin Core does not follow the BLAKE2b chain and is never accepted.\nAutomatic uses the one installed on this server (the Companion if both are) and keeps the node in use while it stays installed. Choose one to force it.",
    ),
    default: 'auto',
    values: {
      auto: i18n('Automatic'),
      'knots-blake2b': i18n('Bitcoin Knots (BLAKE2b) Companion'),
      bitcoind: i18n('Bitcoin Knots'),
    },
  }),
})

export const bitcoinNode = sdk.Action.withInput(
  'bitcoin-node',

  {
    name: i18n('Bitcoin Node'),
    description: i18n('Choose the Bitcoin node the coordinator uses'),
    warning: i18n(
      'With on-chain escrow on, switch nodes only when no on-chain order or bond is open: the new node does not follow the addresses the old one was watching.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  inputSpec,

  async ({ effects }) => ({ node: await nodePref(effects) }),

  async ({ effects, input }) => {
    await storeJson.merge(effects, { node: input.node })
  },
)

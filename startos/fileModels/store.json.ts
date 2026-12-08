import { FileHelper, T, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { defaultNodeId, NodeId, nodeIds, settled } from '../utils'

/**
 * The package's own choices (0.9.17:3). node: the Bitcoin node the coordinator uses (the Bitcoin
 * Node action). Missing, as on every install from before 0.9.17:3, it is Knots (BLAKE2b)
 * Companion, the only node then offered.
 */
const shape = z.object({
  node: z.enum(nodeIds).catch(defaultNodeId),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: '/startos-store.json' },
  shape,
)

/** The chosen node, read reactively; the default while the file is absent. */
export const chosenNode = async (effects: T.Effects): Promise<NodeId> =>
  (await settled(() => storeJson.read((s) => s.node).const(effects))) ??
  defaultNodeId

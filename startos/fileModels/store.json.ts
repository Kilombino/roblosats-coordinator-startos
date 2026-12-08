import { FileHelper, T, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import {
  NodeId,
  nodeIds,
  NodePref,
  nodePrefs,
  nodeState,
  pickNode,
  settled,
} from '../utils'

/**
 * The package's own state.
 * - node: the Bitcoin Node setting. `auto` (missing, as on every install that never ran the
 *   action, and on every install from before 0.9.17:3) uses the node installed (pickNode); the
 *   Bitcoin Node action can force `knots-blake2b` or `bitcoind` (an explicit 0.9.17:3 choice stays).
 * - lastNode: the node main last ran with (0.9.17:4), which Automatic keeps while it is acceptable.
 */
const shape = z.looseObject({
  node: z.enum(nodePrefs).catch('auto'),
  lastNode: z.enum(nodeIds).optional().catch(undefined),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: '/startos-store.json' },
  shape,
)

/** The Bitcoin Node setting, read reactively; `auto` while the file is absent. */
export const nodePref = async (effects: T.Effects): Promise<NodePref> =>
  (await settled(() => storeJson.read((s) => s.node).const(effects))) ?? 'auto'

/**
 * The node the coordinator uses (pickNode), read reactively: it changes when the setting changes
 * or, in Automatic, when a node is installed, removed or crosses 29.4.3. `lastNode` is read once
 * where main writes it (`watchLast: false`), so recording it does not restart main.
 */
export async function chosenNode(
  effects: T.Effects,
  { watchLast = true }: { watchLast?: boolean } = {},
): Promise<NodeId> {
  const pref = await nodePref(effects)
  if (pref !== 'auto') return pref
  const lastRead = storeJson.read((s) => s.lastNode)
  const last =
    (await settled(() =>
      watchLast ? lastRead.const(effects) : lastRead.once(),
    )) ?? undefined
  const state = Object.fromEntries(
    await Promise.all(
      nodeIds.map(
        async (id) =>
          [
            id,
            await sdk
              .getServiceManifest(effects, id, (m) => nodeState(id, m))
              .const(),
          ] as const,
      ),
    ),
  ) as Record<NodeId, ReturnType<typeof nodeState>>
  return pickNode(pref, last, state)
}

import { VersionInfo } from '@start9labs/start-sdk'

export const v0_9_17_3 = VersionInfo.of({
  version: '0.9.17:3',
  releaseNotes: {
    en_US:
      'Any Bitcoin Knots 29.4.3 or later on the BLAKE2b chain can be the Bitcoin node, not only Knots (BLAKE2b) Companion: the new Bitcoin Node action chooses between Knots (BLAKE2b) Companion and Bitcoin Knots under the standard Bitcoin id (bitcoind, as on the mempool.guide and Kilombino registries). Only the chosen node is required, so a server that already runs Bitcoin Knots needs no second node. Bitcoin Core never satisfies it. The page checks that the node is on the BLAKE2b chain and will not switch on-chain escrow on otherwise. An existing install keeps Knots (BLAKE2b) Companion. Same Roblosats 0.9.17-1; going back to 0.9.17:2 is safe (it uses the Companion again).',
    es_ES:
      'Cualquier Bitcoin Knots 29.4.3 o posterior en la cadena BLAKE2b puede ser el nodo Bitcoin, no solo Knots (BLAKE2b) Companion: la nueva acción Nodo Bitcoin elige entre Knots (BLAKE2b) Companion y Bitcoin Knots con el id estándar de Bitcoin (bitcoind, como en las tiendas de mempool.guide y de Kilombino). Solo se requiere el nodo elegido, así que un servidor que ya tiene Bitcoin Knots no necesita un segundo nodo. Bitcoin Core nunca vale. La página comprueba que el nodo está en la cadena BLAKE2b y, si no, no deja activar el depósito on-chain. Una instalación existente sigue con Knots (BLAKE2b) Companion. Mismo Roblosats 0.9.17-1; volver a 0.9.17:2 es seguro (vuelve a usar el Companion).',
    de_DE:
      'Jedes Bitcoin Knots 29.4.3 oder neuer auf der BLAKE2b-Chain kann der Bitcoin-Node sein, nicht nur Knots (BLAKE2b) Companion: Die neue Aktion Bitcoin-Node wählt zwischen Knots (BLAKE2b) Companion und Bitcoin Knots unter der Standard-Bitcoin-ID (bitcoind). Nur der gewählte Node ist erforderlich. Bitcoin Core wird nie akzeptiert. Bestehende Installationen bleiben beim Companion. Zurück zu 0.9.17:2 ist sicher.',
    pl_PL:
      'Węzłem Bitcoin może być dowolny Bitcoin Knots 29.4.3 lub nowszy na łańcuchu BLAKE2b, nie tylko Knots (BLAKE2b) Companion: nowa akcja Węzeł Bitcoin wybiera między Knots (BLAKE2b) Companion a Bitcoin Knots pod standardowym identyfikatorem Bitcoin (bitcoind). Wymagany jest tylko wybrany węzeł. Bitcoin Core nigdy nie jest akceptowany. Istniejące instalacje zostają przy Companion. Powrót do 0.9.17:2 jest bezpieczny.',
    fr_FR:
      "N'importe quel Bitcoin Knots 29.4.3 ou ultérieur sur la chaîne BLAKE2b peut être le nœud Bitcoin, pas seulement Knots (BLAKE2b) Companion : la nouvelle action Nœud Bitcoin choisit entre Knots (BLAKE2b) Companion et Bitcoin Knots sous l'identifiant Bitcoin standard (bitcoind). Seul le nœud choisi est requis. Bitcoin Core n'est jamais accepté. Une installation existante reste sur le Companion. Revenir à 0.9.17:2 est sûr.",
  },
  migrations: {
    // Nothing to move: without startos-store.json the node is Knots (BLAKE2b) Companion.
    up: async () => {},
    // 0.9.17:2 always uses Knots (BLAKE2b) Companion; startos-store.json stays, unread.
    down: async () => {},
  },
})

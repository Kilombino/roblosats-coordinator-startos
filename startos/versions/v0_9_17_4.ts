import { VersionInfo } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'

export const v0_9_17_4 = VersionInfo.of({
  version: '0.9.17:4',
  releaseNotes: {
    en_US:
      'The Bitcoin node is detected: by default (Bitcoin Node: Automatic) the coordinator uses whichever Bitcoin Knots 29.4.3 or later on the BLAKE2b chain is installed, Knots (BLAKE2b) Companion or Bitcoin Knots (bitcoind), with no action to run. With both installed it prefers the Companion, and it keeps the node in use while that stays installed. The Bitcoin Node action can still force one, and a node chosen there in 0.9.17:3 stays chosen. Bitcoin Core is never accepted. Same Roblosats 0.9.17-1; going back to 0.9.17:3 keeps the node in use.',
    es_ES:
      'El nodo Bitcoin se detecta: por defecto (Nodo Bitcoin: Automático) el coordinador usa el Bitcoin Knots 29.4.3 o posterior en la cadena BLAKE2b que esté instalado, Knots (BLAKE2b) Companion o Bitcoin Knots (bitcoind), sin ejecutar ninguna acción. Si están los dos prefiere el Companion, y mantiene el nodo en uso mientras siga instalado. La acción Nodo Bitcoin sigue pudiendo forzar uno, y el que se eligió ahí en 0.9.17:3 se mantiene. Bitcoin Core nunca vale. Mismo Roblosats 0.9.17-1; volver a 0.9.17:3 conserva el nodo en uso.',
    de_DE:
      'Der Bitcoin-Node wird erkannt: Standardmäßig (Bitcoin-Node: Automatisch) nutzt der Koordinator das installierte Bitcoin Knots 29.4.3 oder neuer auf der BLAKE2b-Chain, Knots (BLAKE2b) Companion oder Bitcoin Knots (bitcoind), ohne Aktion. Sind beide installiert, bevorzugt er den Companion und bleibt beim genutzten Node, solange er installiert ist. Die Aktion Bitcoin-Node kann weiterhin einen erzwingen; eine Wahl aus 0.9.17:3 bleibt. Bitcoin Core wird nie akzeptiert. Zurück zu 0.9.17:3 behält den genutzten Node.',
    pl_PL:
      'Węzeł Bitcoin jest wykrywany: domyślnie (Węzeł Bitcoin: Automatycznie) koordynator używa zainstalowanego Bitcoin Knots 29.4.3 lub nowszego na łańcuchu BLAKE2b, Knots (BLAKE2b) Companion lub Bitcoin Knots (bitcoind), bez uruchamiania akcji. Gdy są oba, wybiera Companion i zostaje przy używanym węźle, dopóki jest zainstalowany. Akcja Węzeł Bitcoin nadal może wymusić jeden; wybór z 0.9.17:3 zostaje. Bitcoin Core nigdy nie jest akceptowany. Powrót do 0.9.17:3 zachowuje używany węzeł.',
    fr_FR:
      "Le nœud Bitcoin est détecté : par défaut (Nœud Bitcoin : Automatique) le coordinateur utilise le Bitcoin Knots 29.4.3 ou ultérieur sur la chaîne BLAKE2b qui est installé, Knots (BLAKE2b) Companion ou Bitcoin Knots (bitcoind), sans action à lancer. Si les deux le sont, il préfère le Companion et garde le nœud utilisé tant qu'il reste installé. L'action Nœud Bitcoin peut toujours en imposer un ; un choix fait en 0.9.17:3 est conservé. Bitcoin Core n'est jamais accepté. Revenir à 0.9.17:3 garde le nœud utilisé.",
  },
  migrations: {
    // Nothing to move: a node chosen in 0.9.17:3 stays forced; without one the setting is
    // Automatic (missing `node` reads as `auto`).
    up: async () => {},
    // 0.9.17:3 knows no `auto` (it would read it as the Companion): pin the node in use.
    down: async ({ effects }) => {
      const s = await storeJson.read().once()
      if (s && s.node === 'auto')
        await storeJson.merge(effects, { node: s.lastNode ?? 'knots-blake2b' })
    },
  },
})

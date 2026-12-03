import { VersionInfo } from '@start9labs/start-sdk'

export const v0_9_17_1 = VersionInfo.of({
  version: '0.9.17:1',
  releaseNotes: {
    en_US:
      'Price from NonKYC only: Neoxa is shutting down, so the coordinator no longer asks it. NonKYC (its BTCB2/USDT and BTCB2/BTC books) is now the single price venue, still limited to a 5% move per refresh. Same Roblosats 0.9.17 as before (signed actions, GHSA-22q8-9ghc-jg3h; migration 0076).',
    es_ES:
      'Precio solo de NonKYC: Neoxa cierra, así que el coordinador ya no le pregunta. NonKYC (sus libros BTCB2/USDT y BTCB2/BTC) es ahora la única fuente de precio, que sigue sin poder moverse más de un 5 % por actualización. Mismo Roblosats 0.9.17 que antes (acciones firmadas, GHSA-22q8-9ghc-jg3h; migración 0076).',
    de_DE:
      'Preis nur noch von NonKYC: Neoxa wird eingestellt. NonKYC (BTCB2/USDT und BTCB2/BTC) ist die einzige Preisquelle, weiterhin höchstens 5 % Änderung pro Aktualisierung. Sonst unverändert Roblosats 0.9.17.',
    pl_PL:
      'Cena tylko z NonKYC: Neoxa kończy działalność. NonKYC (BTCB2/USDT i BTCB2/BTC) jest jedynym źródłem ceny, nadal z limitem 5% zmiany na odświeżenie. Poza tym bez zmian Roblosats 0.9.17.',
    fr_FR:
      'Prix depuis NonKYC uniquement : Neoxa ferme. NonKYC (BTCB2/USDT et BTCB2/BTC) est la seule source de prix, toujours limitée à 5 % de variation par actualisation. Sinon, Roblosats 0.9.17 inchangé.',
  },
  migrations: {
    up: async () => {},
    // 0076 only adds two nullable columns: 0.9.16 runs on the same database
    down: async () => {},
  },
})

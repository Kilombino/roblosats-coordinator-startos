import { VersionInfo } from '@start9labs/start-sdk'
export const current = VersionInfo.of({
  version: '0.9.23:1',
  releaseNotes: {
    en_US: `Roblosats coordinator 0.9.23-c1: the agreed amount of a 丰 sat order at market price stays fixed during the trade; notices on Telegram and Nostr say whether the order's BTC moves over Lightning or on-chain. The web client it serves is Roblosats 0.9.23. No database migrations.`,
    es_ES: `Coordinador de Roblosats 0.9.23-c1: la cantidad acordada de una orden 丰 sat a precio de mercado queda fija durante el intercambio; los avisos de Telegram y Nostr dicen si el BTC de la orden va por Lightning u on-chain. El cliente web que sirve es Roblosats 0.9.23. Sin migraciones de base de datos.`,
    de_DE: `Roblosats-Koordinator 0.9.23-c1: der vereinbarte Betrag einer 丰-sat-Order zum Marktpreis bleibt während des Handels fest; Hinweise auf Telegram und Nostr sagen, ob das BTC der Order über Lightning oder on-chain läuft. Web-Client Roblosats 0.9.23. Keine Datenbankmigrationen.`,
    pl_PL: `Koordynator Roblosats 0.9.23-c1: uzgodniona kwota zlecenia 丰 sat po cenie rynkowej pozostaje stała w trakcie wymiany; powiadomienia na Telegramie i w Nostr mówią, czy BTC zlecenia idzie przez Lightning, czy on-chain. Klient web: Roblosats 0.9.23. Bez migracji bazy danych.`,
    fr_FR: `Coordinateur Roblosats 0.9.23-c1 : le montant convenu d'un ordre 丰 sat au prix du marché reste fixe pendant l'échange ; les notifications Telegram et Nostr indiquent si le BTC de l'ordre passe par Lightning ou on-chain. Client web Roblosats 0.9.23. Aucune migration de base de données.`,
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})

import { VersionInfo } from '@start9labs/start-sdk'

export const v0_9_19_1 = VersionInfo.of({
  version: '0.9.19:1',
  releaseNotes: {
    en_US:
      "The coordinator's Nostr relay accepts 20 subscriptions per connection (it was 3). In the app's Nostr chat mode each robot in a user's garage needs one, plus one for the order book: with three or more robots the relay refused one and the other side's new messages could stop arriving in the chat. Same Roblosats 0.9.19 server; nothing else changes.",
    es_ES:
      'El relay Nostr del coordinador acepta 20 suscripciones por conexión (eran 3). En el modo de chat Nostr de la app cada robot del garaje necesita una, más una para el libro: con tres o más robots el relay rechazaba una y los mensajes nuevos de la otra parte podían dejar de llegar al chat. Mismo servidor Roblosats 0.9.19; nada más cambia.',
    de_DE:
      'Das Nostr-Relay des Koordinators nimmt 20 Abonnements pro Verbindung an (vorher 3). Im Nostr-Chatmodus braucht jeder Roboter in der Garage eines, plus eines für das Orderbuch: Ab drei Robotern lehnte das Relay eines ab, und neue Nachrichten der Gegenseite kamen im Chat womöglich nicht mehr an. Gleicher Roblosats-0.9.19-Server.',
    pl_PL:
      'Przekaźnik Nostr koordynatora przyjmuje 20 subskrypcji na połączenie (było 3). W trybie czatu Nostr każdy robot w garażu potrzebuje jednej, plus jedna dla księgi zleceń: przy trzech lub więcej robotach przekaźnik odrzucał jedną i nowe wiadomości drugiej strony mogły nie docierać do czatu. Ten sam serwer Roblosats 0.9.19.',
    fr_FR:
      "Le relais Nostr du coordinateur accepte 20 abonnements par connexion (c'était 3). En mode de chat Nostr, chaque robot du garage en utilise un, plus un pour le carnet d'ordres : avec trois robots ou plus, le relais en refusait un et les nouveaux messages de l'autre partie pouvaient ne plus arriver dans le chat. Même serveur Roblosats 0.9.19.",
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})

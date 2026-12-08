import { VersionInfo } from '@start9labs/start-sdk'

export const v0_9_17_2 = VersionInfo.of({
  version: '0.9.17:2',
  releaseNotes: {
    en_US:
      'Roblosats 0.9.17-1 (server only): signed messages are checked over UTF-8, as the apps sign them. Before, a dispute statement with an accented letter (á, ñ, à, ç...) was refused with error 1048 although its signature was valid, and an emoji or another character outside Latin-1 made the request fail. No migrations: going back to 0.9.17:1 is safe.',
    es_ES:
      'Roblosats 0.9.17-1 (solo servidor): los mensajes firmados se comprueban en UTF-8, como los firman las apps. Antes, una declaración de disputa con una letra acentuada (á, ñ, à, ç...) se rechazaba con el error 1048 aunque la firma fuera válida, y un emoji u otro carácter fuera de Latin-1 hacía fallar la petición. Sin migraciones: volver a 0.9.17:1 es seguro.',
    de_DE:
      'Roblosats 0.9.17-1 (nur Server): signierte Nachrichten werden als UTF-8 geprüft. Vorher wurden Aussagen mit Akzenten (á, ñ, ç...) mit Fehler 1048 abgelehnt, Emojis ließen die Anfrage scheitern. Keine Migrationen; Zurück zu 0.9.17:1 ist sicher.',
    pl_PL:
      'Roblosats 0.9.17-1 (tylko serwer): podpisane wiadomości są sprawdzane jako UTF-8. Wcześniej oświadczenia ze znakami akcentowanymi (á, ñ, ç...) były odrzucane z błędem 1048, a emoji powodowały błąd żądania. Bez migracji; powrót do 0.9.17:1 jest bezpieczny.',
    fr_FR:
      "Roblosats 0.9.17-1 (serveur uniquement) : les messages signés sont vérifiés en UTF-8. Avant, une déclaration avec un accent (á, ñ, ç...) était refusée avec l'erreur 1048 et un emoji faisait échouer la requête. Aucune migration ; revenir à 0.9.17:1 est sûr.",
  },
  migrations: {
    up: async () => {},
    // no migrations: 0.9.17:1 runs on the same database
    down: async () => {},
  },
})

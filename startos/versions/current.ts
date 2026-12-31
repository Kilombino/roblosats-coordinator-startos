import { VersionInfo } from '@start9labs/start-sdk'
export const current = VersionInfo.of({
  version: '0.9.21:1',
  releaseNotes: {
    en_US:
      "Roblosats coordinator 0.9.21-c1: collaborative cancel requests are cleared when the buyer confirms the payment as sent (and when that is undone), so a cancel after that needs a new request and its acceptance; a taker of a range order sees the amount it is taking, not the order's maximum, before its bond locks. The web client it serves is Roblosats 0.9.21. No database migrations.",
    es_ES:
      'Coordinador de Roblosats 0.9.21-c1: las peticiones de cancelación colaborativa se borran cuando el comprador confirma el pago como enviado (y cuando lo deshace), así que una cancelación después necesita una petición nueva y su aceptación; quien toma una orden con rango ve la cantidad que toma, no el máximo de la orden, antes de bloquear su fianza. El cliente web que sirve es Roblosats 0.9.21. Sin migraciones de base de datos.',
    de_DE:
      'Roblosats-Koordinator 0.9.21-c1: Anfragen zum gemeinsamen Abbruch werden gelöscht, wenn der Käufer die Zahlung als gesendet bestätigt (und wenn er das zurücknimmt); ein Abbruch danach braucht eine neue Anfrage und deren Annahme. Wer eine Order mit Spanne annimmt, sieht vor dem Sperren seiner Kaution den angenommenen Betrag, nicht das Maximum. Web-Client Roblosats 0.9.21. Keine Datenbankmigrationen.',
    pl_PL:
      'Koordynator Roblosats 0.9.21-c1: prośby o wspólne anulowanie są usuwane, gdy kupujący potwierdzi wysłanie płatności (i gdy to cofnie), więc anulowanie potem wymaga nowej prośby i jej akceptacji; przyjmujący zlecenie z zakresem widzi kwotę, którą przyjmuje, a nie maksimum, zanim zablokuje kaucję. Klient web: Roblosats 0.9.21. Bez migracji bazy danych.',
    fr_FR:
      "Coordinateur Roblosats 0.9.21-c1 : les demandes d'annulation collaborative sont effacées quand l'acheteur confirme le paiement comme envoyé (et quand il l'annule), donc une annulation ensuite demande une nouvelle demande et son acceptation ; celui qui prend un ordre à plage voit le montant qu'il prend, pas le maximum, avant de bloquer sa caution. Client web Roblosats 0.9.21. Aucune migration de base de données.",
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})

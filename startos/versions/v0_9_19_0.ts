import { VersionInfo } from '@start9labs/start-sdk'

export const v0_9_19_0 = VersionInfo.of({
  version: '0.9.19:0',
  releaseNotes: {
    en_US:
      "Roblosats 0.9.19. Reward withdrawals can no longer get stuck: the server waits 90 s for a request (it waited 30 s, as long as the reward payment, and a slow payment was cut off with the robot's rewards taken out), the payment gives up waiting after 20 s, and every 5 minutes the coordinator asks the Lightning node how any unfinished withdrawal ended: paid, or the rewards go back to the robot, once. Malformed requests get a clear error instead of a server error, and dispute statements with the chat attached arrive exactly as written. No database migrations; going back to 0.9.17:4 is safe.",
    es_ES:
      'Roblosats 0.9.19. Las retiradas de recompensas ya no se quedan colgadas: el servidor espera 90 s por petición (esperaba 30 s, lo mismo que el pago de la recompensa, y un pago lento se cortaba con las recompensas del robot ya descontadas), el pago deja de esperar a los 20 s y cada 5 minutos el coordinador pregunta al nodo Lightning cómo acabó cada retirada pendiente: pagada, o las recompensas vuelven al robot, una sola vez. Las peticiones mal formadas reciben un error claro en vez de un error del servidor, y las declaraciones de disputa con el chat adjunto llegan tal cual. Sin migraciones de base de datos; volver a 0.9.17:4 es seguro.',
    de_DE:
      'Roblosats 0.9.19. Auszahlungen von Belohnungen bleiben nicht mehr hängen: Der Server wartet 90 s pro Anfrage, die Zahlung wartet höchstens 20 s, und alle 5 Minuten fragt der Koordinator den Lightning-Node, wie jede offene Auszahlung endete: bezahlt, oder die Belohnung geht einmal an den Roboter zurück. Fehlerhafte Anfragen erhalten einen klaren Fehler statt eines Serverfehlers. Keine Datenbankmigrationen; zurück zu 0.9.17:4 ist sicher.',
    pl_PL:
      'Roblosats 0.9.19. Wypłaty nagród już się nie zawieszają: serwer czeka 90 s na żądanie, płatność czeka najwyżej 20 s, a co 5 minut koordynator pyta węzeł Lightning, jak zakończyła się każda niedokończona wypłata: zapłacona albo nagroda wraca do robota, jeden raz. Błędne żądania dostają jasny błąd zamiast błędu serwera. Bez migracji bazy danych; powrót do 0.9.17:4 jest bezpieczny.',
    fr_FR:
      "Roblosats 0.9.19. Les retraits de récompenses ne restent plus bloqués : le serveur attend 90 s par requête, le paiement attend au plus 20 s, et toutes les 5 minutes le coordinateur demande au nœud Lightning comment chaque retrait inachevé s'est terminé : payé, ou la récompense revient au robot, une seule fois. Les requêtes malformées reçoivent une erreur claire au lieu d'une erreur serveur. Aucune migration de base de données ; revenir à 0.9.17:4 est sûr.",
  },
  migrations: {
    // Same settings and store as 0.9.17:4 (the new values come from utils.ts).
    up: async () => {},
    down: async () => {},
  },
})

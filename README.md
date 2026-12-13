# NO OFF-CAMERA • Director 3.3.0

SillyTavern UI-Extension für NO OFF-CAMERA 3.2 im Einzelchat. Die vorhandene Karte und das vorhandene Preset 3.2 bleiben gültig. Beide werden getrennt verteilt.

## Installieren

1. Bei manueller Vorversion den alten Ordner noc-director außerhalb der Extensions sichern und entfernen. Keine zweite Kopie aktiv lassen.
2. Unter Extensions → Install Extension die für den SillyTavern-Server erreichbare Git-URL dieses Repositorys einfügen. Bei privaten Repositorys muss der Server Leserechte haben. Keine Zugangsdaten in URLs eintragen. Alternativ diesen Ordner mit manifest.json direkt unter public/scripts/extensions/third-party/noc-director ablegen.
3. SillyTavern neu laden. Unter Extensions den Bereich „NO OFF-CAMERA · Director 3.3“ öffnen. Gespeichertes Chat-Completion-Profil mit Modell wählen und Test Connection ausführen. Für die bisherige Verwendung „Aktive Verbindung“ beibehalten. Nach Profiländerungen Bereich schließen und erneut öffnen.
4. Eine reguläre Spielnachricht senden. „Show Current State“ zeigt den zuletzt gespeicherten Stand. Beim ersten Start ohne Stand ist auch die Vorschau erst nach einer erfolgreichen Simulation verfügbar. Das Laden der Extension allein startet keine Modellanfrage.

## Bedienung

Einstellungen gelten für alle unterstützten Chats des SillyTavern-Benutzers. Das feste Profil gilt ausschließlich für den Director. Eine fehlende Verbindung wechselt niemals automatisch zum anderen Modell. Die Auswahl der aktiven Verbindung verwendet die aktuellen Chat-Completion-Einstellungen. Der Verbindungstest sendet eine kurze Anfrage ohne Chatdaten. Eine Antwort bestätigt die Erreichbarkeit, keine erfolgreiche Spielsimulation.

- Automatisch überspringt bis zu zwei kurze Dialogzüge. „Jeder Spielzug“ prüft bei jedem neuen regulären Spielzug. OOC pausiert. Swipes verwenden den bisherigen Stand.
- 2100 Ausgabetokens, bis zu zehn jüngere Nachrichten und 2600 Zeichen je Nachricht sind die Ausgangswerte. Höhere Werte können Kosten erhöhen.
- Quoten- und NPC-Intervalle sind Vorgaben für die Modellbewertung in Spielminuten. Es läuft kein Hintergrundtimer.
- Bei Fehlern standardmäßig weiterspielen oder wahlweise die Generierung stoppen. Debug zeigt technische Metadaten in der Browserkonsole. Meldungen stehen ab Werk auf „Nur Fehler“.
- Run Simulation erzeugt eine kostenpflichtige Vorschau je nach Anbieter. Sie verändert weder Uhr noch Einzüge. Show Current State liest lokal. Beide Ansichten enthalten Spoiler.

## Daten und Grenzen

Das gewählte Modell erhält die Spielprämisse und Figurenübersicht aus der Karte, die aktuelle Simulation und einen begrenzten Chatabschnitt. Der Spielstand in den Nachrichtenmetadaten kann beim Export sichtbar sein. Die Extension speichert keine API-Schlüssel. VectFox und der NPC-Importer bleiben separat. Die Vorab-Simulation kann bei einer abgebrochenen Hauptantwort einen bereits geplanten Schritt enthalten. Kein Live-Nachweis für deine Kombination aus Anbieter, VectFox und SillyTavern. Bei Problemen zunächst auf aktive Verbindung zurückschalten oder die Vorversion wiederherstellen.

### VectFox / RegEx history filter

Apply to historical message text before chunking, excluding the current Director system prompt and saved metadata. Replace all matches with an empty string (global flag):

    /\[NOC32_SCENE\](?:(?!\[\/?NOC32_SCENE\])[\s\S])*\[\/NOC32_SCENE\]/g

For fields accepting a bare pattern, omit the outer slashes and enable global replacement separately. The filter leaves unmatched legacy markers intact. Do not extend matches to the end of a message.

# Nachkriegszeit

Lernmaterialien für den Leistungskurs Geschichte (Q2, Abitur 2027, Gymnasium NRW), Reihe „Die doppelte Staatsgründung 1949: geplantes Ziel oder ungewollte Folge der alliierten Deutschlandpolitik?“.

## Lernspiel „Vom Verbündeten zum Gegner“ (`spiel/`)

Entscheidungsspiel für eine EVA-Stunde (45 Minuten, Fortsetzung als Hausaufgabe). Die Schülerinnen und Schüler spielen zu zweit an einem Tablet die USA und die UdSSR und treffen in sieben Runden (1945–1949) verdeckt Entscheidungen:

1. Potsdam 1945: Reparationen
2. 1945/46: Umgestaltung der Zonen (Bodenreform, SED, Privateigentum)
3. 1946: Scheitern der Wirtschaftseinheit (Reparationsstopp, Byrnes, Molotow)
4. 1947: Truman-Doktrin, Marshall-Plan, Kominform
5. 1948: Markt oder Plan? (mit Sortierübung), Währungsreform
6. 1948/49: Berlin-Krise
7. 1949: Zwei Staaten

Nach jeder Runde zeigt das Spiel, wie die Gegenseite die Entscheidung deutete, einen Realitätscheck und die historische Entscheidung. Zwei Anzeigen verfolgen das Misstrauen zwischen Ost und West und die wirtschaftliche Einheit Deutschlands. Die Auswertung enthält einen Verlaufsvergleich mit der Geschichte, eine Einordnung in historiografische Deutungen und ein Urteil zur These vom Zerfall der Anti-Hitler-Koalition. Das Logbuch wird kopiert und in das OneNote-Kursnotizbuch eingefügt.

Der Spielstand wird nur im Browser des jeweiligen Geräts gespeichert.

Die Seite ist eine einzelne HTML-Datei ohne Build-Schritt und läuft über GitHub Pages.

## Lernspiel „Der ‚Kalte‘ Krieg?“ (`kalter-krieg/`)

Entscheidungsspiel für die Reihe Ost-West-Konflikt (ersetzt die Stunden zu Wettrüsten, Stellvertreterkriegen, Kubakrise und Entspannung, etwa zwei Doppelstunden). Allein spielbar, im Unterricht und zu Hause. Leitfrage: „Sicherte der Kalte Krieg den Frieden?“

Acht Runden: Korea 1950, Ungarn 1956, Sputnik 1957, Berlin 1958–61 (kurz), Kuba 1962 (5a Kennedy/Chruschtschow, 5b Schwarzer Samstag mit Kennedy und Archipow auf B-59), Vietnam 1964/65, Helsinki 1975. Jede Runde: Lage, Quellen mit Herkunft und Art (wörtlich übersetzt oder zusammengefasst), Konflikt herausarbeiten (Zuordnung und Kernsatz), Entscheidung für die USA, dann für die UdSSR, Begründung, Folgen mit Realitätscheck, Fieberkurve (eigene, historische, Kurs) und Argumente für die Leitfrage. Am Ende Positionslinie, Kurspositionen und Logbuch für OneNote.

Dateien: `index.html` (Spiel), `inhalte.js` (alle Texte, hier lassen sich Quellen und Optionen ändern), `stil.css`, `api.php` (Server, PHP mit SQLite), `lehrer.html` (Lehreransicht mit Beamer-Modus), `img/` (Hintergrundbilder).

### Einrichtung auf dem Lernpfade-Server

1. In `api.php` oben `LEHRER_PASSWORT` ändern.
2. Den ganzen Ordner `kalter-krieg/` auf den Server laden.
3. `lehrer.html` aufrufen, mit dem Passwort anmelden, Kurs anlegen. Den angezeigten Kurscode geben Sie den Lernenden.
4. Die Lernenden öffnen `index.html` und melden sich mit Kurscode, Geheimname und vierstelliger PIN an.

Die Datenbank entsteht automatisch im Unterordner `daten/`, der per `.htaccess` gesperrt wird (Apache). Läuft der Server mit nginx, `DATEN_ORDNER` in `api.php` auf einen Ordner außerhalb des Web-Verzeichnisses setzen.

Gespeichert werden nur Kurscode, Geheimname, PIN als Hash, Spielstand, Entscheidungen, Begründungen und die Position am Ende. Nach der Reihe lassen sich in der Lehreransicht alle Daten eines Kurses löschen. Ist der Server nicht erreichbar, läuft das Spiel lokal ohne Kursdaten weiter.

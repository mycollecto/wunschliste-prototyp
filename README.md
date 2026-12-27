# Wunschliste (Prototyp)

Klickbarer Prototyp einer Wunschlisten-App. Reines HTML, CSS und JavaScript, kein Build-Schritt.

- Neun Skins: Pur, Ja-Wort, Winter, Dschungel, Weltall, Pixel, Meer, Regenbogen, Bonbon
- Wünsche per Link oder von Hand, mit eigenem Foto, Sternen und Notiz
- Teilen per Link, die Liste steckt komprimiert in der Adresse
- Gästeansicht ohne Konto: reservieren oder zusammenlegen
- Danke-Liste nach dem Fest

## Veröffentlichen mit GitHub Pages

Settings, Pages, Source «Deploy from a branch», Branch `main`, Ordner `/ (root)`. Mit dem kostenlosen GitHub-Plan muss das Repository öffentlich sein.

## Gemeinsame Datenbank einschalten

1. In Supabase ein Projekt anlegen und `supabase/schema.sql` im SQL Editor ausführen.
2. Project URL und Publishable Key in `config.js` eintragen. Beide dürfen öffentlich sein.

Ohne diese Werte speichert die App alles nur auf dem Gerät. Tabellen sind von aussen nicht lesbar, alles läuft über geprüfte Funktionen. Geteilte Listen löscht die Datenbank 90 Tage nach dem Fest.

## Grenzen

- Ohne Datenbank bleiben Reservierungen auf dem jeweiligen Gerät.
- Amazon-Links: Name aus geteiltem Text oder Adresse, Foto und Preis von Hand. Es wird nichts ausgelesen.
- Die Link-Vorschau nutzt den Dienst Microlink. Nicht jeder Shop liefert Bild oder Preis.
- Keine Partnerlinks, kein Konto, kein Server.

Schriften: über Fontsource bezogen, SIL Open Font License.

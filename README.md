# Klickzähler

Eine kleine, offlinefähige PWA: Tippe auf „Weiterzählen“, um den Zähler um eins zu erhöhen. Der Zählerstand bleibt im lokalen Speicher dieses Geräts erhalten.

## Auf dem iPhone installieren

1. Öffne die veröffentlichte HTTPS-Adresse in **Safari**.
2. Tippe auf **Teilen** und dann auf **Zum Home-Bildschirm**.
3. Öffne die App über das neue Symbol auf dem Home-Bildschirm.

## Mit GitHub Pages veröffentlichen

1. Erstelle ein neues GitHub-Repository und lade den Inhalt dieses Ordners in dessen Stammverzeichnis hoch.
2. Behalte den Workflow `.github/workflows/deploy.yml` bei und pushe auf den Branch `main`.
3. Öffne im Repository **Settings → Pages** und wähle unter **Build and deployment** die Quelle **GitHub Actions**.
4. Nach dem erfolgreichen Workflow-Lauf ist die App unter der angezeigten Pages-Adresse verfügbar.

Es gibt keinen Build-Schritt und keine zusätzlichen Abhängigkeiten. Der Service Worker stellt die App nach dem ersten Laden auch offline bereit.

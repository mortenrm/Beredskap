# Beredskapslager

En liten nettapp (PWA) for å holde oversikt over beredskapslageret: varer, bilder og utløpsdatoer. Alt lagres lokalt i nettleseren (IndexedDB), ingenting sendes noe sted, bortsett fra valgfri bildeanalyse med egen Gemini-nøkkel.

**Åpne:** https://mortenrm.github.io/Beredskap/

**Installere på telefonen (Android/Chrome):** åpne lenken, menyen ⋮ → «Legg til på startskjermen» / «Installer app».

## Filer

- `index.html` – hele appen
- `manifest.json` – navn, farger og ikoner til hjemskjermen
- `sw.js` – service worker: nett først, cache som reserve (virker uten nett, og nye versjoner kommer med en gang)
- `icon-192.png`, `icon-512.png` – ikoner, lages av `python scripts/lag_ikoner.py`

## Oppdatere

Rediger `index.html`, commit og push til `main`. GitHub Pages publiserer på under et minutt. Endrer du `sw.js`, bump `CACHE_NAME`.

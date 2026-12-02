# Beredskapslager

En liten nettapp (PWA) for å holde oversikt over beredskapslageret: varer, bilder og utløpsdatoer, pluss en håndbok med tips, oppskrifter og sjekklister for hushold i Innlandet. Alt lagres lokalt i nettleseren (IndexedDB), ingenting sendes noe sted, bortsett fra valgfri bildeanalyse med egen Gemini-nøkkel.

**Åpne:** https://mortenrm.github.io/Beredskap/

**Installere på telefonen (Android/Chrome):** åpne lenken, menyen ⋮ → «Legg til på startskjermen» / «Installer app».

## Filer

- `index.html` – hele appen, inkludert håndbok-leseren (Markdown-visning, søk, utskrift)
- `handbok/` – kapitlene som Markdown-filer, og `index.json` som styrer rekkefølge og titler
- `manifest.json` – navn, farger og ikoner til hjemskjermen
- `sw.js` – service worker: nett først, cache som reserve. Kapitlene forhåndslastes, så håndboka virker uten nett
- `icon-192.png`, `icon-512.png` – ikoner, lages av `python scripts/lag_ikoner.py`

## Strekkodeleser

«Skann» (nederst til venstre, og i vare-dialogen) åpner kameraet og leser EAN-koder, Code 128, GS1 DataMatrix og QR med den innebygde leseren i Chrome på Android. Koden slås opp i Open Food Facts, og svaret huskes på enheten, så neste skanning virker uten nett. Ukjente koder husker appen når du har gitt varen navn én gang. En vare som alt finnes, får «+1 på lager» med ett trykk. Vanlige strekkoder inneholder ikke holdbarhet. Inneholder en 2D-kode dato (GS1 AI 17/15), fylles den inn. Nettlesere uten strekkodeleser (de fleste på PC) får et felt der koden skrives inn.

## Håndboka

Kapitlene ligger i `handbok/` som vanlig Markdown: overskrifter, lister, tabeller, sitater og avkrysningsbokser. Legg til et kapittel ved å lage en ny `.md`-fil, føre den opp i `handbok/index.json` og legge stien til i `ASSETS` i `sw.js`. Utskriftsknappen i appen lager én samlet papirutgave med forside og innholdsfortegnelse.

Bilder legges i `handbok/bilder/` og settes inn med `![bildetekst](bilder/fil.svg)` på egen linje. SVG-er limes inn i sida, så de følger fargene på skjerm og blir svarte på papir. Foto (`.jpg`, `.png`, `.webp`) vises som vanlige bilder og kan trykkes på for fullskjerm. Hold foto under ca. 100 KB hver, de lastes ned til telefonen. Husk å føre nye bilder opp i `ASSETS` i `sw.js`.

Innholdet er utkast skrevet som støtte. Alt om sopp, ville planter, vannrensing og medisiner bør leses gjennom mot kildene som står nederst i hvert kapittel.

## Oppdatere

Rediger, commit og push til `main`. GitHub Pages publiserer på under et minutt. Endrer du `sw.js` eller legger til filer som skal virke offline, bump `CACHE_NAME`.

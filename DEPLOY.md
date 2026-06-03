# ILH – Innsatsleder Helse: publisering (permanent hosting)

Denne mappa er hele appen som statiske filer. Velg **én** av metodene under. Begge gir gratis `https`-adresse (kreves for GPS-kart og «Legg til på Hjem-skjerm»).

---

## Alternativ 1 — Netlify Drop (enklest, ingen koding)
1. Gå til **https://app.netlify.com/drop**
2. Dra **hele denne `ilh-app`-mappa** inn på siden.
3. Du får umiddelbart en adresse, f.eks. `https://abc123.netlify.app`.
4. Lag en gratis Netlify-konto for å **beholde** siden (ellers slettes den etter en stund).
5. Valgfritt: *Site settings → Change site name* for penere adresse, og *Domain settings* for eget domene.

**Oppdatere appen/tilgang senere:** rediger filen og dra mappa inn på nytt (Netlify → *Deploys → Drag and drop*).

---

## Alternativ 2 — GitHub Pages (gratis, permanent)
Krever en GitHub-konto. Mappa er allerede et git-repo med én commit.

1. Opprett et **nytt, tomt** repo på **https://github.com/new** (f.eks. `ilh-app`). Ikke huk av for README/lisens.
2. Åpne et terminalvindu i denne mappa og kjør (bytt ut `USERNAME` og `REPO`):
   ```
   git remote add origin https://github.com/USERNAME/REPO.git
   git branch -M main
   git push -u origin main
   ```
3. På GitHub: **Settings → Pages → Source: «Deploy from a branch» → Branch: `main` / `/ (root)` → Save**.
4. Etter ~1 minutt ligger appen på `https://USERNAME.github.io/REPO/`.

**Oppdatere tilgang senere:**
```
git add tilgang.json
git commit -m "Oppdater tilgang"
git push
```

---

## Styre tilgang (hvem som får logge inn)
Rediger **`tilgang.json`**:
```json
{ "apenForAlle": false,
  "godkjente": ["matsh@sshf.no", "mats@listermedical.no"],
  "domener": ["listermedical.no"] }
```
- `apenForAlle: true` = alle med gyldig e-post slipper inn.
- `godkjente` = enkelt-e-poster. `domener` = hele domener (alle @listermedical.no).
- De to e-postene ligger også som innebygd reserve i `index.html` (`KONFIG.godkjenteEpost`) i tilfelle `tilgang.json` ikke kan hentes.

## Andre innstillinger (øverst i index.html, `const KONFIG`)
- `fastMottaker` — fast e-postmottaker for innsendt rapport (tom nå).
- `tilgangskode` — valgfri felles kode for innlogging.
- `tilgangKontakt` — navn som vises i «be om tilgang»-melding.

## Etterpå
Når du har en fast adresse, si fra — så lager jeg en **endelig QR-kode** for den.

## Filer i denne mappa
`index.html`, `ilh-logo.png`, `icon-180/512/1024.png`, `manifest.json`, `tilgang.json`, `leaflet.js`, `leaflet.css`, `netlify.toml`, `_headers`, `.nojekyll`

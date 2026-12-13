# Jobbsökar-tracker

En webbapp för att hålla koll på jobbansökningar: var du har sökt, vad nästa steg är och vad som håller på att bli försenat. Du kan också söka lediga jobb i Platsbanken och spara en annons direkt som en ny ansökan.

**Live:** https://DITT-ANVÄNDARNAMN.github.io/jobbsokar-tracker/

<img src="docs/screenshots/oversikt.png" alt="Översikten med Att göra och alla ansökningar" width="700">

## Varför jag byggde den

När jag sökte jobb låg mina ansökningar utspridda i mejl, anteckningar och webbläsarflikar. Det var lätt att missa en uppföljning eller glömma vilket CV jag hade skickat. Jag ville ha ett ställe som visar vad jag behöver göra härnäst, inte bara en lista.

## Krav

Jag formulerade behoven som user stories med acceptanskriterier.

1. **Som jobbsökare vill jag se vad jag behöver göra härnäst, så att jag inte missar en uppföljning.**
   - Att göra-listan visas överst på startsidan.
   - Ett steg vars datum har passerat markeras med "Försenad".
   - En påbörjad ansökan markeras med "Inte klar".
2. **Som jobbsökare vill jag hitta en ansökan snabbt, så att jag kan svara när en rekryterare ringer.**
   - Jag kan söka på företag, roll eller ort.
   - Jag kan filtrera på status och se hur många ansökningar varje status har.
3. **Som jobbsökare vill jag se hur en ansökan har utvecklats, så att jag vet var i processen jag är.**
   - Varje statusändring sparas med datum i en historik.
4. **Som jobbsökare vill jag spara en annons från Platsbanken, så att jag slipper skriva av den.**
   - Företag, roll, ort, länk och sista ansökningsdag fylls i automatiskt.
   - Jag kan granska och ändra uppgifterna innan jag sparar.
5. **Som jobbsökare vill jag kunna lita på att mina uppgifter finns kvar.**
   - Ansökningarna sparas i webbläsaren mellan besöken.
   - Att ta bort en ansökan kräver bekräftelse.
   - Formuläret stoppar ofullständiga ansökningar och visar vad som behöver rättas.

## Process

1. **Behov:** jag skrev ner vad jag själv behövde: se nästa steg, se vad som är försenat och hitta en ansökan snabbt.
2. **Första versionen:** jag byggde översikten, formuläret och detaljvyn i React.
3. **Wireframes:** sedan ritade jag wireframes i Figma, i gråskala, för att granska strukturen utan färger och detaljer. Jag jämförde dem med appen.
4. **Förbättringar:** jämförelsen gav idéer som jag listar under *Vad jag skulle bygga härnäst*.

| Vy | Wireframe | Färdig app |
|---|---|---|
| Översikt | <img src="docs/wireframes/oversikt.png" alt="Wireframe av översikten" width="380"> | <img src="docs/screenshots/oversikt.png" alt="Översikten i appen" width="380"> |
| Formulär | <img src="docs/wireframes/formular.png" alt="Wireframe av formuläret" width="380"> | <img src="docs/screenshots/formular.png" alt="Formuläret med felmeddelanden" width="380"> |
| Detalj | <img src="docs/wireframes/detalj.png" alt="Wireframe av detaljvyn" width="380"> | <img src="docs/screenshots/detalj.png" alt="Detaljvyn med historik" width="380"> |
| Mobil | <img src="docs/wireframes/mobil.png" alt="Wireframe av mobilvyn" width="200"> | <img src="docs/screenshots/mobil.png" alt="Mobilvyn i appen" width="200"> |
| Sök jobb | – | <img src="docs/screenshots/sok.png" alt="Jobbsökning med träffar från Platsbanken" width="380"> |

## UX-beslut

- **Att göra står först.** Det viktigaste är vad som ska göras härnäst, så det kommer före listan med alla ansökningar.
- **Status visas med text, inte bara färg.** Försenade och ofärdiga uppgifter har gul bakgrund och orden "Försenad" eller "Inte klar", så att de går att förstå även utan att se färgerna.
- **Filterknapparna visar antal**, så att man ser fördelningen direkt utan att klicka.
- **Felsammanfattning överst i formuläret** med länkar som flyttar fokus till fältet som behöver rättas.
- **En sparad annons fyller i formuläret** i stället för att sparas direkt, så att man kan granska och komplettera först.
- **Ta bort kräver bekräftelse**, eftersom det inte går att ångra.
- **På mobil** staplas headern och filterknapparna scrollar i sidled.

## Funktioner

- Lägga till, redigera och ta bort ansökningar
- Att göra-lista med försenade och kommande steg
- Sök och filtrera efter status
- Statushistorik för varje ansökan
- Sök lediga jobb i Platsbanken och spara en annons som ansökan
- Data sparas i webbläsaren (localStorage)

## Teknik

| Verktyg | Används till |
|---|---|
| React 19 + TypeScript | Komponenter och typsäkerhet |
| Vite | Utvecklingsserver och bygge |
| Redux Toolkit | Ansökningarna i en store som sparas i localStorage |
| RTK Query | Hämtar annonser från JobSearch-API:t, med cache |
| React Router | En egen adress för varje vy (hash-routing för GitHub Pages) |
| Motion | Animationer som respekterar inställningen "minska rörelse" |
| SCSS-moduler | Stilar per komponent |
| Vitest | Tester för reducer, validering och urval av data |

## Tillgänglighet

- Länken "Hoppa till innehållet" för tangentbordsanvändare
- Alla fält har etiketter och kopplade felmeddelanden
- Felsammanfattningen läses upp och får fokus när man försöker spara
- Sökresultatens status meddelas till skärmläsare (`aria-live`)
- Aktiv sida i menyn markeras med `aria-current`
- Bekräftelsedialogen använder `<dialog>` och fokuserar på Avbryt
- Animationer stängs av om användaren valt "minska rörelse"

## Kom igång

```bash
npm install
npm run dev     # startar appen på http://localhost:5173
npm test        # kör testerna
npm run build   # bygger för produktion
```

## Vad jag skulle bygga härnäst

- **Klockslag i historiken.** Två ändringar samma dag kan i dag se ut som dubbletter. Att visa tiden, eller slå ihop ändringar som görs nära varandra, skulle göra historiken tydligare.
- **"Öppna" till höger i Att göra-raderna**, som i wireframen, så att raderna blir lägre och fler får plats.
- Synka data mellan enheter, eftersom allt i dag sparas i webbläsaren.
- Påminnelser när ett steg närmar sig.

## Data

Annonserna kommer från Arbetsförmedlingens öppna API JobSearch (JobTech Development). Datan är öppen (CC0) och kräver ingen API-nyckel.
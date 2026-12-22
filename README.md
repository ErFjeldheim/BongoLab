# BongoLab

Personlig norsk læringsplattform og eksamensveikart for **Lenard Ivar Bongon Amundsen** mot eksamen **våren 2027** i:

- **Matematikk 2P-Y** (`MAT1151` / læreplan `MAT06-04` — skriftlig eksamen, Vår 2027-format)
- **Naturfag B / Vg3 Påbygging** (`NAT1018` / læreplan `NAT01-05` — muntlig-praktisk eksamen)

Produksjonsdomene: `https://bongolab.fjelldata.com`

## Funksjoner

- **Oversikt**: Nedtelling til eksamen våren 2027, fremgang per fag, studie-streak, XP og neste anbefalte steg i veikartet.
- **20-ukers Veikart (Desember 2026 – Juni 2027)**: 5 faser med konkrete ukesmål, avkrysning og direkte lenker til pensum og eksamensøkter.
- **Matematikk 2P-Y (6 moduler)**: Potenser & standardform, prosent & vekstfaktor, proporsjonalitet & lineære funksjoner, modellering/økonomi/algoritmer, statistikk & boksplott, og sannsynlighet — med 6 interaktive verktøy og oppgaver med hint og løsningsforslag.
- **Naturfag B (6 moduler + 6 lab-forsøk)**: Metode & Big Bang, stråling & trådløs teknologi, arv/DNA/CRISPR, økologi/klima/havforsuring, energi & virkningsgrad, og ernæring & påvisningsreaksjoner — inkludert interaktivt krysningsskjema, EM-spekter, virtuell påvisningslab og fullstendige lab-guider.
- **Eksamenslab**: Tidsstyrt 2P-Y prøveeksamen (Del 1 + Del 2) med karakterestimat (1–6), samt muntlig-praktisk Naturfag B-trener med 45/10-min timer, tilfeldig oppgavetrekning, notatblokk og simulerte sensorspørsmål (karakter 4 vs. 6).
- **Formler, Flashcards & Backup**: 28 repetisjonskort, utskriftsvennlig formelark og JSON-eksport/-import av fremgang.

## Lokal utvikling

```bash
npm install
npm run dev
```

## AI-evaluering med Groq (Gratis API-nøkkel)

BongoLab støtter norsk AI-sensor via **Groq** (`llama-3.3-70b-versatile` eller `llama-3.1-8b-instant`) for:
- Skriftlige utregninger og drøftingsoppgaver i **Matematikk 2P-Y**
- Muntlig-praktisk eksamenstrening i **Naturfag B** (inkl. tale-til-tekst på norsk)
- Forståelsessjekk nederst på hver pensummodul

Du kan koble til gratis Groq API-nøkkel (hentes på [console.groq.com/keys](https://console.groq.com/keys)) på to måter:
1. **På serveren (anbefalt i Dokploy):** Legg inn `GROQ_API_KEY=gsk_...` (og eventuelt `GROQ_MODEL=llama-3.3-70b-versatile`) under *Environment* i Dokploy og redeploy.
2. **Direkte i nettleseren:** Lim inn nøkkelen under **Formler & Kort → Eksamensdatoer, AI & Backup** (lagres kun lokalt i nettleseren).

## Produksjonsbygg (Docker / Dokploy)

Appen bruker Next.js `standalone`-bygg og kjører på port `3000` via inkludert `Dockerfile`.

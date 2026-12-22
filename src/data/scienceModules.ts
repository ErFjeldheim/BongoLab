import type { CurriculumModule } from "@/types/learning";

export const SCIENCE_MODULES: CurriculumModule[] = [
  {
    slug: "metode-og-big-bang",
    subject: "naturfag",
    order: 1,
    title: "Naturvitenskapelig metode, modeller og Big Bang",
    shortTitle: "Metode & Big Bang",
    subtitle: "Hypoteser, kontrollerte forsøk, vitenskapelige teorier og universets opprinnelse.",
    estimatedHours: 7,
    curriculumCode: "NAT01-05 · NAT1018",
    examWeight: "Høy",
    competenceGoals: [
      "Drøfte hvordan utvikling av naturvitenskapelige hypoteser, modeller og teorier bidrar til at vi kan forstå og forklare verden.",
      "Beskrive big bang-teorien om hvordan universet har oppstått og utviklet seg, og gjøre rede for observasjoner som støtter denne teorien.",
    ],
    sections: [
      {
        heading: "Hypotese, modell og vitenskapelig teori",
        body: [
          "På muntlig-praktisk eksamen elsker sensor å spørre om naturvitenskapelig metode. En hypotese er en kvalifisert, testbar antakelse før et forsøk — den må kunne motbevises (falsifiseres)!",
          "En vitenskapelig teori (som evolusjonsteorien eller Big Bang-teorien) er IKKE «bare en gjetning». Det er den sterkeste og best dokumenterte forklaringen vi har, bygget på et stort antall observasjoner, målinger og tester over tid.",
        ],
        keyPoints: [
          "Uavhengig variabel: Det du selv endrer i forsøket (f.eks. temperatur).",
          "Avhengig variabel: Det du måler resultatet på (f.eks. reaksjonsfart).",
          "Kontrollvariabler: Alt annet du holder helt likt for at forsøket skal være rettferdig (validt).",
          "Reliabilitet (pålitelighet): Gir forsøket samme svar hvis andre gjentar det? Validitet (gyldighet): Måler du faktisk det du skulle måle?",
        ],
      },
      {
        heading: "Big Bang-teorien og bevisene for den",
        body: [
          "For omtrent 13,8 milliarder år siden var all materie og energi i universet samlet i en ufattelig tett og varm tilstand. Siden da har selve rommet utvidet seg raskt og blitt kaldere — dette kalles Big Bang.",
          "Først ble de letteste grunnstoffene (hydrogen og helium) dannet. Tyngre grunnstoffer som karbon, oksygen og jern ble først skapt mye senere inne i stjerner gjennom kjernefusjon og spredt utover i supernovaeksplosjoner.",
        ],
        keyPoints: [
          "Bevis 1 — Rødforskyvning (Hubbles lov): Lys fra fjerne galakser er forskjøvet mot lengre (rødere) bølgelengder. Jo lenger unna galaksen er, desto raskere fjerner den seg — universet utvider seg!",
          "Bevis 2 — Kosmisk bakgrunnsstråling (CMB): En svak, jevn mikrobølgestråling fra alle retninger i rommet (ca. 2,7 K) — «ettergløden» fra da universet ble gjennomsiktig 380 000 år etter Big Bang.",
          "Bevis 3 — Fordelingen av lette grunnstoffer: Målinger viser ca. 75 % hydrogen og 25 % helium i universet, nøyaktig slik Big Bang-modellen forutsier.",
        ],
      },
    ],
    examples: [
      {
        title: "Hvorfor er det viktig å ha en kontrollgruppe i et forsøk?",
        problem: "Tenk deg at du vil teste om et nytt gjødselmiddel får tomatplanter til å vokse raskere. Hvordan setter du opp et godt vitenskapelig forsøk?",
        steps: [
          "Del plantene i to like grupper: forsøksgruppe (får gjødsel) og kontrollgruppe (får kun vanlig vann).",
          "Hold kontrollvariabler helt like: samme jord, like mye vann, lik temperatur og like mye sollys.",
          "Bruk flere planter i hver gruppe (gjentakelser) for å unngå at tilfeldigheter avgjør resultatet.",
          "Mål høyden på alle plantene over 4 uker og sammenlign gjennomsnittet i de to gruppene.",
        ],
        answer: "Kontrollgruppen gjør at vi kan vite sikkert at en eventuell vekstforskjell skyldes gjødselen — og ikke sollys, vann eller tilfeldigheter.",
      },
    ],
    labExperiment: {
      title: "Modellforsøk: Universets utvidelse (Ballongmodellen)",
      purpose: "Illustrere hvordan alle galakser fjerner seg fra hverandre uten at det finnes ett bestemt «sentrum» i universet, og hvordan fjernere galakser fjerner seg raskere (Hubbles lov).",
      hypothesis: "Når ballongen blåses opp, vil avstanden mellom alle prikkene øke, og prikker som er lengst fra hverandre vil få størst økning i avstand på samme tid.",
      equipment: ["En rund ballong", "Tusj", "Målebånd (fleksibelt)", "Klesklype"],
      procedure: [
        "Blås ballongen litt opp (ca. 10 cm diameter) og sett på klesklype.",
        "Tegn 5–6 prikker (galakser A, B, C, D...) fordelt på overflaten. Mål avstanden fra galakse A til alle de andre med målebåndet.",
        "Blås ballongen dobbelt så stor og mål alle avstandene fra A på nytt.",
        "Regn ut endring i avstand for hver galakse og sammenlign med startavstanden.",
      ],
      expectedResult: "Alle prikkene har flyttet seg lenger unna A, og prikken som var lengst unna i starten har økt avstanden mest.",
      theoryConnection: "Modellen viser at selve rommet (ballongoverflaten) utvider seg — galaksene flyr ikke gjennom rommet, men bæres fra hverandre av utvidelsen. Samtidig har modellen begrensninger: den er 2D-overflate i stedet for 3D-rom, og selve prikkene vokser også på en ballong (mens ekte galakser holdes sammen av gravitasjon).",
      errorSources: [
        "Ballongen utvider seg litt ujevnt nær tuten.",
        "Unøyaktig avlesning av målebånd på buet overflate.",
      ],
      sensorQuestions: [
        {
          question: "Hva er svakhetene ved å bruke en ballong som modell for universet?",
          modelAnswer: "På ballongen blir selve tusjprikkene også strukket større, mens ekte galakser holdes sammen av tyngdekraften og ikke utvider seg. I tillegg er ballongoverflaten todimensjonal, mens universet er tredimensjonalt.",
        },
      ],
    },
    questions: [
      {
        id: "s1-q1",
        part: "Muntlig-praktisk",
        difficulty: "Grunnleggende",
        prompt: "Hvilke to observasjoner regnes som de sterkeste bevisene for Big Bang-teorien?",
        type: "mcq",
        options: [
          "Tidevann og solformørkelser",
          "Rødforskyvning av lys fra fjerne galakser og kosmisk bakgrunnsstråling",
          "Nordlys og jordas magnetfelt",
          "Fossiler og kontinentaldrift",
        ],
        correctOptionIndex: 1,
        hint: "Tenk på utvidelsen av universet (Hubble) og «ettergløden» fra det tidlige universet.",
        solution: [
          "Rødforskyvningen viser at universet utvider seg, og den kosmiske bakgrunnsstrålingen (CMB) er restvarme fra det tidlige, tette universet.",
        ],
      },
      {
        id: "s1-q2",
        part: "Muntlig-praktisk",
        difficulty: "Middels",
        prompt: "Hvor ble grunnstoffer tyngre enn helium (som karbon, oksygen og jern) hovedsakelig dannet?",
        type: "mcq",
        options: [
          "I selve Big Bang-eksplosjonen de første sekundene",
          "Ved kjernefusjon inne i stjerner og i supernovaer",
          "Gjennom fotosyntese på jorda",
          "Ved radioaktiv spalting på månen",
        ],
        correctOptionIndex: 1,
        hint: "Big Bang laget nesten bare hydrogen og helium.",
        solution: [
          "Hydrogen og helium ble dannet rett etter Big Bang, mens karbon, oksygen og tyngre grunnstoffer er skapt i stjerners kjernefusjon og spredt ved supernovaeksplosjoner.",
        ],
      },
      {
        id: "s1-q3",
        part: "Muntlig-praktisk",
        difficulty: "Middels",
        prompt: "Hva betyr det at en vitenskapelig hypotese må være «falsifiserbar»?",
        type: "mcq",
        options: [
          "At den garantert er feil.",
          "At den kan testes gjennom observasjoner eller forsøk som i prinsippet kan motbevise den.",
          "At den er bevist én gang for alle og aldri kan endres.",
          "At den bare handler om matematiske formler.",
        ],
        correctOptionIndex: 1,
        hint: "Hvis ingen test kan motbevise en påstand, er den ikke vitenskapelig testbar.",
        solution: [
          "En hypotese er falsifiserbar når vi kan tenke ut et forsøk eller en observasjon som ville vist at hypotesen ikke stemmer.",
        ],
      },
    ],
  },
  {
    slug: "straling-og-tradlos-kommunikasjon",
    subject: "naturfag",
    order: 2,
    title: "Elektromagnetisk stråling, radioaktivitet og trådløs teknologi",
    shortTitle: "Stråling & bølger",
    subtitle: "EM-spekteret, ioniserende stråling, halveringstid, strålevern og mobilnett/Wi-Fi.",
    estimatedHours: 9,
    curriculumCode: "NAT01-05 · NAT1018",
    examWeight: "Høy",
    interactiveTool: "emspekter",
    competenceGoals: [
      "Utforske og beskrive elektromagnetisk og ioniserende stråling, og vurdere informasjon om stråling og helseeffekter av ulike strålingstyper.",
      "Gjøre rede for hvordan elektromagnetiske bølger brukes i trådløs kommunikasjon.",
    ],
    sections: [
      {
        heading: "Det elektromagnetiske spekteret",
        body: [
          "All elektromagnetisk stråling beveger seg med lysfarten c ≈ 3 · 10⁸ m/s i vakuum. Det eneste som skiller radiobølger, synlig lys og gammastråling er bølgelengden (λ) og frekvensen (f).",
          "Kort bølgelengde betyr HØY frekvens og HØY fotonenergi! Rekkefølgen fra lavest til høyest energi er: Radiobølger → Mikrobølger → Infrarød (IR) → Synlig lys → Ultrafiolett (UV) → Røntgen → Gammastråling.",
        ],
        keyFormula: "c = λ · f   (c = 3 · 10⁸ m/s)",
        keyPoints: [
          "Ikke-ioniserende stråling (radio, mikro, IR, synlig lys): Har IKKE nok energi per foton til å rive løs elektroner fra atomer og skade DNA direkte.",
          "Ioniserende stråling (kortbølget UV, røntgen, gamma + alfa/beta partikkelstråling): Har nok energi til å slå løs elektroner, skape ioner og skade cellers DNA (økt kreftrisiko).",
          "Trådløs kommunikasjon (4G/5G, Wi-Fi 2,4/5 GHz, Bluetooth): Bruker radio- og mikrobølger som bærebølger der digital informasjon (0 og 1) legges på ved modulasjon.",
        ],
      },
      {
        heading: "Radioaktivitet, halveringstid og strålevern",
        body: [
          "Ustabile atomkjerner sender ut ioniserende stråling for å bli mer stabile. De tre hovedtypene er alfastråling (α — heliumkjerne, stoppes av et papirark, men svært farlig hvis den pustes inn som radon!), betastråling (β — raskt elektron, stoppes av tynn aluminiumsplate) og gammastråling (γ — høyenergisk EM-stråling, krever tykk bly eller betong).",
          "Halveringstid (T½) er tiden det tar før halvparten av de radioaktive kjernene i en prøve har blitt omdannet.",
        ],
        keyFormula: "N(t) = N₀ · (0,5)^(t / T½)",
        keyPoints: [
          "Radon i norske boliger er en radioaktiv edelgass fra berggrunnen som avgir alfastråling i lungene — den største kilden til stråledose for nordmenn!",
          "Tre prinsipper for strålevern: Kort tid, stor avstand og god skjerming.",
        ],
      },
    ],
    examples: [
      {
        title: "Beregne gjenværende mengde med halveringstid",
        problem: "Jod-131 brukes i medisin og har en halveringstid på 8 døgn. En prøve har aktivitet 800 Bq. Hva er aktiviteten etter 24 døgn?",
        steps: [
          "Finn antall halveringstider: 24 døgn / 8 døgn = 3 halveringstider.",
          "Halver 3 ganger: 800 → 400 (etter 8 d) → 200 (etter 16 d) → 100 Bq (etter 24 d).",
          "Eller med formel: 800 · (0,5)³ = 800 · 0,125 = 100 Bq.",
        ],
        answer: "100 Bq",
      },
    ],
    labExperiment: {
      title: "Halveringstid-modellering med terninger / Geigerteller-skjerming",
      purpose: "Undersøke eksponentielt henfall ved å simulere radioaktiv nedbrytning (terninger) og/eller måle hvordan ulike materialer (papir, aluminium, bly) skjermer alfa-, beta- og gammastråling.",
      hypothesis: "Antall «ustabile» terninger vil avta eksponentielt med en fast halveringstid. Ved skjerming vil papir stoppe alfa, aluminium stoppe beta, mens gamma kun dempes delvis av bly.",
      equipment: ["100 terninger (eller brikker) og beger", "Evt. Geigerteller, strålekilder, papirark, aluminiumsplate og blyplate"],
      procedure: [
        "Kast alle 100 terningene. Alle som viser «6» regnes som henfalte (spaltede) og tas ut av gruppen.",
        "Tell antall gjenværende terninger (N) og noter i tabell etter runde 1.",
        "Gjenta kastene med de gjenværende terningene i 10–12 runder.",
        "Tegn graf med rundenummer på x-aksen og antall gjenværende terninger på y-aksen, og les av halveringstiden (ca. 3,8 kast).",
      ],
      expectedResult: "Grafen danner en tydelig eksponentiell nedgangskurve som synker raskt i starten og flater ut mot null.",
      theoryConnection: "Radioaktivt henfall er en tilfeldig prosess på enkeltatom-nivå — vi kan ikke vite når én bestemt kjerne spaltes, men for mange kjerner gir sannsynligheten en helt forutsigbar halveringstid!",
      errorSources: [
        "Når det er få terninger igjen på slutten, gir tilfeldigheter større utslag i kurven.",
        "I forsøk med Geigerteller må man alltid måle og trekke fra bakgrunnsstrålingen i rommet først!",
      ],
      sensorQuestions: [
        {
          question: "Hvorfor er alfastråling ufarlig utenfor kroppen, men veldig farlig hvis vi puster inn radongass?",
          modelAnswer: "Alfapartikler er store og tunge, så de stoppes av det døde hudlaget utenpå kroppen. Men hvis radon pustes ned i lungene, sitter alfakilden rett inntil levende lungeceller uten beskyttelse, der den ioniserer kraftig og kan gi DNA-skader og lungekreft.",
        },
      ],
    },
    questions: [
      {
        id: "s2-q1",
        part: "Muntlig-praktisk",
        difficulty: "Grunnleggende",
        prompt: "Hvilken av disse strålingstypene er IKKE-ioniserende?",
        type: "mcq",
        options: ["Gammastråling", "Røntgenstråling", "Mikrobølger (f.eks. Wi-Fi / 5G)", "Alfastråling"],
        correctOptionIndex: 2,
        hint: "Hvilken type har lang bølgelengde og lav fotonenergi?",
        solution: [
          "Mikrobølger og radiobølger har lang bølgelengde og for lav fotonenergi til å ionisere atomer eller bryte DNA-bindinger.",
        ],
      },
      {
        id: "s2-q2",
        part: "Muntlig-praktisk",
        difficulty: "Middels",
        prompt: "En radioaktiv kilde har aktivitet 1 600 Bq og halveringstid 5 år. Hva er aktiviteten etter 20 år?",
        type: "numeric",
        numericAnswer: 100,
        numericTolerance: 0.5,
        unit: "Bq",
        hint: "Hvor mange halveringstider er 20 år når T½ = 5 år?",
        solution: [
          "20 / 5 = 4 halveringstider.",
          "1 600 → 800 → 400 → 200 → 100 Bq.",
        ],
      },
      {
        id: "s2-q3",
        part: "Muntlig-praktisk",
        difficulty: "Middels",
        prompt: "Hvilket materiale er tilstrekkelig for å stoppe alfastråling utenfra?",
        type: "mcq",
        options: ["Kun 10 cm bly", "Et vanlig papirark eller det ytre hudlaget", "Kun tykk betongvegg", "Ingenting kan stoppe alfastråling"],
        correctOptionIndex: 1,
        hint: "Alfapartikler er tunge heliumkjerner med lav gjennomtrengningsevne.",
        solution: ["Alfastråling har svært kort rekkevidde og stoppes av et papirark eller hudlaget."],
      },
    ],
  },
  {
    slug: "arv-dna-og-bioteknologi",
    subject: "naturfag",
    order: 3,
    title: "Arv, DNA, evolusjon og bioteknologi",
    shortTitle: "Arv & bioteknologi",
    subtitle: "DNA, proteinsyntese, celledeling, krysningsskjema, naturlig utvalg, GMO og CRISPR.",
    estimatedHours: 10,
    curriculumCode: "NAT01-05 · NAT1018",
    examWeight: "Høy",
    interactiveTool: "krysningsskjema",
    competenceGoals: [
      "Forklare oppbygningen av DNA og hvordan genetisk informasjon overføres ved celledeling og proteinsyntese.",
      "Bruke krysningsskjema til å beregne sannsynlighet for nedarving av egenskaper og knytte arv til evolusjon.",
      "Drøfte muligheter og etiske utfordringer knyttet til moderne bioteknologi som gentesting, GMO og CRISPR.",
    ],
    sections: [
      {
        heading: "DNA, gener og proteinsyntese",
        body: [
          "DNA er oppskriftsboken i nesten alle cellene dine, bygget som en dobbeltheliks med fire nitrogenbaser: Adenin (A) binder seg alltid til Tymin (T), og Cytosin (C) binder seg alltid til Guanin (G). Et gen er en bit av DNA som inneholder oppskriften på ett bestemt protein.",
          "Proteinsyntesen skjer i to trinn: 1) Transkripsjon i cellekjernen, der DNA-oppskriften kopieres over til mRNA (her brukes U i stedet for T). 2) Translasjon på ribosomene i cytoplasma, der tre og tre baser (kodon) leses av og kobler sammen riktige aminosyrer til et ferdig protein!",
        ],
        keyFormula: "DNA: A ↔ T  og  C ↔ G   |   DNA → (Transkripsjon) → mRNA → (Translasjon) → Protein",
        keyPoints: [
          "Mitose (vanlig celledeling): 1 celle → 2 genetisk identiske datterceller (46 kromosomer hos mennesket). Brukes til vekst og reparasjon.",
          "Meiose (reduksjonsdeling): Lager kjønnsceller (egg og sæd) med halvt kromosomtall (23 kromosomer). Gir genetisk variasjon via overkryssing og tilfeldig fordeling!",
        ],
      },
      {
        heading: "Arvelære, krysningsskjema og evolusjon",
        body: [
          "For hvert gen arver du én utgave (allel) fra mor og én fra far. Et dominant allel (stor bokstav, f.eks. B) slår gjennom selv om du bare har én kopi. Et recessivt allel (liten bokstav, f.eks. b) kommer kun til uttrykk hvis du har to kopier (bb).",
          "Genotype er selve genkombinasjonen (BB, Bb, bb). Fenotype er egenskapen vi faktisk ser (f.eks. brune eller blå øyne). Homozygot = to like alleler (BB eller bb). Heterozygot = to ulike (Bb).",
        ],
        keyPoints: [
          "Evolusjon ved naturlig utvalg (Darwin): 1) Det finnes arvelig variasjon i en populasjon (pga. mutasjoner og kjønnet formering). 2) Det fødes flere avkom enn ressursene rekker til. 3) Individer med gunstige egenskaper overlever oftere og får flere avkom → genene deres blir vanligere over generasjoner.",
        ],
      },
      {
        heading: "Bioteknologi, GMO, CRISPR og etikk",
        body: [
          "Bioteknologi bruker levende celler eller gener til å lage produkter eller løse problemer. Med CRISPR-Cas9 («gensaksen») kan forskere klippe og redigere DNA svært presist — både i planter (mer tørketålende avlinger) og til medisinsk behandling av alvorlige arvelige sykdommer (f.eks. sigdcelleanemi).",
          "På eksamen må du kunne drøfte FOR og MOT! Positive sider: kurere arvelige sykdommer, mer mat med mindre sprøytemidler, målrettet medisin. Etiske utfordringer: «designerbabyer», urettferdig tilgang (kun rike?), spredning av gener i naturen, og personvern rundt gentesting (forsikringsselskaper/arbeidsgivere).",
        ],
      },
    ],
    examples: [
      {
        title: "Krysningsskjema med to heterozygote foreldre (Bb × Bb)",
        problem: "Begge foreldrene har brune øyne, men er bærere av genet for blå øyne (genotype Bb). Hva er sannsynligheten for at barnet deres får blå øyne?",
        steps: [
          "Skriv kjønnscellene fra mor (B og b) og far (B og b) i et 2×2 krysningsskjema.",
          "Kombinasjonene blir: BB, Bb, Bb og bb.",
          "Genotypeforhold: 1 BB : 2 Bb : 1 bb (25 % BB, 50 % Bb, 25 % bb).",
          "Fenotype: BB og Bb gir brune øyne (75 %), mens bare bb gir blå øyne (25 %).",
        ],
        answer: "25 % (1 av 4) sannsynlighet for blå øyne.",
      },
    ],
    labExperiment: {
      title: "DNA-isolering fra jordbær eller banan",
      purpose: "Trekke ut synlig DNA fra planteceller og forstå rollen til hvert trinn (mekanisk knusing, såpe, salt og iskald etanol).",
      hypothesis: "Ved å knuse cellevegger, løse opp cellemembraner med zalo og felle ut DNA i kald etanol, kan vi se hvite tråder av DNA med det blotte øye.",
      equipment: ["Jordbær (eller banan)", "Lynlåspose", "Zalo (oppvaskmiddel)", "Bordsalt (NaCl)", "Vann", "Kaffefilter og trakt", "Iskald etanol (rødsprit/96 %)"],
      procedure: [
        "Mos jordbæret grundig i lynlåsposen i ca. 2 minutter (bryter ned celleveggene mekanisk).",
        "Tilsett løsning av vann, litt Zalo (løser opp fettet i celle- og kjernemembranen) og salt (nøytraliserer negativt ladet DNA så trådene klumper seg sammen).",
        "Filtrer blandingen gjennom kaffefilter ned i et glass slik at planterester blir igjen.",
        "Hell forsiktig iskald etanol langs kanten av glasset slik at den legger seg som et lag på toppen.",
        "Etter 1–2 minutter stiger hvite, slimete tråder av DNA opp i etanollaget (DNA er ikke løselig i kald etanol).",
      ],
      expectedResult: "Hvite, trådlignende klumper av DNA felles ut i sjiktet mellom saften og den kalde etanolen.",
      theoryConnection: "Jordbær er oktoploide (har 8 sett kromosomer per celle!), noe som gir ekstra mye DNA. Hvert kjemikalie har en presis biokjemisk rolle — forklar Zalo (fosfolipidmembran), salt (Na⁺-ioner) og etanol (utfelling) til sensor!",
      errorSources: [
        "For varm etanol gjør at DNA løses bedre opp og felles dårligere ut.",
        "For kraftig røring etter at etanol er tilsatt kan rive i stykker DNA-trådene.",
      ],
      sensorQuestions: [
        {
          question: "Hvorfor bruker vi akkurat oppvaskmiddel (Zalo) og salt når vi isolerer DNA?",
          modelAnswer: "Cellemembranen og kjernemembranen består hovedsakelig av fettstoffer (fosfolipider). Oppvaskmiddelet løser opp fettet slik at DNA slippes fri. DNA-molekylet er negativt ladet, og Na⁺-ionene fra saltet nøytraliserer ladningen så DNA-trådene ikke frastøter hverandre, men klumper seg sammen.",
        },
      ],
    },
    questions: [
      {
        id: "s3-q1",
        part: "Muntlig-praktisk",
        difficulty: "Grunnleggende",
        prompt: "Hvis én DNA-tråd har basesekvensen A–T–G–C–C–A, hva er den komplementære DNA-tråden?",
        type: "mcq",
        options: ["U–A–C–G–G–U", "T–A–C–G–G–T", "A–T–G–C–C–A", "C–G–T–A–A–G"],
        correctOptionIndex: 1,
        hint: "I DNA binder A til T og C til G (U brukes bare i RNA!).",
        solution: ["A→T, T→A, G→C, C→G, C→G, A→T → T–A–C–G–G–T."],
      },
      {
        id: "s3-q2",
        part: "Muntlig-praktisk",
        difficulty: "Middels",
        prompt: "En recessiv arvelig sykdom krever genotypen aa. Hvis en frisk bærer (Aa) får barn med en som har sykdommen (aa), hva er sannsynligheten i prosent for at barnet får sykdommen?",
        type: "numeric",
        numericAnswer: 50,
        numericTolerance: 0.1,
        unit: "%",
        hint: "Sett opp krysningsskjema for Aa × aa: utfallene er Aa, Aa, aa, aa.",
        solution: [
          "Krysning Aa × aa gir: 2 stk Aa (friske bærere) og 2 stk aa (syke).",
          "2 av 4 = 50 % sannsynlighet.",
        ],
      },
      {
        id: "s3-q3",
        part: "Muntlig-praktisk",
        difficulty: "Eksamen",
        prompt: "Hva er hovedforskjellen mellom mitose og meiose?",
        type: "mcq",
        options: [
          "Mitose lager kjønnsceller med 23 kromosomer; meiose lager kroppsceller med 46.",
          "Mitose lager to genetisk like datterceller (46 kromosomer); meiose lager fire genetisk ulike kjønnsceller med halvt kromosomtall (23).",
          "Meiose skjer bare i planter, mens mitose skjer i dyr.",
          "Det er ingen forskjell — begge gir identiske kopier.",
        ],
        correctOptionIndex: 1,
        hint: "Husk «Meiose = mindre» (halverer kromosomtallet til kjønnsceller).",
        solution: [
          "Mitose brukes til vekst/reparasjon (identiske kopier, 46 kromosomer), mens meiose danner egg- og sædceller med 23 kromosomer og skaper genetisk variasjon.",
        ],
      },
    ],
  },
  {
    slug: "okologi-klima-og-baerekraft",
    subject: "naturfag",
    order: 4,
    title: "Økologi, klima og bærekraftig utvikling",
    shortTitle: "Økologi & klima",
    subtitle: "Økosystemer, næringsnett, karbonkretsløpet, drivhuseffekt, havforsuring og bærekraft.",
    estimatedHours: 9,
    curriculumCode: "NAT01-05 · NAT1018",
    examWeight: "Høy",
    interactiveTool: "karbonbudsjett",
    competenceGoals: [
      "Gjøre rede for økosystemer, biologisk mangfold og hvordan endringer i miljøet påvirker arter og populasjoner.",
      "Forklare drivhuseffekten, karbonkretsløpet, klimaendringer og konsekvenser som havforsuring.",
      "Drøfte bærekraftig utvikling, forvaltning av naturressurser og sirkulær økonomi.",
    ],
    sections: [
      {
        heading: "Økosystemer, næringsnett og biologisk mangfold",
        body: [
          "Et økosystem består av både biotiske faktorer (levende: planter, dyr, sopp, bakterier) og abiotiske faktorer (ikke-levende: lys, temperatur, vann, pH, næringssalter).",
          "Energi strømmer én vei gjennom næringskjeden (sol → produsenter → konsumenter → nedbrytere), og ca. 90 % av energien går tapt som varme i hvert ledd (10 %-regelen)! Derimot går stoffer som karbon og nitrogen i kretsløp.",
        ],
        keyPoints: [
          "Biologisk mangfold har tre nivåer: 1) Genetisk mangfold (innen en art), 2) Artsmangfold (antall ulike arter), 3) Økosystemmangfold (variasjon av naturtyper som skog, myr, korallrev).",
          "Hvorfor er mangfold viktig? Mer robuste økosystemer mot sykdom og klimaendringer, økosystemtjenester (pollinering, vannrensing, mat, medisin).",
          "Største trussel mot naturmangfold i dag er arealinngrep (nedbygging av natur), klimaendringer, forurensning og fremmede arter.",
        ],
      },
      {
        heading: "Drivhuseffekt, karbonkretsløp og havforsuring",
        body: [
          "Naturlig drivhuseffekt er livsnødvendig — uten den hadde jordas snittemperatur vært ca. -18 °C i stedet for +15 °C. Kortbølget solstråling passerer gjennom atmosfæren og varmer bakken. Bakken sender ut langbølget varmestråling (IR), som fanges opp av klimagasser (CO₂, metan CH₄, vanndamp, lystgass).",
          "Menneskeskapt (forsterket) drivhuseffekt skyldes at vi forbrenner fossilt karbon (olje, kull, gass) som har vært lagret i jordskorpa i millioner av år, og dermed flytter karbon fra det langsomme til det raske karbonkretsløpet.",
        ],
        keyFormula: "CO₂ + H₂O ⇌ H₂CO₃ (karbonsyre) ⇌ H⁺ + HCO₃⁻  →  lavere pH i havet!",
        keyPoints: [
          "Havforsuring: Omtrent 25–30 % av CO₂-utslippene løses i havet og danner karbonsyre. Flere H⁺-ioner gir lavere pH, noe som gjør det vanskeligere for koraller, skjell og plankton å bygge kalkskall (CaCO₃).",
          "Bærekraftig utvikling (Brundtlandkommisjonen): Dekke dagens behov uten å ødelegge mulighetene for kommende generasjoner — bygger på tre pilarer: Miljø, økonomi og sosiale forhold.",
        ],
      },
    ],
    examples: [
      {
        title: "Hvorfor er det sjelden mer enn 4–5 ledd i en næringskjede?",
        problem: "Forklar med utgangspunkt i energiflyten hvorfor det finnes mange planter, færre harer og svært få ørner i et økosystem.",
        steps: [
          "Planter (produsenter) fanger solenergi via fotosyntese.",
          "Når haren spiser planten, bruker haren det meste av energien på celleånding (bevegelse, kroppsvarme). Kun ca. 10 % lagres som ny biomasse.",
          "Når ørnen spiser haren, går igjen ca. 90 % tapt. Etter 4–5 ledd er det rett og slett for lite energi igjen til å bære enda et nivå med toppredatorer!",
        ],
        answer: "På grunn av ca. 90 % energitap som varme i hvert trofisk nivå (10 %-regelen).",
      },
    ],
    labExperiment: {
      title: "Havforsuring: Hvordan påvirker CO₂ pH i vann og kalkskall?",
      purpose: "Påvise at karbondioksid (CO₂) løst i vann danner syre (senker pH) og dermed kan løse opp kalk (CaCO₃) i skjell og koraller.",
      hypothesis: "Når vi blåser CO₂-rik utåndingsluft ned i vann med pH-indikator, vil pH synke (vannet blir surere).",
      equipment: ["Begerglass med rent vann", "BTB (bromtymolblått) eller rødkålsaft som pH-indikator", "Sugerør", "Evt. kalkstein / knust blåskjell og svak syre (eddik) for del 2"],
      procedure: [
        "Fyll to begerglass med lik mengde vann og tilsett noen dråper BTB-indikator (blågrønn ved nøytral pH ca. 7). Det ene glasset er kontrollglass!",
        "Blås rolig bobler med sugerør ned i forsøksglasset i 1–2 minutter (utåndingsluft inneholder ca. 4 % CO₂).",
        "Observer fargeendringen (BTB skifter fra blå/grønn til gul når pH faller under 6).",
        "Sammenlign med kontrollglasset og forklar reaksjonslikningen CO₂ + H₂O ⇌ H₂CO₃.",
      ],
      expectedResult: "Forsøksglasset skifter farge mot gult (lavere pH), mens kontrollglasset forblir grønt/blått.",
      theoryConnection: "Forsøket viser den samme kjemiske mekanismen som skjer globalt i verdenshavene. Økt H⁺-konsentrasjon binder opp karbonationer (CO₃²⁻) som marine organismer trenger for å lage kalkskall.",
      errorSources: [
        "Vann fra springen kan inneholde buffere (kalk) som gjør at det tar lenger tid før fargen skifter.",
        "Husk å ikke suge opp indikatorvæske! Bruk vernebriller.",
      ],
      sensorQuestions: [
        {
          question: "Hvorfor er det viktig at du hadde et kontrollglass uten blåsing i forsøket?",
          modelAnswer: "Kontrollglasset viser utgangsfargen ved nøytral pH og beviser at fargeendringen skyldes CO₂-en vi blåste inn — ikke at indikatoren endrer farge av seg selv i romluft.",
        },
      ],
    },
    questions: [
      {
        id: "s4-q1",
        part: "Muntlig-praktisk",
        difficulty: "Grunnleggende",
        prompt: "Hvorfor blir havet surere (lavere pH) når CO₂-nivået i atmosfæren øker?",
        type: "mcq",
        options: [
          "Fordi CO₂ øker saltinnholdet i havet.",
          "Fordi CO₂ løses i vann og danner karbonsyre (H₂CO₃), som frigjør H⁺-ioner.",
          "Fordi fiskene puster ut mer oksygen.",
          "Fordi smeltende isbreer er laget av sterk syre.",
        ],
        correctOptionIndex: 1,
        hint: "Se på reaksjonen mellom CO₂ og H₂O.",
        solution: [
          "CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Økt konsentrasjon av H⁺-ioner gir lavere pH (surere hav).",
        ],
      },
      {
        id: "s4-q2",
        part: "Muntlig-praktisk",
        difficulty: "Middels",
        prompt: "Hva er forskjellen på energiflyt og stoffkretsløp i et økosystem?",
        type: "mcq",
        options: [
          "Begge går i lukket kretsløp uten tap.",
          "Energi strømmer én vei og tapes gradvis som varme, mens stoffer som karbon og nitrogen går i kretsløp og gjenbrukes.",
          "Stoffer forsvinner ut i verdensrommet, mens energi gjenbrukes 100 %.",
          "Det er bare planter som bruker energi.",
        ],
        correctOptionIndex: 1,
        hint: "Jorda får stadig ny energi fra sola, men ingen nye atomer — atomene må gjenbrukes!",
        solution: [
          "Energi strømmer fra sola gjennom økosystemet og går til slutt ut som varme, mens grunnstoffer som karbon og nitrogen resirkuleres av nedbrytere.",
        ],
      },
    ],
  },
  {
    slug: "energi-og-fremtidens-energikilder",
    subject: "naturfag",
    order: 5,
    title: "Energi, virkningsgrad og fremtidens energikilder",
    shortTitle: "Energi & kraft",
    subtitle: "Energiformer, energibevaring, energikvalitet, fornybare energikilder og energibærere.",
    estimatedHours: 8,
    curriculumCode: "NAT01-05 · NAT1018",
    examWeight: "Middels",
    interactiveTool: "energikalkulator",
    competenceGoals: [
      "Gjøre rede for energiomforminger, energibevaring og virkningsgrad i praktiske systemer.",
      "Vurdere fordeler, ulemper og bærekraft ved ulike fornybare og ikke-fornybare energikilder og energibærere.",
    ],
    sections: [
      {
        heading: "Energiloven, energikvalitet og virkningsgrad",
        body: [
          "Energiloven (termodynamikkens 1. lov) sier at energi aldri kan oppstå eller forsvinne — den kan bare omdannes fra én form til en annen (f.eks. fra stillingsenergi i vannmagasin → bevegelsesenergi i turbin → elektrisk energi).",
          "Likevel snakker vi om «energitap» fordi noe energi alltid blir til uønsket varme (lav energikvalitet) på grunn av friksjon og motstand. Virkningsgraden (η) forteller hvor stor andel av tilført energi som blir til nyttig energi!",
        ],
        keyFormula: "Virkningsgrad η = (E_nyttig / E_tilført) · 100 %   |   E = P · t",
        keyPoints: [
          "Elbilmotor: ca. 85–90 % virkningsgrad. Bensinmotor: bare ca. 25–35 % (resten blir varme!).",
          "Vannkraftverk: opptil 90 % virkningsgrad. Solcellepanel: ca. 20–24 %.",
          "Forskjellen på energikilde og energibærer: Sol, vind, vann og uran er energikilder. Elektrisitet, batterier og hydrogen er energibærere (må produseres fra en kilde for å frakte/lagre energi!).",
        ],
      },
      {
        heading: "Sammenligning av energikilder (perfekt til eksamensdrøfting)",
        body: [
          "Norge har en unik kraftforsyning der rundt 90 % av strømmen kommer fra vannkraft og resten hovedsakelig fra vindkraft. På eksamen må du kunne veie klima, naturinngrep, forsyningssikkerhet og kostnader opp mot hverandre!",
        ],
        keyPoints: [
          "Vannkraft: Fornybar, regulerbar (vannmagasiner = «grønt batteri»), lite klimagasser. Ulempe: Inngrep i vassdrag og fiskevandring.",
          "Vindkraft: Fornybar, lav pris per kWh. Ulempe: Ikke regulerbar (avhengig av vind), store arealinngrep, støy og påvirkning på fugl/reindrift.",
          "Solenergi: Enormt globalt potensial, kan monteres på eksisterende tak (lite naturinngrep). Ulempe: Lite sol på norsk vinter når strømbehovet er størst.",
          "Kjernekraft: Svært lavt CO₂-utslipp, stabil grunnlast døgnet rundt, lite arealbehov. Ulempe: Dyrt og tidkrevende å bygge, radioaktivt avfall må lagres sikkert i tusenvis av år.",
        ],
      },
    ],
    examples: [
      {
        title: "Regne ut virkningsgrad og strømforbruk",
        problem: "En vannkoker har effekt 2 000 W (2 kW) og står på i 3 minutter (0,05 timer). Den bruker 360 kJ elektrisk energi, men bare 306 kJ går til å varme opp vannet. Hva er virkningsgraden?",
        steps: [
          "Identifiser nyttig energi (306 kJ) og tilført energi (360 kJ).",
          "Regn ut η = (306 / 360) · 100 % = 0,85 · 100 % = 85 %.",
          "De siste 15 % (54 kJ) gikk tapt som varme til selve kannen og lufta rundt.",
        ],
        answer: "Virkningsgraden er 85 %.",
      },
    ],
    labExperiment: {
      title: "Måling av virkningsgrad til en vannkoker eller solcelle",
      purpose: "Finne hvor stor andel av den elektriske energien i en vannkoker som faktisk går til å varme opp vannet.",
      hypothesis: "Virkningsgraden vil være høy (ca. 80–90 %), men under 100 % fordi noe varme går tapt til selve kokeren og omgivelsene.",
      equipment: ["Vannkoker med oppgitt effekt (W)", "Målebeger (500 mL vann)", "Termometer", "Stoppeklokke"],
      procedure: [
        "Mål opp nøyaktig 0,5 kg (500 mL) kaldt vann og mål starttemperaturen T₁.",
        "Slå på vannkokeren og start stoppeklokka samtidig. Stopp når vannet når ca. 80 °C (før det koker bort damp!) og les av tid t og sluttemperatur T₂.",
        "Regn ut tilført elektrisk energi: E_tilført = P · t (i joule).",
        "Regn ut nyttig varmeenergi til vannet: E_nyttig = c · m · ΔT, der c = 4180 J/(kg·°C).",
        "Beregn virkningsgrad η = (E_nyttig / E_tilført) · 100 %.",
      ],
      expectedResult: "Virkningsgraden havner typisk mellom 80 % og 92 %.",
      theoryConnection: "Viser energiloven og 2. hovedsetning i praksis: ingen maskin har 100 % virkningsgrad fordi varme alltid lekker til omgivelsene.",
      errorSources: [
        "Vannkokeren fortsetter å avgi ettervarme etter at den slås av.",
        "Fordamping stjeler mye energi hvis vannet får koke.",
      ],
      sensorQuestions: [
        {
          question: "Hvorfor er ikke hydrogen en energikilde, men en energibærer?",
          modelAnswer: "Det finnes ikke fri hydrogengass (H₂) i store mengder i naturen vi bare kan hente ut. Vi må bruke energi (f.eks. strøm til elektrolyse av vann) for å lage H₂. Hydrogenet frakter og lagrer energien til den brukes i en brenselcelle.",
        },
      ],
    },
    questions: [
      {
        id: "s5-q1",
        part: "Muntlig-praktisk",
        difficulty: "Grunnleggende",
        prompt: "En elmotor får tilført 500 J elektrisk energi og utfører 425 J nyttig mekanisk arbeid. Hva er virkningsgraden i prosent?",
        type: "numeric",
        numericAnswer: 85,
        numericTolerance: 0.2,
        unit: "%",
        hint: "Del nyttig energi på tilført energi og gang med 100.",
        solution: ["η = (425 / 500) · 100 % = 85 %."],
      },
      {
        id: "s5-q2",
        part: "Muntlig-praktisk",
        difficulty: "Middels",
        prompt: "Hvilken påstand om hydrogen er RIKTIG?",
        type: "mcq",
        options: [
          "Hydrogen er en primær fornybar energikilde som pumpes rett opp fra bakken.",
          "Hydrogen er en energibærer som krever energi for å produseres (f.eks. ved elektrolyse av vann).",
          "Forbrenning av hydrogen i brenselcelle slipper ut store mengder CO₂.",
          "Hydrogen har 100 % virkningsgrad fra strøm til kjøring.",
        ],
        correctOptionIndex: 1,
        hint: "Skiller du mellom energikilde og energibærer?",
        solution: [
          "Hydrogen er en energibærer. Når det brukes i en brenselcelle er eneste utslipp vanndamp (H₂O), men hvor klimavennlig det er avhenger av om strømmen til produksjonen var fornybar («grønt hydrogen»).",
        ],
      },
    ],
  },
  {
    slug: "ernaering-kropp-og-helse",
    subject: "naturfag",
    order: 6,
    title: "Ernæring, celleånding, kropp og helse",
    shortTitle: "Ernæring & helse",
    subtitle: "Karbohydrater, proteiner, fett, fordøyelse, celleånding, blodsukker og påvisningsreaksjoner.",
    estimatedHours: 8,
    curriculumCode: "NAT01-05 · NAT1018",
    examWeight: "Høy",
    interactiveTool: "naeringslab",
    competenceGoals: [
      "Gjøre rede for oppbygning og funksjon til karbohydrater, proteiner og fett, samt vitaminer og mineraler.",
      "Forklare fordøyelse, celleånding, blodsukkerregulering og hvordan kosthold og livsstil påvirker helsen.",
      "Utføre og forklare påvisningsreaksjoner for ulike næringsstoffer.",
    ],
    sections: [
      {
        heading: "De tre energigivende næringsstoffene",
        body: [
          "Kroppen trenger både makronæringsstoffer (karbohydrater, fett, proteiner — gir energi) og mikronæringsstoffer (vitaminer og mineraler — gir ikke energi, men er livsviktige for enzymreaksjoner, immunforsvar og skjelett).",
          "Karbohydrater deles i monosakkarider (glukose, fruktose — rask energi), disakkarider (sukrose, laktose) og polysakkarider (stivelse og kostfiber — langsom energi, bra for fordøyelse og stabilt blodsukker).",
        ],
        keyFormula: "Celleånding:  C₆H₁₂O₆ + 6 O₂  →  6 CO₂ + 6 H₂O + Energi (ATP)",
        keyPoints: [
          "Karbohydrater (17 kJ/g): Kroppens og hjernens foretrukne energikilde.",
          "Proteiner (17 kJ/g): Bygget av 20 ulike aminosyrer (8–9 essensielle som må komme fra maten). Byggesteiner i muskler, enzymer, hormoner og antistoffer.",
          "Fett (37 kJ/g — over dobbelt så energirikt!): Triglyserider (glyserol + 3 fettsyrer). Umettet fett (fisk, olivenolje, nøtter) er gunstigere for hjerte- og karsystemet enn mettet fett (smør, fett kjøtt).",
          "Blodsukkerregulering: Etter et måltid skiller bukspyttkjertelen ut insulin (senker blodsukkeret ved å slippe glukose inn i cellene). Ved lavt blodsukker skilles glukagon ut (frigjør lagret glykogen fra leveren).",
        ],
      },
      {
        heading: "Påvisningsreaksjoner — klassiker på muntlig-praktisk eksamen!",
        body: [
          "På muntlig-praktisk eksamen i NAT1018 er påvisning av næringsstoffer i ukjente matprøver ett av de aller vanligste lab-forsøkene. Lær disse fire testene utenat!",
        ],
        keyPoints: [
          "Stivelse → Jodløsning (brunoransje): Blir MØRK BLÅSVART ved positiv test!",
          "Reduserende sukker (glukose) → Benedicts eller Fehlings løsning (blå) + oppvarming i vannbad: Blir MURSTEINRØD / ORANSJE ved positiv test!",
          "Proteiner → Biurets reagens (blå): Blir FIOLETT / LILLA ved positiv test!",
          "Fett → Fettflekktest på gråpapir: Gir en GJENNOMSKINNELIG flekk som IKKE forsvinner når papiret tørker!",
        ],
      },
    ],
    examples: [
      {
        title: "Forskjellen på diabetes type 1 og diabetes type 2",
        problem: "Forklar kort forskjellen på årsak og behandling ved diabetes type 1 og type 2.",
        steps: [
          "Diabetes type 1 er en autoimmun sykdom der kroppens immunforsvar ødelegger de insulinproduserende cellene i bukspyttkjertelen. Pasienten må tilføre insulin hele livet.",
          "Diabetes type 2 skyldes en kombinasjon av arv og livsstil (overvekt, lite aktivitet), der cellene blir mindre følsomme for insulin (insulinresistens) og produksjonen ikke strekker til. Ofte kan kosthold, fysisk aktivitet og evt. medisiner hjelpe mye.",
        ],
        answer: "Type 1 = manglende insulinproduksjon (autoimmun). Type 2 = nedsatt insulinfølsomhet (sterkt påvirket av livsstil og arv).",
      },
    ],
    labExperiment: {
      title: "Påvisning av stivelse, glukose, protein og fett i matvarer",
      purpose: "Identifisere hvilke makronæringsstoffer som finnes i kjente og ukjente matprøver ved hjelp av kjemiske påvisningsreaksjoner.",
      hypothesis: "Potet vil slå positivt ut på stivelse (jod), druesukker på Benedicts test, eggehvite på Biuret (protein) og matolje på fettflekktesten.",
      equipment: ["Reagensrør og stativ", "Jodløsning (I₂/KI)", "Benedicts løsning + varmt vannbad", "Biurets løsning (eller NaOH + CuSO₄)", "Gråpapir", "Matprøver: potet, druesukkerløsning, eggehvite, olje og vann (kontroll)"],
      procedure: [
        "Stivelsestest: Tilsett 2–3 dråper jodløsning på matprøven. Se etter blåsvart farge.",
        "Sukkertest: Bland matprøve med Benedicts løsning i reagensrør og varm i kokende vannbad i 3–5 min. Se etter grønn/oransje/mursteinrød farge.",
        "Proteintest: Tilsett Biurets reagens i matprøven (uten oppvarming). Se etter lilla/fiolett farge.",
        "Fetttest: Drypp litt av prøven på gråpapir, la tørke i 5 min og hold opp mot lyset. En gjennomsiktig flekk betyr fett.",
        "Kjør alltid vann som negativ kontroll i alle testene!",
      ],
      expectedResult: "Jod → blåsvart i potet; Benedict → mursteinrød i druesukker; Biuret → lilla i eggehvite; fettflekk i olje. Vann gir negativt utslag i alle.",
      theoryConnection: "Viser de ulike kjemiske strukturene: Jodmolekyler fanges inne i spiralstrukturen til stivelse (amylose). Biuret reagerer med peptidbindingene i proteiner. Benedicts Cu²⁺-ioner reduseres av glukose til rødt Cu₂O.",
      errorSources: [
        "Vanlig bordsukker (sukrose) er et ikke-reduserende disakkarid og gir IKKE utslag på Benedicts test uten å spaltes med syre først!",
        "Kryssforurensning hvis man bruker samme pipette til flere matprøver.",
      ],
      sensorQuestions: [
        {
          question: "Hvorfor slår ikke vanlig hvitt strøsukker (sukrose) ut på Benedicts test, selv om det smaker søtt?",
          modelAnswer: "Benedicts løsning påviser bare reduserende sukkerarter (som monosakkaridet glukose). Sukrose er et disakkarid der de reaktive gruppene er bundet opp i bindingen mellom glukose og fruktose.",
        },
      ],
    },
    questions: [
      {
        id: "s6-q1",
        part: "Muntlig-praktisk",
        difficulty: "Grunnleggende",
        prompt: "Hvilken farge får jodløsning når den reagerer med stivelse?",
        type: "mcq",
        options: ["Mursteinrød", "Blåsvart", "Klar gul", "Lilla/fiolett"],
        correctOptionIndex: 1,
        hint: "Jod + stivelse (f.eks. potet eller brød) gir en veldig mørk farge.",
        solution: ["Jodløsning skifter fra brunoransje til mørk blåsvart når stivelse er til stede."],
      },
      {
        id: "s6-q2",
        part: "Muntlig-praktisk",
        difficulty: "Middels",
        prompt: "Hvilket næringsstoff gir mest energi per gram?",
        type: "mcq",
        options: ["Karbohydrater (ca. 17 kJ/g)", "Proteiner (ca. 17 kJ/g)", "Fett (ca. 37 kJ/g)", "Vitaminer (ca. 50 kJ/g)"],
        correctOptionIndex: 2,
        hint: "Fett er kroppens mest konsentrerte energilager.",
        solution: ["Fett gir ca. 37 kJ (9 kcal) per gram — over dobbelt så mye som karbohydrater og proteiner (ca. 17 kJ/g). Vitaminer gir 0 kJ."],
      },
      {
        id: "s6-q3",
        part: "Muntlig-praktisk",
        difficulty: "Middels",
        prompt: "Hvilket hormon skiller bukspyttkjertelen ut for å SENKE blodsukkeret etter et måltid?",
        type: "mcq",
        options: ["Adrenalin", "Insulin", "Glukagon", "Testosteron"],
        correctOptionIndex: 1,
        hint: "Tenk på hormonet som mangler ved diabetes type 1.",
        solution: ["Insulin gjør at celler i muskler og lever tar opp glukose fra blodet, slik at blodsukkeret synker til normalt nivå."],
      },
    ],
  },
];

export function getScienceModuleBySlug(slug: string): CurriculumModule | undefined {
  return SCIENCE_MODULES.find((m) => m.slug === slug);
}

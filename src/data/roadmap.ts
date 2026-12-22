import type { RoadmapPhase } from "@/types/learning";

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: "fase-1",
    phaseNumber: 1,
    title: "Fase 1: Grunnmur & Viktige basisteknikker",
    period: "Desember 2026 – Januar 2027 (Uke 1–4)",
    goal: "Bygge trygghet i grunnleggende 2P-Y-regning uten hjelpemidler og mestre naturvitenskapelig metode + Big Bang.",
    milestone: "Milepæl: Sjekk oppmeldingsfrist 1. februar (Privatistweb) og bestå første Del 1-test!",
    accent: "blue",
    weeks: [
      {
        weekNumber: 1,
        dateRange: "28. des – 3. jan",
        title: "Oppstart: Potenser, røtter & standardform",
        focus: "Bli helt trygg på potensregler og store/små tall uten kalkulator.",
        tasks: [
          { id: "rm-w1-1", title: "Les modul: Tall, potenser, røtter og standardform", subject: "matematikk", href: "/matematikk/potenser-og-standardform", estimatedMinutes: 60 },
          { id: "rm-w1-2", title: "Løs alle 5 øvingsoppgavene i Potenser & standardform", subject: "matematikk", href: "/matematikk/potenser-og-standardform", estimatedMinutes: 45 },
          { id: "rm-w1-3", title: "Gå gjennom første 8 flashcards for å starte repetisjonen", subject: "felles", href: "/verktoy", estimatedMinutes: 25 },
        ],
      },
      {
        weekNumber: 2,
        dateRange: "4. jan – 10. jan",
        title: "Naturvitenskapelig metode & Big Bang",
        focus: "Forstå hypotese, kontrollvariabler, falsifisering og bevisene for Big Bang.",
        tasks: [
          { id: "rm-w2-1", title: "Les modul: Naturvitenskapelig metode, modeller og Big Bang", subject: "naturfag", href: "/naturfag/metode-og-big-bang", estimatedMinutes: 60 },
          { id: "rm-w2-2", title: "Gå gjennom lab-guiden «Ballongmodellen» og øv på å forklare svakheter ved modellen", subject: "naturfag", href: "/naturfag/metode-og-big-bang", estimatedMinutes: 40 },
          { id: "rm-w2-3", title: "Løs kontrollspørsmålene i Metode & Big Bang", subject: "naturfag", href: "/naturfag/metode-og-big-bang", estimatedMinutes: 30 },
        ],
      },
      {
        weekNumber: 3,
        dateRange: "11. jan – 17. jan",
        title: "Prosent, prosentpoeng & vekstfaktor",
        focus: "Mestre vekstfaktor, MVA-baklengsregning og prosentpoeng — gjenganger på eksamen!",
        tasks: [
          { id: "rm-w3-1", title: "Les modul: Prosent, prosentpoeng og vekstfaktor", subject: "matematikk", href: "/matematikk/prosent-og-vekstfaktor", estimatedMinutes: 75 },
          { id: "rm-w3-2", title: "Eksperimenter i Vekstfaktor- & rentesrente-laben", subject: "matematikk", href: "/matematikk/prosent-og-vekstfaktor", estimatedMinutes: 30 },
          { id: "rm-w3-3", title: "Løs alle 5 øvingsoppgavene (inkl. BSU og MVA)", subject: "matematikk", href: "/matematikk/prosent-og-vekstfaktor", estimatedMinutes: 50 },
        ],
      },
      {
        weekNumber: 4,
        dateRange: "18. jan – 31. jan",
        title: "Oppsummering Fase 1 & eksamenspåmelding",
        focus: "Sikre at grunnmuren sitter og at alt praktisk før våren er på plass.",
        tasks: [
          { id: "rm-w4-1", title: "Sjekk oppmelding til vårens eksamen (frist 1. februar på Privatistweb hvis privatist!)", subject: "felles", estimatedMinutes: 20 },
          { id: "rm-w4-2", title: "Ta en Del 1 hurtigtest i Eksamenslab (uten kalkulator)", subject: "matematikk", href: "/eksamen", estimatedMinutes: 35 },
          { id: "rm-w4-3", title: "Gå gjennom 15 flashcards og marker det som fortsatt er usikkert", subject: "felles", href: "/verktoy", estimatedMinutes: 30 },
        ],
      },
    ],
  },
  {
    id: "fase-2",
    phaseNumber: 2,
    title: "Fase 2: Funksjoner, Økologi & Ernæring",
    period: "Februar 2027 (Uke 5–8)",
    goal: "Mestre proporsjonalitet og lineære grafer i 2P-Y, samt klima/økologi og næringsstoff-påvisning i Naturfag B.",
    milestone: "Milepæl: Kunne tegne/tolke rette linjer og forklare påvisningsreaksjoner på rams.",
    accent: "emerald",
    weeks: [
      {
        weekNumber: 5,
        dateRange: "1. feb – 7. feb",
        title: "Proporsjonalitet & lineære funksjoner",
        focus: "Oversette mellom tabell, graf og formel f(x) = ax + b.",
        tasks: [
          { id: "rm-w5-1", title: "Les modul: Proporsjonalitet og lineære funksjoner", subject: "matematikk", href: "/matematikk/proporsjonalitet-og-lineaere-funksjoner", estimatedMinutes: 70 },
          { id: "rm-w5-2", title: "Test skjæringspunkter i Lineær graftegner", subject: "matematikk", href: "/matematikk/proporsjonalitet-og-lineaere-funksjoner", estimatedMinutes: 30 },
          { id: "rm-w5-3", title: "Løs oppgavene om elektrikerpris, vanntank og stigningstall", subject: "matematikk", href: "/matematikk/proporsjonalitet-og-lineaere-funksjoner", estimatedMinutes: 45 },
        ],
      },
      {
        weekNumber: 6,
        dateRange: "8. feb – 14. feb",
        title: "Økologi, klima & havforsuring",
        focus: "Koble karbonkretsløpet, drivhuseffekten og havforsuring til bærekraftig utvikling.",
        tasks: [
          { id: "rm-w6-1", title: "Les modul: Økologi, klima og bærekraftig utvikling", subject: "naturfag", href: "/naturfag/okologi-klima-og-baerekraft", estimatedMinutes: 70 },
          { id: "rm-w6-2", title: "Utforsk Klima- & havforsuring-simulatoren og lær CO₂ + H₂O-likningen", subject: "naturfag", href: "/naturfag/okologi-klima-og-baerekraft", estimatedMinutes: 30 },
          { id: "rm-w6-3", title: "Les lab-guiden «Havforsuring med BTB-indikator» og øv på sensorspørsmålet", subject: "naturfag", href: "/naturfag/okologi-klima-og-baerekraft", estimatedMinutes: 35 },
        ],
      },
      {
        weekNumber: 7,
        dateRange: "15. feb – 21. feb",
        title: "Ernæring, celleånding & påvisningslab",
        focus: "Lære de fire klassiske lab-testene (jod, Benedict, Biuret, fettflekk) og blodsukker.",
        tasks: [
          { id: "rm-w7-1", title: "Les modul: Ernæring, celleånding, kropp og helse", subject: "naturfag", href: "/naturfag/ernaering-kropp-og-helse", estimatedMinutes: 65 },
          { id: "rm-w7-2", title: "Test alle 4 matvarer i den virtuelle Påvisningslaben", subject: "naturfag", href: "/naturfag/ernaering-kropp-og-helse", estimatedMinutes: 25 },
          { id: "rm-w7-3", title: "Løs kontrollspørsmål og repeter diabetes type 1 vs. type 2", subject: "naturfag", href: "/naturfag/ernaering-kropp-og-helse", estimatedMinutes: 35 },
        ],
      },
      {
        weekNumber: 8,
        dateRange: "22. feb – 28. feb",
        title: "Repetisjon & første muntlig-trening",
        focus: "Prøve første trekkoppgave i Naturfag B og repetere funksjoner/prosent i matte.",
        tasks: [
          { id: "rm-w8-1", title: "Trekk oppgave om Økologi eller Ernæring i Naturfag muntlig-trener", subject: "naturfag", href: "/eksamen", estimatedMinutes: 50 },
          { id: "rm-w8-2", title: "Skriv egne stikkord på 2P-Y formelarket ditt for Fase 1–2", subject: "matematikk", href: "/verktoy", estimatedMinutes: 35 },
        ],
      },
    ],
  },
  {
    id: "fase-3",
    phaseNumber: 3,
    title: "Fase 3: Statistikk, Sannsynlighet, Arv & Bioteknologi",
    period: "Mars 2027 (Uke 9–12)",
    goal: "Mestre datasett, boksplott og valgtre i 2P-Y, og bli rå på DNA, krysningsskjema og bioetikk i Naturfag B.",
    milestone: "Milepæl: Gjennomført 75 % av pensum i begge fag!",
    accent: "amber",
    weeks: [
      {
        weekNumber: 9,
        dateRange: "1. mar – 7. mar",
        title: "Statistikk, sentralmål & spredningsmål",
        focus: "Vite når median + kvartilbredde slår gjennomsnitt + variasjonsbredde.",
        tasks: [
          { id: "rm-w9-1", title: "Les modul: Statistikk, sentralmål og spredningsmål", subject: "matematikk", href: "/matematikk/statistikk-og-datasett", estimatedMinutes: 70 },
          { id: "rm-w9-2", title: "Test egne datasett i Statistikk- & boksplott-kalkulatoren", subject: "matematikk", href: "/matematikk/statistikk-og-datasett", estimatedMinutes: 30 },
          { id: "rm-w9-3", title: "Løs alle statistikkoppgavene (inkl. gjennomsnitt baklengs)", subject: "matematikk", href: "/matematikk/statistikk-og-datasett", estimatedMinutes: 45 },
        ],
      },
      {
        weekNumber: 10,
        dateRange: "8. mar – 14. mar",
        title: "Arv, DNA, evolusjon & CRISPR",
        focus: "Mestre proteinsyntese, mitose/meiose, krysningsskjema og bioetisk drøfting.",
        tasks: [
          { id: "rm-w10-1", title: "Les modul: Arv, DNA, evolusjon og bioteknologi", subject: "naturfag", href: "/naturfag/arv-dna-og-bioteknologi", estimatedMinutes: 80 },
          { id: "rm-w10-2", title: "Øv på alle kombinasjoner i det interaktive Krysningsskjemaet", subject: "naturfag", href: "/naturfag/arv-dna-og-bioteknologi", estimatedMinutes: 30 },
          { id: "rm-w10-3", title: "Lær lab-forsøket «DNA-isolering fra jordbær» (Zalo, salt og kald etanol!)", subject: "naturfag", href: "/naturfag/arv-dna-og-bioteknologi", estimatedMinutes: 35 },
        ],
      },
      {
        weekNumber: 11,
        dateRange: "15. mar – 21. mar",
        title: "Sannsynlighet, valgtre & simulering",
        focus: "Beherske «minst én»-trikset og trekning uten tilbakelegging.",
        tasks: [
          { id: "rm-w11-1", title: "Les modul: Sannsynlighet, valgtre og simulering", subject: "matematikk", href: "/matematikk/sannsynlighet-og-simulering", estimatedMinutes: 65 },
          { id: "rm-w11-2", title: "Kjør 1000 kast i terning-simulatoren og løs alle 4 oppgavene", subject: "matematikk", href: "/matematikk/sannsynlighet-og-simulering", estimatedMinutes: 45 },
        ],
      },
      {
        weekNumber: 12,
        dateRange: "22. mar – 31. mar",
        title: "Påskerepetisjon & mellomstatus",
        focus: "Rolig påskeøkt: repetere vanskelige kort og ta en ny Del 2-økt.",
        tasks: [
          { id: "rm-w12-1", title: "Gå gjennom alle flashcards merket «Vanskelig» eller «Øv litt mer»", subject: "felles", href: "/verktoy", estimatedMinutes: 40 },
          { id: "rm-w12-2", title: "Gjennomfør en muntlig trekkoppgave om Arv & bioteknologi", subject: "naturfag", href: "/eksamen", estimatedMinutes: 45 },
        ],
      },
    ],
  },
  {
    id: "fase-4",
    phaseNumber: 4,
    title: "Fase 4: Modellering, Stråling & Energi",
    period: "April 2027 (Uke 13–16)",
    goal: "Fullføre siste rest av pensum i begge fag: lån/modellering/algoritmer i 2P-Y og stråling + energi i Naturfag B.",
    milestone: "Milepæl: 100 % av pensum og alle 6 lab-forsøk gjennomgått innen 30. april!",
    accent: "violet",
    weeks: [
      {
        weekNumber: 13,
        dateRange: "1. apr – 7. apr",
        title: "Modellering, lån, lønn & algoritmer",
        focus: "Forstå serielån vs. annuitetslån, gyldighetsområde og sporing av kode.",
        tasks: [
          { id: "rm-w13-1", title: "Les modul: Modellering, personlig økonomi og algoritmisk tenkning", subject: "matematikk", href: "/matematikk/modellering-okonomi-og-algoritmer", estimatedMinutes: 75 },
          { id: "rm-w13-2", title: "Sammenlign serielån og annuitetslån i Låne-laben og løs oppgavene", subject: "matematikk", href: "/matematikk/modellering-okonomi-og-algoritmer", estimatedMinutes: 45 },
        ],
      },
      {
        weekNumber: 14,
        dateRange: "8. apr – 14. apr",
        title: "Stråling, radioaktivitet & trådløs kommunikasjon",
        focus: "EM-spekteret, ioniserende stråling, alfa/beta/gamma, radon og halveringstid.",
        tasks: [
          { id: "rm-w14-1", title: "Les modul: Elektromagnetisk stråling, radioaktivitet og trådløs teknologi", subject: "naturfag", href: "/naturfag/straling-og-tradlos-kommunikasjon", estimatedMinutes: 75 },
          { id: "rm-w14-2", title: "Utforsk EM-spekteret og gå gjennom halveringstid-forsøket", subject: "naturfag", href: "/naturfag/straling-og-tradlos-kommunikasjon", estimatedMinutes: 40 },
        ],
      },
      {
        weekNumber: 15,
        dateRange: "15. apr – 21. apr",
        title: "Energi, virkningsgrad & fremtidens energikilder",
        focus: "Energikilde vs. energibærer, virkningsgrad og drøfting av vann, vind, sol og kjernekraft.",
        tasks: [
          { id: "rm-w15-1", title: "Les modul: Energi, virkningsgrad og fremtidens energikilder", subject: "naturfag", href: "/naturfag/energi-og-fremtidens-energikilder", estimatedMinutes: 65 },
          { id: "rm-w15-2", title: "Test Virkningsgrad-kalkulatoren og lær vannkoker-forsøket", subject: "naturfag", href: "/naturfag/energi-og-fremtidens-energikilder", estimatedMinutes: 35 },
        ],
      },
      {
        weekNumber: 16,
        dateRange: "22. apr – 30. apr",
        title: "Komplett sjekk av lab-forsøk & formelark",
        focus: "Bygge det endelige notatheftet til 2P-Y Del 2 (tillatt på Vår 2027-eksamen!) og lab-oversikten.",
        tasks: [
          { id: "rm-w16-1", title: "Skriv ut / lag eget ryddig notat- og formelhefte til 2P-Y Del 2", subject: "matematikk", href: "/verktoy", estimatedMinutes: 60 },
          { id: "rm-w16-2", title: "Repeter alle 6 lab-forsøkene i Naturfag B (hypotese, utstyr, teori, feilkilder)", subject: "naturfag", href: "/naturfag", estimatedMinutes: 60 },
        ],
      },
    ],
  },
  {
    id: "fase-5",
    phaseNumber: 5,
    title: "Fase 5: Intensiv Eksamensspurt & Prøveeksamen",
    period: "Mai – Juni 2027 (Uke 17–20)",
    goal: "Trene under ekte tidspress, tette siste kunnskapshull og gå inn i eksamenslokalet med ro og selvtillit!",
    milestone: "Mål nådd: Klar for Matematikk 2P-Y (skriftlig) og Naturfag B (muntlig-praktisk)!",
    accent: "rose",
    weeks: [
      {
        weekNumber: 17,
        dateRange: "1. mai – 7. mai",
        title: "Full Prøveeksamen #1 i Matematikk 2P-Y",
        focus: "Trening på Vår 2027-oppsettet: Del 1 uten hjelpemidler + Del 2 med godkjent kalkulator og notater.",
        tasks: [
          { id: "rm-w17-1", title: "Gjennomfør full prøveeksamen i 2P-Y i Eksamenslab på tid", subject: "matematikk", href: "/eksamen", estimatedMinutes: 90 },
          { id: "rm-w17-2", title: "Gå gjennom alle feil og repeter tilhørende moduler", subject: "matematikk", href: "/matematikk", estimatedMinutes: 60 },
        ],
      },
      {
        weekNumber: 18,
        dateRange: "8. mai – 14. mai",
        title: "Muntlig-praktisk generalprøve i Naturfag B",
        focus: "45 min forberedelse + 10 min presentasjon høyt for deg selv eller en venn/familie!",
        tasks: [
          { id: "rm-w18-1", title: "Gjennomfør 2 fulle muntlig-praktiske trekkoppgaver på tid i Eksamenslab", subject: "naturfag", href: "/eksamen", estimatedMinutes: 110 },
          { id: "rm-w18-2", title: "Øv på å svare på oppfølgingsspørsmål fra sensor (karakter 5–6-nivå)", subject: "naturfag", href: "/eksamen", estimatedMinutes: 45 },
        ],
      },
      {
        weekNumber: 19,
        dateRange: "15. mai – 21. mai",
        title: "Siste finpuss før skriftlig 2P-Y-eksamen",
        focus: "Pakk godkjent vitenskapelig kalkulator (nye batterier!), linjal, blyant, penn og notathefte.",
        tasks: [
          { id: "rm-w19-1", title: "Ta en siste Del 1 + Del 2-sjekk og repeter nøkkelformler", subject: "matematikk", href: "/eksamen", estimatedMinutes: 60 },
          { id: "rm-w19-2", title: "Sjekk utstyrsliste dagen før: kalkulator, skrivesaker, notathefte, mat/drikke og god søvn!", subject: "felles", estimatedMinutes: 20 },
        ],
      },
      {
        weekNumber: 20,
        dateRange: "22. mai – 5. jun",
        title: "Sluttspurt mot Naturfag B muntlig-praktisk",
        focus: "Rolig repetisjon av nøkkelbegreper, lab-forsøk og trygg muntlig fremføring.",
        tasks: [
          { id: "rm-w20-1", title: "Repeter alle Naturfag B flashcards til 90 %+ er grønne («Kan godt»)", subject: "naturfag", href: "/verktoy", estimatedMinutes: 45 },
          { id: "rm-w20-2", title: "Kjør én siste avslappet trekkoppgave med 10-minutters presentasjon", subject: "naturfag", href: "/eksamen", estimatedMinutes: 60 },
        ],
      },
    ],
  },
];

export const ALL_ROADMAP_TASKS = ROADMAP_PHASES.flatMap((p) =>
  p.weeks.flatMap((w) => w.tasks)
);

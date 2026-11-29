/* ==========================================================================
   VILLA VISTA MIJAS — CONFIGURATION (Edit everything here in 30 seconds)
   ========================================================================== */
const CONFIG = {
  brandName: "Villa Vista Mijas",
  region: "Mijas, Costa del Sol",
  licenseNumber: "VFT/MA/00000",

  contact: {
    whatsappNumber: "+48000000000",          // Used in https://wa.me/ links
    whatsappDisplay: "+48 000 000 000",      // Formatted display number
    email: "kontakt@villavistamijas.com",    // Owner email
    formEndpoint: "",                        // Optional: paste Formspree / Web3Forms URL to submit via JSON fetch()
    responseTimeHours: 24
  },

  property: {
    maxGuests: 8,
    bedrooms: 4,
    bathrooms: 3
  },

  booking: {
    minNights: 5,
    depositEur: 500,
    freeCancelDays: 60,
    checkInFrom: "16:00",
    checkOutUntil: "10:00",
    otaSavingsPercent: 15,
    pricingTiers: [
      { id: "t1", minNights: 5,  maxNights: 6,    priceEur: 450, featured: false },
      { id: "t2", minNights: 7,  maxNights: 13,   priceEur: 420, featured: false },
      { id: "t3", minNights: 14, maxNights: 27,   priceEur: 390, featured: false },
      { id: "t4", minNights: 28, maxNights: null, priceEur: 350, featured: true  }
    ]
  },

  map: {
    villaCoords: [36.5959, -4.6372],
    defaultZoom: 11,
    landmarks: [
      { id: "fuengirola", coords: [36.5396, -4.6212], driveMin: 10 },
      { id: "mijasPueblo", coords: [36.5956, -4.6318], driveMin: 15 },
      { id: "airport", coords: [36.6749, -4.4991], driveMin: 25 },
      { id: "marbella", coords: [36.5101, -4.8824], driveMin: 30 },
      { id: "malaga", coords: [36.7213, -4.4214], driveMin: 35 }
    ]
  },

  // Exact 11 local photos from img/ with tailored focal points for clean framing
  gallery: [
    { src: "img/dom.jpg",        key: "dom",        category: "exterior",  objectPosition: "center 45%" },
    { src: "img/taras.jpg",      key: "taras",      category: "exterior",  objectPosition: "center 52%" },
    { src: "img/ogrod.jpg",      key: "ogrod",      category: "exterior",  objectPosition: "center 55%" },
    { src: "img/sypialnia1.jpg", key: "sypialnia1", category: "bedrooms",  objectPosition: "center 58%" },
    { src: "img/sypialnia1b.jpg",key: "sypialnia1b",category: "bedrooms",  objectPosition: "center 48%" },
    { src: "img/sypialnia2.jpg", key: "sypialnia2", category: "bedrooms",  objectPosition: "center 50%" },
    { src: "img/sypialnia3.jpg", key: "sypialnia3", category: "bedrooms",  objectPosition: "center 56%" },
    { src: "img/sypialnia4.jpg", key: "sypialnia4", category: "bedrooms",  objectPosition: "center 55%" },
    { src: "img/lazienka1.jpg",  key: "lazienka1",  category: "bathrooms", objectPosition: "center 52%" },
    { src: "img/lazienka2.jpg",  key: "lazienka2",  category: "bathrooms", objectPosition: "center 44%" },
    { src: "img/lazienka3.jpg",  key: "lazienka3",  category: "bathrooms", objectPosition: "center 50%" }
  ]
};

/* ==========================================================================
   FULL i18n DICTIONARY (PL / EN / ES)
   ========================================================================== */
const I18N = {
  pl: {
    locale: "pl-PL",
    meta: {
      title: "Villa Vista Mijas — Prywatna willa z basenem na Costa del Sol | Rezerwacja bezpośrednia",
      description: "Wynajmij bezpośrednio słoneczną willę z prywatnym basenem w Mijas na Costa del Sol. 4 sypialnie, 3 łazienki, do 8 osób, 0% prowizji portali."
    },
    nav: {
      ariaMain: "Główna nawigacja",
      mobileAria: "Menu mobilne",
      langAria: "Wybierz język",
      openMenu: "Otwórz menu",
      closeMenu: "Zamknij menu",
      language: "Język",
      about: "O willi",
      interiors: "Wnętrza",
      gallery: "Galeria",
      pricing: "Cennik",
      location: "Lokalizacja",
      faq: "FAQ",
      contact: "Kontakt",
      cta: "Sprawdź termin"
    },
    common: {
      whatsappDirect: "Napisz na WhatsApp",
      whatsappShort: "WhatsApp",
      perNight: "/ noc",
      fromPrefix: "od",
      nightsUnit: (n) => (n === 1 ? "noc" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? "noce" : "nocy"),
      guestsOption: (n) => (n === 1 ? "1 osoba" : n <= 4 ? `${n} osoby` : `${n} osób`),
      defaultWaHello: "Dzień dobry! Chciałbym zapytać o dostępność Villa Vista Mijas."
    },
    hero: {
      badge: "Rezerwacja bezpośrednia · 0% prowizji portali",
      title: "Villa Vista <em>Mijas</em>",
      subtitle: "Słoneczna, prywatna willa z basenem i palmowym ogrodem na wzgórzach Costa del Sol. Cztery sypialnie dla maksymalnie 8 gości — wynajem bezpośrednio od właściciela.",
      priceMeta: (from, minN) => `Od <strong>${from} € / noc</strong> za całą willę <span class="hero__price-sep">·</span> minimalny pobyt ${minN} nocy <span class="hero__price-sep">·</span> sprzątanie końcowe w cenie`
    },
    calc: {
      checkIn: "Data przyjazdu",
      checkOut: "Data wyjazdu",
      guests: "Liczba gości",
      submit: "Oblicz cenę i sprawdź termin",
      quickAria: "Szybki wybór długości pobytu",
      quickLabel: "Szybki wybór:",
      quickOption: (n) => `${n} ${I18N.pl.common.nightsUnit(n)}`,
      errMissing: "Wybierz datę przyjazdu oraz datę wyjazdu.",
      errOrder: "Data wyjazdu musi być późniejsza niż data przyjazdu.",
      errMinNights: (min, chosen) => `Minimalny pobyt to ${min} nocy (wybrano ${chosen}). Wybierz dłuższy termin.`,
      totalLabel: "Łącznie za całą willę",
      perPerson: (pp) => `tylko ${pp} € / os. za noc`,
      breakdownHtml: (n, unit, rate, baseRate, guestsLabel) => {
        const oldPrice = baseRate ? `<del class="calc-rate-old">${baseRate} €</del> ` : "";
        return `${n} ${unit} × ${oldPrice}<strong class="calc-rate-new">${rate} €</strong> / noc · ${guestsLabel}`;
      },
      perkCleaning: "Sprzątanie końcowe w cenie",
      perkCancel: (days) => `Bezpłatna anulacja do ${days} dni przed przyjazdem`,
      perkSavings: (pct, saved) => `Oszczędzasz ok. ${pct}% (~${saved} €) względem Airbnb/Booking`,
      btnWhatsApp: "Wyślij zapytanie przez WhatsApp",
      btnEmail: "Zapytaj przez formularz e-mail",
      btnShare: "Udostępnij ekipie",
      shareTitle: "Villa Vista Mijas — wycena pobytu",
      shareText: ({ checkIn, checkOut, nights, unit, guestsLabel, total, perPerson }) =>
        `Sprawdźcie Villa Vista Mijas na Costa del Sol!\n📅 ${checkIn} – ${checkOut} (${nights} ${unit})\n👥 ${guestsLabel}\n💶 Cała willa: ${total} € (tylko ${perPerson} € / os. za noc)`,
      toastCopied: "Skopiowano wycenę i link dla ekipy do schowka.",
      toastCopyFailed: "Nie udało się skopiować automatycznie — skopiuj dane z kalkulatora.",
      waMessage: ({ checkIn, checkOut, nights, unit, guestsLabel, rate, total }) =>
        `Dzień dobry! Chciałbym sprawdzić dostępność Villa Vista Mijas:\n• Termin: ${checkIn} – ${checkOut} (${nights} ${unit})\n• Liczba gości: ${guestsLabel}\n• Wyliczona cena: ${total} € (${rate} € / noc, sprzątanie w cenie)\nCzy ten termin jest wolny?`,
      emailMessage: ({ checkIn, checkOut, nights, unit, guestsLabel, rate, total }) =>
        `Dzień dobry,\n\nchciałbym zapytać o dostępność willi Villa Vista Mijas w terminie ${checkIn} – ${checkOut} (${nights} ${unit}) dla ${guestsLabel}.\nWyliczona kwota z kalkulatora to ${total} € (${rate} € / noc, sprzątanie końcowe w cenie).\n\nProszę o potwierdzenie dostępności i szczegółów rezerwacji.`
    },
    facts: {
      aria: "Najważniejsze parametry willi",
      items: [
        { icon: "guests", text: `Do ${CONFIG.property.maxGuests} osób` },
        { icon: "bed",    text: `${CONFIG.property.bedrooms} sypialnie` },
        { icon: "bath",   text: `${CONFIG.property.bathrooms} łazienki` },
        { icon: "pool",   text: "Prywatny basen" },
        { icon: "terrace",text: "Zadaszony taras" },
        { icon: "pin",    text: "Mijas, Costa del Sol" }
      ]
    },
    about: {
      eyebrow: "Andaluzyjski azyl",
      title: "Prywatny dom w sercu <em>słonecznego Mijas</em>",
      p1: "Villa Vista Mijas powstała jako nasz rodzinny dom w Andaluzji — miejsce niespiesznych śniadań pod łukami tarasu, popołudni przy prywatnym basenie i ciepłych wieczorów w blasku rattanowych lamp.",
      p2: "Cała nieruchomość i ogrodzony ogród z palmami są wyłącznie do dyspozycji Twojej rodziny lub grupy przyjaciół. Zadbaliśmy o naturalne materiały, klimatyzację w każdej sypialni i szybkie Wi-Fi, byś mógł tu zarówno w pełni wypocząć, jak i wygodnie pracować zdalnie.",
      quote: "„Chcemy, abyś od pierwszej chwili czuł się jak u siebie — bez hotelowego zgiełku i bez pośredników.”",
      ctaCalc: "Wyceń swój pobyt",
      ctaWa: "Zapytaj właściciela na WhatsApp",
      openTerrace: "Powiększ zdjęcie zadaszonego tarasu",
      openGarden: "Powiększ zdjęcie ogrodu z basenem"
    },
    pillars: {
      eyebrow: "Dlaczego bezpośrednio?",
      title: "Rezerwujesz u źródła — <em>taniej i pewniej</em>",
      items: [
        {
          icon: "percent",
          title: "Oszczędzasz ~15% prowizji portali",
          desc: "Płacisz wyłącznie realną cenę pobytu za całą willę — bez wysokich opłat serwisowych nakładanych przez Airbnb czy Booking."
        },
        {
          icon: "chat",
          title: "Bezpośredni kontakt z właścicielem w 24h",
          desc: "Rozmawiasz od razu z nami po polsku, angielsku lub hiszpańsku. Doradzimy w kwestii lotów, transferu i polecanych restauracji w Mijas."
        },
        {
          icon: "shield",
          title: `Legalna willa (${CONFIG.licenseNumber})`,
          desc: "W pełni zarejestrowana nieruchomość wakacyjna w rejestrze turystycznym Andaluzji. Przejrzyste warunki, pisemne potwierdzenie i jasne zasady kaucji."
        }
      ]
    },
    interiors: {
      eyebrow: "Wnętrza willi",
      title: "Cztery sypialnie <em>i trzy łazienki</em>",
      lead: "Jasne, przestronne pokoje wykończone drewnem, lnem i naturalnym kamieniem. Dwie sypialnie na piętrze i dwie na parterze zapewniają komfort i prywatność dla 8 gości.",
      tabsAria: "Filtruj wnętrza",
      tabAll: "Wszystkie",
      tabBedrooms: "Sypialnie (4)",
      tabBathrooms: "Łazienki (3)",
      bedroomsHeading: "Sypialnie",
      bedroomsSub: "4 łóżka małżeńskie · klimatyzacja w każdym pokoju",
      bathroomsHeading: "Łazienki",
      bathroomsSub: "Świeże ręczniki, suszarka i naturalne kosmetyki powitalne",
      angle1: "Ujęcie 1",
      angle2: "Ujęcie 2",
      openPhoto: "Otwórz zdjęcie w pełnym ekranie",
      bedrooms: [
        {
          id: "bed1",
          floor: "Piętro",
          title: "Sypialnia 1",
          desc: "Przestronna sypialnia główna z dużym łóżkiem małżeńskim, dekoracyjną ścianą z drewnianych lameli, Smart TV i bezpośrednim wyjściem na słoneczny taras.",
          tags: ["Duże łóżko małżeńskie", "Smart TV", "Wyjście na taras", "Klimatyzacja"],
          photos: ["img/sypialnia1.jpg", "img/sypialnia1b.jpg"]
        },
        {
          id: "bed2",
          floor: "Piętro",
          title: "Sypialnia 2",
          desc: "Przytulne wnętrze w piaskowych tonach z łóżkiem małżeńskim z tapicerowanym zagłówkiem, miękkim fotelem do czytania i przeszklonymi drzwiami na taras.",
          tags: ["Łóżko małżeńskie", "Strefa z fotelem", "Drzwi na taras", "Klimatyzacja"],
          photos: ["img/sypialnia2.jpg"]
        },
        {
          id: "bed3",
          floor: "Parter",
          title: "Sypialnia 3",
          desc: "Słoneczny pokój na parterze z łóżkiem małżeńskim, botaniczną tapetą w liście palm, plecionym dywanem i bezpośrednim wyjściem na taras.",
          tags: ["Łóżko małżeńskie", "Parter", "Wyjście na taras", "Klimatyzacja"],
          photos: ["img/sypialnia3.jpg"]
        },
        {
          id: "bed4",
          floor: "Parter",
          title: "Sypialnia 4",
          desc: "Komfortowa sypialnia na parterze z łóżkiem małżeńskim, podświetlaną garderobą w ciepłym drewnie, fotelem z podnóżkiem oraz prywatną łazienką tuż obok.",
          tags: ["Łóżko małżeńskie", "Oświetlona garderoba", "Łazienka przy sypialni", "Wentylator i AC"],
          photos: ["img/sypialnia4.jpg"]
        }
      ],
      bathrooms: [
        {
          id: "bath1",
          badge: "Łazienka 1",
          title: "Jasne drewno i złote detale",
          desc: "Elegancka umywalka z podwieszaną szafką z jasnego drewna, okrągłe podświetlane lustro LED i naturalne światło dzienne z okna.",
          tags: ["Podświetlane lustro", "Szafka z drewna", "Okno"],
          photo: "img/lazienka1.jpg"
        },
        {
          id: "bath2",
          badge: "Łazienka 2",
          title: "Prysznic walk-in i podwójna umywalka",
          desc: "Nowoczesna strefa kąpielowa z przeszklonym prysznicem walk-in, podwójną umywalką i otwartymi drewnianymi półkami ze świeżymi ręcznikami.",
          tags: ["Prysznic walk-in", "Podwójna umywalka", "Komplet ręczników"],
          photo: "img/lazienka2.jpg"
        },
        {
          id: "bath3",
          badge: "Łazienka 3",
          title: "Strefa relaksu z wanną",
          desc: "Nastrojowa łazienka z pełnowymiarową wanną, charakterystycznym andaluzyjskim oknem łukowym i drewnianym regałem spa.",
          tags: ["Wanna", "Łukowe okno", "Drewniany regał"],
          photo: "img/lazienka3.jpg"
        }
      ]
    },
    gallery: {
      eyebrow: "Pełna galeria",
      title: "Zobacz każdy <em>zakątek willi</em>",
      lead: "Kliknij dowolne zdjęcie, aby otworzyć podgląd pełnoekranowy z nawigacją klawiaturą i gestami przesuwania.",
      filtersAria: "Filtry galerii",
      filters: {
        all: "Wszystkie",
        exterior: "Basen i Zewnątrz",
        bedrooms: "Sypialnie",
        bathrooms: "Łazienki"
      }
    },
    images: {
      dom: "Villa Vista Mijas — biała willa z tarasami i prywatnym basenem",
      taras: "Zadaszony taras z jadalnią i strefą wypoczynku",
      ogrod: "Ogród z basenem, palmami i strefą lounge pod parasolem",
      sypialnia1: "Sypialnia 1 (Piętro) — łóżko małżeńskie i ściana z drewnianych lameli",
      sypialnia1b: "Sypialnia 1 (Piętro) — strefa Smart TV i wyjście na taras",
      sypialnia2: "Sypialnia 2 (Piętro) — tapicerowany zagłówek i wyjście na taras",
      sypialnia3: "Sypialnia 3 (Parter) — tapeta w liście palm i wyjście na taras",
      sypialnia4: "Sypialnia 4 (Parter) — oświetlona garderoba i łazienka przy sypialni",
      lazienka1: "Łazienka 1 — umywalka z szafką z jasnego drewna i okrągłe lustro",
      lazienka2: "Łazienka 2 — prysznic walk-in i podwójna umywalka",
      lazienka3: "Łazienka 3 — wanna, łukowe okno i drewniany regał"
    },
    pricing: {
      eyebrow: "Cennik i warunki",
      title: "Przejrzysta cena <em>za całą willę</em>",
      lead: "Bez ukrytych opłat serwisowych i bez prowizji portali. Im dłuższy pobyt w Andaluzji, tym niższa stawka za noc.",
      bestBadge: "Najkorzystniejsza stawka",
      perPersonMax: (pp, maxG) => `od ${pp} € / os. przy ${maxG} os.`,
      tierNotes: {
        t1: "Minimalny pobyt 5 nocy · cała willa do 8 os.",
        t2: "Idealny na tygodniowy lub dłuższy urlop",
        t3: "Komfortowe dwa–trzy tygodnie na Costa del Sol",
        t4: "Idealny na workation i zimowanie w Hiszpanii"
      },
      tierLabels: {
        t1: "5–6 nocy",
        t2: "7–13 nocy",
        t3: "14–27 nocy",
        t4: "28 nocy i więcej"
      },
      terms: [
        { title: "Sprzątanie końcowe w cenie", desc: "Zero dodatkowych dopłat za przygotowanie domu i pościeli." },
        { title: `Zwrotna kaucja ${CONFIG.booking.depositEur} €`, desc: "Zwracana w pełni po wymeldowaniu i sprawdzeniu willi." },
        { title: `Bezpłatna anulacja do ${CONFIG.booking.freeCancelDays} dni`, desc: `Elastyczna zmiana planów do ${CONFIG.booking.freeCancelDays} dni przed przyjazdem.` },
        { title: `Zameldowanie od ${CONFIG.booking.checkInFrom}`, desc: `Licencja turystyczna: ${CONFIG.licenseNumber}.` }
      ]
    },
    steps: {
      title: "Rezerwacja w 4 prostych krokach",
      ctaCalc: "Oblicz cenę pobytu",
      ctaContact: "Zadaj pytanie",
      items: [
        { title: "Wybierz termin i oblicz cenę", desc: "Wpisz daty i liczbę gości w kalkulatorze, aby od razu poznać pełny koszt pobytu." },
        { title: "Wyślij zapytanie przez WhatsApp lub e-mail", desc: "Potwierdzamy dostępność osobiście w ciągu maksymalnie 24 godzin i wstępnie rezerwujemy termin." },
        { title: "Zaliczka i potwierdzenie rezerwacji", desc: "Otrzymujesz jasne warunki rezerwacji oraz dane do wpłaty zaliczki na konto." },
        { title: `Przyjazd od ${CONFIG.booking.checkInFrom} i wypoczynek`, desc: "Przed podróżą wysyłamy dokładną pinezkę dojazdu, instrukcję zameldowania i nasz lokalny przewodnik." }
      ]
    },
    amenities: {
      eyebrow: "Standard i wyposażenie",
      title: "Wszystko, czego potrzebujesz <em>na miejscu</em>",
      items: [
        { icon: "ac",      title: "Klimatyzacja w każdej sypialni", desc: "Indywidualna regulacja temperatury dla spokojnego snu" },
        { icon: "wifi",    title: "Szybkie Wi-Fi i Smart TV", desc: "Stabilne łącze idealne do pracy zdalnej i streamingu" },
        { icon: "kitchen", title: "W pełni wyposażona kuchnia", desc: "Zmywarka, ekspres do kawy, piekarnik i pełna zastawa" },
        { icon: "grill",   title: "Grill i jadalnia zewnętrzna", desc: "Zadaszony stół na tarasie na wspólne kolacje" },
        { icon: "parking", title: "Prywatny parking za bramą", desc: "Bezpieczne miejsce postojowe na terenie posesji" },
        { icon: "towels",  title: "Pościel i ręczniki", desc: "W zestawie również duże ręczniki basenowe" },
        { icon: "washer",  title: "Pralka z detergentem", desc: "Pełna wygoda przy dłuższych pobytach z rodziną" },
        { icon: "fan",     title: "Wentylatory sufitowe", desc: "Naturalna cyrkulacja powietrza w ciepłe noce" },
        { icon: "lounge",  title: "Strefa lounge pod parasolem", desc: "Komfortowe sofy ogrodowe i leżaki przy basenie" },
        { icon: "sparkle", title: "Sprzątanie końcowe w cenie", desc: "Bez dodatkowych opłat przy wymeldowaniu" }
      ]
    },
    location: {
      eyebrow: "Lokalizacja",
      title: "Wzgórza Mijas, <em>Costa del Sol</em>",
      lead: "Spokojna, zielona okolica z szybkim dojazdem do piaszczystych plaż Fuengiroli, urokliwego białego miasteczka Mijas Pueblo oraz lotniska w Maladze.",
      driveNote: "Orientacyjne czasy dojazdu samochodem. Kliknij punkt na liście, aby wskazać go na mapie.",
      distancesTitle: "Czasy dojazdu",
      backToVilla: "Wróć do willi",
      openMaps: "Otwórz okolicę w Google Maps",
      mapAria: "Interaktywna mapa lokalizacji Villa Vista Mijas",
      fallbackTitle: "Villa Vista Mijas · Costa del Sol",
      fallbackDesc: "Wzgórza Mijas (36.5959° N, 4.6372° W) — ok. 10 min od plaży w Fuengiroli i 25 min od lotniska w Maladze.",
      villaPopupSub: "Wzgórza Mijas · prywatna willa z basenem",
      drivePrefix: "ok.",
      minUnit: "min",
      landmarks: {
        fuengirola: { name: "Plaża w Fuengiroli", note: "Szerokie piaszczyste plaże i nadmorska promenada" },
        mijasPueblo: { name: "Mijas Pueblo", note: "Słynne andaluzyjskie białe miasteczko z punktami widokowymi" },
        airport: { name: "Lotnisko Málaga (AGP)", note: "Bezpośredni dojazd autostradą AP-7 / A-7" },
        marbella: { name: "Marbella", note: "Stare miasto, marina Puerto Banús i kluby plażowe" },
        malaga: { name: "Centrum Málagi", note: "Muzeum Picassa, Alcazaba i hiszpańskie tapas bary" }
      }
    },
    faq: {
      eyebrow: "Najczęstsze pytania",
      title: "Wszystko, co warto wiedzieć <em>przed przyjazdem</em>",
      lead: "Zebraliśmy odpowiedzi na pytania, które najczęściej zadają nam goście planujący pobyt w Villa Vista Mijas.",
      items: [
        {
          q: "Co dokładnie jest wliczone w cenę i czy są jakieś ukryte opłaty?",
          a: "Cena wyliczona w kalkulatorze obejmuje wynajem całej willi na wyłączność (dla maks. 8 osób), sprzątanie końcowe, komplet pościeli, ręczniki łazienkowe i basenowe, klimatyzację, szybkie Wi-Fi oraz prywatny parking. Nie doliczamy żadnych ukrytych opłat serwisowych ani prowizji portali."
        },
        {
          q: `Jak wygląda płatność zaliczki oraz zwrot kaucji ${CONFIG.booking.depositEur} €?`,
          a: `Po potwierdzeniu dostępności terminu przesyłamy dane do wpłaty zaliczki rezerwacyjnej, a pozostałą część opłacasz przed przyjazdem. Zwrotna kaucja w wysokości ${CONFIG.booking.depositEur} € zabezpiecza ewentualne szkody i jest oddawana w całości po wymeldowaniu oraz standardowym sprawdzeniu nieruchomości.`
        },
        {
          q: "Czy basen jest wyłącznie prywatny i czy zapewniacie ręczniki basenowe?",
          a: "Tak — basen oraz cały ogrodzony ogród ze strefą lounge i leżakami są w 100% na wyłączność gości willi. Na miejscu czekają świeże ręczniki basenowe dla każdego gościa, więc nie musisz zabierać ich w bagażu."
        },
        {
          q: "Jak najlepiej dojechać z lotniska w Maladze i czy na miejscu jest parking?",
          a: "Dojazd z lotniska Málaga (AGP) zajmuje około 25 minut wygodną trasą wzdłuż wybrzeża. Najwygodniej wynająć samochód na lotnisku (możemy polecić sprawdzone wypożyczalnie) — na terenie willi czeka bezpłatny, prywatny parking za zamykaną bramą."
        },
        {
          q: "Czy Wi-Fi w willi nadaje się do pracy zdalnej i wideokonferencji?",
          a: "Tak. W willi działa szybkie i stabilne łącze internetowe, z dobrym zasięgiem zarówno w salonie i sypialniach, jak i na zadaszonym tarasie. Wielu naszych gości łączy dłuższy pobyt (14 lub 28+ dni) ze spokojną pracą zdalną w słońcu."
        },
        {
          q: "Jakie są godziny zameldowania i wymeldowania?",
          a: `Standardowe zameldowanie rozpoczyna się od godziny ${CONFIG.booking.checkInFrom}, a wymeldowanie trwa do ${CONFIG.booking.checkOutUntil}. Jeśli w dniu Twojego przyjazdu lub wyjazdu nie ma innych gości, chętnie i bezpłatnie dopasujemy godziny do Twojego lotu.`
        },
        {
          q: "Czy willa jest odpowiednia dla rodzin z dziećmi i jak działa anulacja?",
          a: `Villa Vista Mijas to doskonały wybór dla rodzin — dwie sypialnie na parterze i dwie na piętrze pozwalają wygodnie ulokować kilka pokoleń lub dwie rodziny, a ogród jest ogrodzony. Oferujemy bezpłatną anulację rezerwacji do ${CONFIG.booking.freeCancelDays} dni przed planowanym przyjazdem.`
        }
      ]
    },
    closing: {
      title: "Twoje wakacje pod <em>andaluzyjskim słońcem</em> czekają",
      subtitle: "Sprawdź cenę wybranego terminu w kalkulatorze i zarezerwuj bezpośrednio u właściciela — bez prowizji portali.",
      ctaCalc: "Oblicz cenę i sprawdź termin"
    },
    contact: {
      eyebrow: "Kontakt bezpośredni",
      title: "Zapytaj o termin <em>bez zobowiązań</em>",
      lead: "Napisz na WhatsApp lub wyślij wiadomość przez formularz. Odpowiadamy osobiście w ciągu maksymalnie 24 godzin i przesyłamy potwierdzenie dostępności.",
      waLabel: "WhatsApp (najszybsza odpowiedź)",
      emailLabel: "E-mail bezpośrednio do właściciela",
      metaHtml: `<div><strong>Lokalizacja:</strong> Mijas, Costa del Sol, Hiszpania</div>
                 <div><strong>Licencja turystyczna:</strong> ${CONFIG.licenseNumber}</div>
                 <div><strong>Czas odpowiedzi:</strong> zwykle w kilka godzin (maks. 24h)</div>`
    },
    form: {
      prefillNotice: "Szczegóły pobytu z kalkulatora zostały wpisane do wiadomości.",
      name: "Imię i nazwisko *",
      namePh: "Jan Kowalski",
      email: "Adres e-mail *",
      emailPh: "jan@example.com",
      phone: "Telefon / WhatsApp (opcjonalnie)",
      phonePh: "+48 600 000 000",
      dates: "Planowany termin i liczba osób",
      datesPh: "np. 12–19 lipca, 6 osób",
      message: "Wiadomość *",
      messagePh: "Napisz, jaki termin Cię interesuje lub o co chcesz zapytać...",
      privacy: "Zapytanie nie jest wiążącą rezerwacją. Dane służą wyłącznie do udzielenia odpowiedzi.",
      submit: "Wyślij zapytanie",
      submitting: "Wysyłanie...",
      errName: "Podaj swoje imię i nazwisko.",
      errEmail: "Podaj poprawny adres e-mail.",
      errMessage: "Napisz krótką wiadomość (minimum 10 znaków).",
      sentTitle: "Wiadomość wysłana!",
      sentBody: "Dziękujemy! Otrzymaliśmy Twoje zapytanie i odpowiemy osobiście w ciągu maksymalnie 24 godzin.",
      sendErrorTitle: "Nie udało się wysłać automatycznie",
      sendErrorBody: "Wystąpił problem z połączeniem. Wyślij gotową wiadomość od razu przez swój program pocztowy lub WhatsApp:",
      successTitle: "Dziękujemy! Twoje zapytanie zostało przygotowane.",
      successBody: "Dla natychmiastowej wysyłki możesz od razu otworzyć gotową wiadomość w swoim programie pocztowym lub wysłać ją przez WhatsApp — odpowiadamy w ciągu 24h.",
      successMailBtn: "Wyślij w programie e-mail",
      successWaBtn: "Wyślij przez WhatsApp"
    },
    footer: {
      desc: "Prywatna willa wakacyjna z basenem i ogrodem na wzgórzach Mijas, Costa del Sol. Wynajem bezpośredni od właściciela.",
      licensePrefix: "Licencja turystyczna:",
      colVilla: "Willa",
      colInfo: "Informacje",
      colContact: "Kontakt",
      locationLine: "Mijas, Málaga, Hiszpania",
      directNote: "Rezerwacja bezpośrednia · 0% prowizji portali"
    },
    mobileBar: {
      aria: "Szybka rezerwacja",
      price: (from) => `od ${from} € / noc`,
      sub: "cała willa · 0% prowizji"
    },
    lightbox: {
      aria: "Galeria zdjęć",
      close: "Zamknij podgląd",
      prev: "Poprzednie zdjęcie",
      next: "Następne zdjęcie"
    }
  },

  en: {
    locale: "en-GB",
    meta: {
      title: "Villa Vista Mijas — Private Pool Villa on the Costa del Sol | Direct Booking",
      description: "Book our sunlit private-pool villa in Mijas, Costa del Sol directly with the owner. 4 bedrooms, 3 bathrooms, up to 8 guests, 0% OTA commissions."
    },
    nav: {
      ariaMain: "Main navigation",
      mobileAria: "Mobile menu",
      langAria: "Select language",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
      about: "The Villa",
      interiors: "Interiors",
      gallery: "Gallery",
      pricing: "Rates",
      location: "Location",
      faq: "FAQ",
      contact: "Contact",
      cta: "Check dates"
    },
    common: {
      whatsappDirect: "Message on WhatsApp",
      whatsappShort: "WhatsApp",
      perNight: "/ night",
      fromPrefix: "from",
      nightsUnit: (n) => (n === 1 ? "night" : "nights"),
      guestsOption: (n) => (n === 1 ? "1 guest" : `${n} guests`),
      defaultWaHello: "Hello! I would like to inquire about availability at Villa Vista Mijas."
    },
    hero: {
      badge: "Direct booking · 0% platform fees",
      title: "Villa Vista <em>Mijas</em>",
      subtitle: "Sunlit private villa with swimming pool and palm garden in the hills of the Costa del Sol. Four bedrooms for up to 8 guests — booked directly with the owner.",
      priceMeta: (from, minN) => `From <strong>${from} € / night</strong> for the entire villa <span class="hero__price-sep">·</span> minimum stay ${minN} nights <span class="hero__price-sep">·</span> final cleaning included`
    },
    calc: {
      checkIn: "Check-in date",
      checkOut: "Check-out date",
      guests: "Guests",
      submit: "Calculate price & check dates",
      quickAria: "Quick stay duration presets",
      quickLabel: "Quick select:",
      quickOption: (n) => `${n} ${I18N.en.common.nightsUnit(n)}`,
      errMissing: "Please select both check-in and check-out dates.",
      errOrder: "Check-out date must be after the check-in date.",
      errMinNights: (min, chosen) => `Minimum stay is ${min} nights (${chosen} selected). Please choose a longer stay.`,
      totalLabel: "Total for entire villa",
      perPerson: (pp) => `only ${pp} € / guest per night`,
      breakdownHtml: (n, unit, rate, baseRate, guestsLabel) => {
        const oldPrice = baseRate ? `<del class="calc-rate-old">${baseRate} €</del> ` : "";
        return `${n} ${unit} × ${oldPrice}<strong class="calc-rate-new">${rate} €</strong> / night · ${guestsLabel}`;
      },
      perkCleaning: "Final cleaning included",
      perkCancel: (days) => `Free cancellation up to ${days} days before arrival`,
      perkSavings: (pct, saved) => `Save approx. ${pct}% (~${saved} €) vs. Airbnb / Booking`,
      btnWhatsApp: "Send inquiry via WhatsApp",
      btnEmail: "Inquire via email form",
      btnShare: "Share with group",
      shareTitle: "Villa Vista Mijas — stay quote",
      shareText: ({ checkIn, checkOut, nights, unit, guestsLabel, total, perPerson }) =>
        `Take a look at Villa Vista Mijas on the Costa del Sol!\n📅 ${checkIn} – ${checkOut} (${nights} ${unit})\n👥 ${guestsLabel}\n💶 Whole villa: ${total} € (only ${perPerson} € / guest per night)`,
      toastCopied: "Quote & link copied to clipboard.",
      toastCopyFailed: "Could not copy automatically — please copy from the summary.",
      waMessage: ({ checkIn, checkOut, nights, unit, guestsLabel, rate, total }) =>
        `Hello! I would like to check availability for Villa Vista Mijas:\n• Dates: ${checkIn} – ${checkOut} (${nights} ${unit})\n• Guests: ${guestsLabel}\n• Estimated total: ${total} € (${rate} € / night, final cleaning included)\nAre these dates available?`,
      emailMessage: ({ checkIn, checkOut, nights, unit, guestsLabel, rate, total }) =>
        `Hello,\n\nI would like to inquire about availability for Villa Vista Mijas from ${checkIn} to ${checkOut} (${nights} ${unit}) for ${guestsLabel}.\nThe estimated total from the calculator is ${total} € (${rate} € / night, final cleaning included).\n\nPlease confirm availability and next steps.`
    },
    facts: {
      aria: "Key villa highlights",
      items: [
        { icon: "guests", text: `Up to ${CONFIG.property.maxGuests} guests` },
        { icon: "bed",    text: `${CONFIG.property.bedrooms} bedrooms` },
        { icon: "bath",   text: `${CONFIG.property.bathrooms} bathrooms` },
        { icon: "pool",   text: "Private pool" },
        { icon: "terrace",text: "Covered terrace" },
        { icon: "pin",    text: "Mijas, Costa del Sol" }
      ]
    },
    about: {
      eyebrow: "Andalusian sanctuary",
      title: "A private home in the hills of <em>sunny Mijas</em>",
      p1: "Villa Vista Mijas was designed as our family retreat in Andalusia — made for unhurried breakfasts beneath arched terraces, sunny afternoons by the private pool, and warm evenings under rattan pendant lamps.",
      p2: "The entire house and walled palm garden are exclusively yours. With natural wood and linen finishes, air conditioning in every bedroom, and fast Wi-Fi, it is equally suited for relaxed family holidays and seamless remote work.",
      quote: "“We want you to feel completely at home from the very first moment — no resort crowds, no middlemen.”",
      ctaCalc: "Calculate your stay",
      ctaWa: "Message owner on WhatsApp",
      openTerrace: "Expand covered terrace photo",
      openGarden: "Expand pool garden photo"
    },
    pillars: {
      eyebrow: "Why book direct?",
      title: "Book straight with the owner — <em>better value, total peace of mind</em>",
      items: [
        {
          icon: "percent",
          title: "Save ~15% on platform fees",
          desc: "Pay the true rate for the whole villa with zero guest service fees added by Airbnb or Booking.com."
        },
        {
          icon: "chat",
          title: "Direct owner response within 24h",
          desc: "Speak directly with us in English, Polish, or Spanish. We happily share local tips on beaches, car hire, and dining."
        },
        {
          icon: "shield",
          title: `Licensed villa (${CONFIG.licenseNumber})`,
          desc: "Officially registered Andalusian holiday home with clear written confirmation, transparent rates, and straightforward deposit terms."
        }
      ]
    },
    interiors: {
      eyebrow: "Inside the villa",
      title: "Four bedrooms <em>& three bathrooms</em>",
      lead: "Bright, airy rooms finished in warm timber, linen, and stone. Two bedrooms upstairs and two on the ground floor give groups of up to 8 guests effortless privacy.",
      tabsAria: "Filter interiors",
      tabAll: "All spaces",
      tabBedrooms: "Bedrooms (4)",
      tabBathrooms: "Bathrooms (3)",
      bedroomsHeading: "Bedrooms",
      bedroomsSub: "4 double beds · air conditioning in every bedroom",
      bathroomsHeading: "Bathrooms",
      bathroomsSub: "Fresh towels, hairdryer & welcome essentials included",
      angle1: "View 1",
      angle2: "View 2",
      openPhoto: "Open photo fullscreen",
      bedrooms: [
        {
          id: "bed1",
          floor: "Upper Floor",
          title: "Bedroom 1",
          desc: "Spacious master suite featuring a large double bed, warm wooden slatted feature wall, Smart TV, and direct access to the sunlit terrace.",
          tags: ["Large double bed", "Smart TV", "Terrace access", "Air conditioning"],
          photos: ["img/sypialnia1.jpg", "img/sypialnia1b.jpg"]
        },
        {
          id: "bed2",
          floor: "Upper Floor",
          title: "Bedroom 2",
          desc: "Serene sand-toned room with an upholstered double bed, cosy reading armchair, and sliding glass doors opening onto the terrace.",
          tags: ["Double bed", "Reading corner", "Terrace doors", "Air conditioning"],
          photos: ["img/sypialnia2.jpg"]
        },
        {
          id: "bed3",
          floor: "Ground Floor",
          title: "Bedroom 3",
          desc: "Sun-filled ground-floor bedroom with a double bed, botanical palm-leaf wallpaper, woven jute rug, and direct terrace access.",
          tags: ["Double bed", "Ground floor", "Terrace access", "Air conditioning"],
          photos: ["img/sypialnia3.jpg"]
        },
        {
          id: "bed4",
          floor: "Ground Floor",
          title: "Bedroom 4",
          desc: "Comfortable ground-floor suite with a double bed, backlit wooden wardrobe, lounge armchair, and adjacent private bathroom.",
          tags: ["Double bed", "Backlit wardrobe", "Adjacent bathroom", "Ceiling fan & AC"],
          photos: ["img/sypialnia4.jpg"]
        }
      ],
      bathrooms: [
        {
          id: "bath1",
          badge: "Bathroom 1",
          title: "Light oak & warm brass",
          desc: "Floating light-oak vanity, backlit circular mirror, natural daylight window, and warm mosaic tiling.",
          tags: ["Backlit LED mirror", "Oak vanity", "Natural light"],
          photo: "img/lazienka1.jpg"
        },
        {
          id: "bath2",
          badge: "Bathroom 2",
          title: "Walk-in shower & double sink",
          desc: "Contemporary glass walk-in rain shower, double washbasin vanity, and wooden floating shelves stocked with soft towels.",
          tags: ["Walk-in shower", "Double sink", "Fresh towels"],
          photo: "img/lazienka2.jpg"
        },
        {
          id: "bath3",
          badge: "Bathroom 3",
          title: "Soaking tub & arched window",
          desc: "Calming bath suite with a full-size soaking tub, signature Andalusian arched window, and wooden spa shelving.",
          tags: ["Bathtub", "Arched window", "Wooden shelving"],
          photo: "img/lazienka3.jpg"
        }
      ]
    },
    gallery: {
      eyebrow: "Full gallery",
      title: "Explore every <em>corner of the villa</em>",
      lead: "Click any photo to open the fullscreen viewer with keyboard navigation and mobile swipe gestures.",
      filtersAria: "Gallery filters",
      filters: {
        all: "All",
        exterior: "Pool & Exterior",
        bedrooms: "Bedrooms",
        bathrooms: "Bathrooms"
      }
    },
    images: {
      dom: "Villa Vista Mijas — whitewashed villa with terraces and private pool",
      taras: "Covered terrace with outdoor dining table and lounge area",
      ogrod: "Palm garden with private pool and shaded lounge under umbrella",
      sypialnia1: "Bedroom 1 (Upper Floor) — double bed and wooden slatted accent wall",
      sypialnia1b: "Bedroom 1 (Upper Floor) — Smart TV wall and terrace access",
      sypialnia2: "Bedroom 2 (Upper Floor) — upholstered headboard and terrace doors",
      sypialnia3: "Bedroom 3 (Ground Floor) — palm-leaf wallpaper and terrace access",
      sypialnia4: "Bedroom 4 (Ground Floor) — backlit wardrobe and adjacent bathroom",
      lazienka1: "Bathroom 1 — light wood vanity and backlit round mirror",
      lazienka2: "Bathroom 2 — walk-in shower and double vanity",
      lazienka3: "Bathroom 3 — bathtub, arched window, and wooden shelving"
    },
    pricing: {
      eyebrow: "Rates & terms",
      title: "Transparent pricing <em>for the entire villa</em>",
      lead: "No hidden service charges or booking platform commissions. Stay longer under the Andalusian sun for an even better nightly rate.",
      bestBadge: "Best value",
      perPersonMax: (pp, maxG) => `from ${pp} € / guest (at ${maxG} guests)`,
      tierNotes: {
        t1: "5-night minimum · entire villa up to 8 guests",
        t2: "Ideal for a week-long coastal escape",
        t3: "Unhurried two to three weeks on the Costa del Sol",
        t4: "Perfect for remote work & winter sun stays"
      },
      tierLabels: {
        t1: "5–6 nights",
        t2: "7–13 nights",
        t3: "14–27 nights",
        t4: "28+ nights"
      },
      terms: [
        { title: "Final cleaning included", desc: "No extra checkout cleaning or linen surcharges." },
        { title: `${CONFIG.booking.depositEur} € refundable deposit`, desc: "Returned in full after check-out inspection." },
        { title: `Free cancellation up to ${CONFIG.booking.freeCancelDays} days`, desc: `Cancel free of charge up to ${CONFIG.booking.freeCancelDays} days prior to arrival.` },
        { title: `Check-in from ${CONFIG.booking.checkInFrom}`, desc: `Tourist license: ${CONFIG.licenseNumber}.` }
      ]
    },
    steps: {
      title: "Book in 4 simple steps",
      ctaCalc: "Calculate stay price",
      ctaContact: "Ask a question",
      items: [
        { title: "Choose dates & calculate rate", desc: "Enter your dates and party size in the calculator to see the exact full-villa price." },
        { title: "Send inquiry via WhatsApp or email", desc: "We personally confirm availability within 24 hours and place a courtesy hold on your dates." },
        { title: "Deposit & booking confirmation", desc: "Receive clear booking terms and payment details for the reservation deposit." },
        { title: `Check-in from ${CONFIG.booking.checkInFrom} & unwind`, desc: "Before travel we send exact directions, check-in details, and our curated local guide." }
      ]
    },
    amenities: {
      eyebrow: "Amenities & comfort",
      title: "Everything prepared <em>for your stay</em>",
      items: [
        { icon: "ac",      title: "Air conditioning in every bedroom", desc: "Individual climate control for restful nights" },
        { icon: "wifi",    title: "Fast Wi-Fi & Smart TV", desc: "Reliable high-speed connection for streaming & work" },
        { icon: "kitchen", title: "Fully equipped kitchen", desc: "Dishwasher, coffee maker, oven, and full cookware" },
        { icon: "grill",   title: "BBQ & outdoor dining", desc: "Shaded terrace table for lingering al fresco dinners" },
        { icon: "parking", title: "Private gated parking", desc: "Secure off-street parking inside the property" },
        { icon: "towels",  title: "Bed linen & towels", desc: "Includes dedicated large pool towels for all guests" },
        { icon: "washer",  title: "Washing machine & detergent", desc: "Convenient for families and extended stays" },
        { icon: "fan",     title: "Ceiling fans", desc: "Gentle airflow on balmy Mediterranean evenings" },
        { icon: "lounge",  title: "Shaded garden lounge", desc: "Outdoor sofa set and sun loungers by the pool" },
        { icon: "sparkle", title: "Final cleaning included", desc: "Already factored into every nightly tier" }
      ]
    },
    location: {
      eyebrow: "Location",
      title: "Hills of Mijas, <em>Costa del Sol</em>",
      lead: "A tranquil hillside setting within easy reach of Fuengirola's sandy beaches, the iconic white village of Mijas Pueblo, and Málaga Airport.",
      driveNote: "Approximate driving times. Click any destination to focus it on the map.",
      distancesTitle: "Driving times",
      backToVilla: "Center on villa",
      openMaps: "Open area in Google Maps",
      mapAria: "Interactive location map of Villa Vista Mijas",
      fallbackTitle: "Villa Vista Mijas · Costa del Sol",
      fallbackDesc: "Hills of Mijas (36.5959° N, 4.6372° W) — approx. 10 min from Fuengirola Beach and 25 min from Málaga Airport.",
      villaPopupSub: "Mijas Hills · private villa with pool",
      drivePrefix: "approx.",
      minUnit: "min",
      landmarks: {
        fuengirola: { name: "Fuengirola Beach", note: "Wide sandy beaches and lively seafront promenade" },
        mijasPueblo: { name: "Mijas Pueblo", note: "Charming whitewashed Andalusian hilltop village" },
        airport: { name: "Málaga Airport (AGP)", note: "Fast direct access via AP-7 / A-7 motorway" },
        marbella: { name: "Marbella", note: "Historic Old Town, Puerto Banús & beach clubs" },
        malaga: { name: "Málaga City Center", note: "Picasso Museum, Alcazaba & authentic tapas bars" }
      }
    },
    faq: {
      eyebrow: "Frequently asked questions",
      title: "Everything you need to know <em>before arrival</em>",
      lead: "Clear answers to the most common questions from guests planning a stay at Villa Vista Mijas.",
      items: [
        {
          q: "What is included in the rate and are there any hidden fees?",
          a: "The calculator price covers exclusive use of the entire villa (up to 8 guests), final cleaning, bed linen, bath and pool towels, air conditioning, fast Wi-Fi, and private gated parking. There are zero hidden service fees or platform commissions."
        },
        {
          q: `How do the deposit and ${CONFIG.booking.depositEur} € security deposit work?`,
          a: `Once we confirm your dates, we send clear payment instructions for the booking deposit, with the balance due prior to arrival. The refundable ${CONFIG.booking.depositEur} € security deposit is returned in full after check-out and standard inspection.`
        },
        {
          q: "Is the swimming pool completely private and are pool towels provided?",
          a: "Yes — the pool, sun loungers, and enclosed palm garden are 100% private for your group. Fresh pool towels are waiting at the villa so you can pack light."
        },
        {
          q: "How do we get there from Málaga Airport and is parking available?",
          a: "Málaga Airport (AGP) is around 25 minutes away by car. Renting a car at the airport is the easiest way to explore the Costa del Sol, and the villa features private parking behind a secure gate."
        },
        {
          q: "Is the Wi-Fi fast enough for remote work and video calls?",
          a: "Yes. The villa has fast, stable broadband with strong coverage indoors and out on the covered terrace — ideal for guests combining a 2–4 week Mediterranean stay with remote work."
        },
        {
          q: "What are check-in and check-out times?",
          a: `Standard check-in is from ${CONFIG.booking.checkInFrom} and check-out is until ${CONFIG.booking.checkOutUntil}. Whenever our calendar allows (no back-to-back guests), we are happy to arrange flexible arrival or departure times free of charge.`
        },
        {
          q: "Is the villa suitable for families with children and what is the cancellation policy?",
          a: `Very much so — having two bedrooms on the ground floor and two upstairs works wonderfully for families and multi-generational trips, and the garden is walled. We offer free cancellation up to ${CONFIG.booking.freeCancelDays} days before arrival.`
        }
      ]
    },
    closing: {
      title: "Your escape under the <em>Andalusian sun</em> awaits",
      subtitle: "Calculate your stay price in seconds and book directly with the owner — with zero platform fees.",
      ctaCalc: "Calculate price & check dates"
    },
    contact: {
      eyebrow: "Direct contact",
      title: "Inquire about dates <em>with no obligation</em>",
      lead: "Message us on WhatsApp or use the form below. We respond personally within 24 hours with availability confirmation.",
      waLabel: "WhatsApp (fastest reply)",
      emailLabel: "Direct email to the owner",
      metaHtml: `<div><strong>Location:</strong> Mijas, Costa del Sol, Spain</div>
                 <div><strong>Tourist license:</strong> ${CONFIG.licenseNumber}</div>
                 <div><strong>Response time:</strong> usually within a few hours (max. 24h)</div>`
    },
    form: {
      prefillNotice: "Your selected stay details from the calculator have been added to the message.",
      name: "Full name *",
      namePh: "Alex Morgan",
      email: "Email address *",
      emailPh: "alex@example.com",
      phone: "Phone / WhatsApp (optional)",
      phonePh: "+44 7700 900000",
      dates: "Preferred dates & guests",
      datesPh: "e.g. 12–19 July, 6 guests",
      message: "Message *",
      messagePh: "Tell us your preferred dates or any questions about the villa...",
      privacy: "Sending an inquiry does not commit you to a booking. Your details are used solely to reply.",
      submit: "Send inquiry",
      submitting: "Sending...",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address.",
      errMessage: "Please write a short message (at least 10 characters).",
      sentTitle: "Inquiry sent!",
      sentBody: "Thank you! We received your inquiry and will reply personally within 24 hours.",
      sendErrorTitle: "Could not send automatically",
      sendErrorBody: "A connection error occurred. You can send your pre-filled message straight away via email or WhatsApp:",
      successTitle: "Thank you! Your inquiry is ready to send.",
      successBody: "For immediate delivery, open the pre-filled email in your mail app or send it straight via WhatsApp — we reply within 24 hours.",
      successMailBtn: "Open in email app",
      successWaBtn: "Send via WhatsApp"
    },
    footer: {
      desc: "Private holiday villa with pool and garden in the hills of Mijas, Costa del Sol. Direct booking with the owner.",
      licensePrefix: "Tourist license:",
      colVilla: "The Villa",
      colInfo: "Information",
      colContact: "Contact",
      locationLine: "Mijas, Málaga, Spain",
      directNote: "Direct booking · 0% platform commissions"
    },
    mobileBar: {
      aria: "Quick booking",
      price: (from) => `from ${from} € / night`,
      sub: "entire villa · 0% fees"
    },
    lightbox: {
      aria: "Photo gallery",
      close: "Close viewer",
      prev: "Previous photo",
      next: "Next photo"
    }
  },

  es: {
    locale: "es-ES",
    meta: {
      title: "Villa Vista Mijas — Villa privada con piscina en la Costa del Sol | Reserva directa",
      description: "Reserva directamente con el propietario nuestra soleada villa con piscina privada en Mijas, Costa del Sol. 4 dormitorios, 3 baños, hasta 8 huéspedes, 0% comisiones."
    },
    nav: {
      ariaMain: "Navegación principal",
      mobileAria: "Menú móvil",
      langAria: "Seleccionar idioma",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      language: "Idioma",
      about: "La Villa",
      interiors: "Interiores",
      gallery: "Galería",
      pricing: "Tarifas",
      location: "Ubicación",
      faq: "Preguntas",
      contact: "Contacto",
      cta: "Ver disponibilidad"
    },
    common: {
      whatsappDirect: "Escribir por WhatsApp",
      whatsappShort: "WhatsApp",
      perNight: "/ noche",
      fromPrefix: "desde",
      nightsUnit: (n) => (n === 1 ? "noche" : "noches"),
      guestsOption: (n) => (n === 1 ? "1 huésped" : `${n} huéspedes`),
      defaultWaHello: "¡Hola! Me gustaría consultar la disponibilidad de Villa Vista Mijas."
    },
    hero: {
      badge: "Reserva directa · 0% comisiones de portales",
      title: "Villa Vista <em>Mijas</em>",
      subtitle: "Soleada villa privada con piscina y jardín de palmeras en las colinas de la Costa del Sol. Cuatro dormitorios para hasta 8 huéspedes — alquiler directo con el propietario.",
      priceMeta: (from, minN) => `Desde <strong>${from} € / noche</strong> villa completa <span class="hero__price-sep">·</span> estancia mínima ${minN} noches <span class="hero__price-sep">·</span> limpieza final incluida`
    },
    calc: {
      checkIn: "Fecha de entrada",
      checkOut: "Fecha de salida",
      guests: "Huéspedes",
      submit: "Calcular precio y disponibilidad",
      quickAria: "Selección rápida de duración",
      quickLabel: "Duración rápida:",
      quickOption: (n) => `${n} ${I18N.es.common.nightsUnit(n)}`,
      errMissing: "Selecciona la fecha de entrada y la fecha de salida.",
      errOrder: "La fecha de salida debe ser posterior a la fecha de entrada.",
      errMinNights: (min, chosen) => `La estancia mínima es de ${min} noches (seleccionaste ${chosen}). Elige una estancia más larga.`,
      totalLabel: "Total villa completa",
      perPerson: (pp) => `solo ${pp} € / persona y noche`,
      breakdownHtml: (n, unit, rate, baseRate, guestsLabel) => {
        const oldPrice = baseRate ? `<del class="calc-rate-old">${baseRate} €</del> ` : "";
        return `${n} ${unit} × ${oldPrice}<strong class="calc-rate-new">${rate} €</strong> / noche · ${guestsLabel}`;
      },
      perkCleaning: "Limpieza final incluida",
      perkCancel: (days) => `Cancelación gratuita hasta ${days} días antes`,
      perkSavings: (pct, saved) => `Ahorras aprox. ${pct}% (~${saved} €) frente a Airbnb/Booking`,
      btnWhatsApp: "Enviar consulta por WhatsApp",
      btnEmail: "Consultar por formulario e-mail",
      btnShare: "Compartir con el grupo",
      shareTitle: "Villa Vista Mijas — presupuesto",
      shareText: ({ checkIn, checkOut, nights, unit, guestsLabel, total, perPerson }) =>
        `¡Mirad Villa Vista Mijas en la Costa del Sol!\n📅 ${checkIn} – ${checkOut} (${nights} ${unit})\n👥 ${guestsLabel}\n💶 Villa completa: ${total} € (solo ${perPerson} € / persona y noche)`,
      toastCopied: "Presupuesto y enlace copiados al portapapeles.",
      toastCopyFailed: "No se pudo copiar automáticamente.",
      waMessage: ({ checkIn, checkOut, nights, unit, guestsLabel, rate, total }) =>
        `¡Hola! Me gustaría consultar la disponibilidad de Villa Vista Mijas:\n• Fechas: ${checkIn} – ${checkOut} (${nights} ${unit})\n• Huéspedes: ${guestsLabel}\n• Precio calculado: ${total} € (${rate} € / noche, limpieza incluida)\n¿Están disponibles estas fechas?`,
      emailMessage: ({ checkIn, checkOut, nights, unit, guestsLabel, rate, total }) =>
        `Hola,\n\nme gustaría consultar la disponibilidad de Villa Vista Mijas del ${checkIn} al ${checkOut} (${nights} ${unit}) para ${guestsLabel}.\nEl importe calculado es de ${total} € (${rate} € / noche, limpieza final incluida).\n\nPor favor, confirmadme disponibilidad y condiciones.`
    },
    facts: {
      aria: "Datos clave de la villa",
      items: [
        { icon: "guests", text: `Hasta ${CONFIG.property.maxGuests} personas` },
        { icon: "bed",    text: `${CONFIG.property.bedrooms} dormitorios` },
        { icon: "bath",   text: `${CONFIG.property.bathrooms} baños` },
        { icon: "pool",   text: "Piscina privada" },
        { icon: "terrace",text: "Terraza cubierta" },
        { icon: "pin",    text: "Mijas, Costa del Sol" }
      ]
    },
    about: {
      eyebrow: "Refugio andaluz",
      title: "Tu casa privada en las colinas de <em>Mijas</em>",
      p1: "Villa Vista Mijas nació como nuestra casa familiar en Andalucía: un lugar pensado para desayunos sin prisa bajo los arcos de la terraza, tardes junto a la piscina privada y veladas cálidas iluminadas por lámparas de ratán.",
      p2: "Toda la vivienda y el jardín vallado con palmeras son de uso exclusivo para tu familia o grupo de amigos. Hemos cuidado cada detalle con materiales naturales, aire acondicionado en cada dormitorio y Wi-Fi rápido para descansar o teletrabajar con total comodidad.",
      quote: "«Queremos que te sientas como en casa desde el primer instante, sin bullicio de hotel y sin intermediarios.»",
      ctaCalc: "Calcular mi estancia",
      ctaWa: "Escribir al propietario por WhatsApp",
      openTerrace: "Ampliar foto de la terraza cubierta",
      openGarden: "Ampliar foto del jardín con piscina"
    },
    pillars: {
      eyebrow: "¿Por qué reservar directo?",
      title: "Directamente con el propietario — <em>mejor precio y confianza</em>",
      items: [
        {
          icon: "percent",
          title: "Ahorras ~15% en comisiones",
          desc: "Pagas únicamente la tarifa real de la villa completa, sin cargos de servicio añadidos por plataformas como Airbnb o Booking."
        },
        {
          icon: "chat",
          title: "Trato directo en menos de 24h",
          desc: "Hablas directamente con nosotros en español, inglés o polaco. Te aconsejamos sobre playas, alquiler de coche y restaurantes locales."
        },
        {
          icon: "shield",
          title: `Villa registrada (${CONFIG.licenseNumber})`,
          desc: "Vivienda con fines turísticos registrada legalmente en Andalucía. Confirmación por escrito y condiciones transparentes de fianza."
        }
      ]
    },
    interiors: {
      eyebrow: "Interiores de la villa",
      title: "Cuatro dormitorios <em>y tres baños</em>",
      lead: "Estancias luminosas vestidas con madera natural, lino y tonos arena. Dos dormitorios en la planta alta y dos en la planta baja ofrecen amplitud e intimidad para hasta 8 huéspedes.",
      tabsAria: "Filtrar interiores",
      tabAll: "Todos",
      tabBedrooms: "Dormitorios (4)",
      tabBathrooms: "Baños (3)",
      bedroomsHeading: "Dormitorios",
      bedroomsSub: "4 camas dobles · aire acondicionado en todas las habitaciones",
      bathroomsHeading: "Baños",
      bathroomsSub: "Toallas frescas, secador y detalles de bienvenida",
      angle1: "Vista 1",
      angle2: "Vista 2",
      openPhoto: "Ver foto en pantalla completa",
      bedrooms: [
        {
          id: "bed1",
          floor: "Planta alta",
          title: "Dormitorio 1",
          desc: "Amplia suite principal con gran cama de matrimonio, pared de listones de madera natural, Smart TV y salida directa a la terraza soleada.",
          tags: ["Cama doble grande", "Smart TV", "Salida a terraza", "Aire acondicionado"],
          photos: ["img/sypialnia1.jpg", "img/sypialnia1b.jpg"]
        },
        {
          id: "bed2",
          floor: "Planta alta",
          title: "Dormitorio 2",
          desc: "Acogedora habitación en tonos arena con cama doble de cabecero tapizado, sillón de lectura y puertas acristaladas hacia la terraza.",
          tags: ["Cama doble", "Rincón de lectura", "Puertas a terraza", "Aire acondicionado"],
          photos: ["img/sypialnia2.jpg"]
        },
        {
          id: "bed3",
          floor: "Planta baja",
          title: "Dormitorio 3",
          desc: "Luminoso dormitorio en planta baja con cama de matrimonio, papel pintado botánico de hojas de palma y acceso directo a la terraza.",
          tags: ["Cama doble", "Planta baja", "Salida a terraza", "Aire acondicionado"],
          photos: ["img/sypialnia3.jpg"]
        },
        {
          id: "bed4",
          floor: "Planta baja",
          title: "Dormitorio 4",
          desc: "Cómodo dormitorio en planta baja con cama doble, vestidor iluminado en madera cálida, sillón con reposapiés y baño justo al lado.",
          tags: ["Cama doble", "Vestidor iluminado", "Baño contiguo", "Ventilador y A/C"],
          photos: ["img/sypialnia4.jpg"]
        }
      ],
      bathrooms: [
        {
          id: "bath1",
          badge: "Baño 1",
          title: "Madera clara y detalles dorados",
          desc: "Lavabo con mueble suspendido de madera clara, espejo circular retroiluminado LED y luz natural exterior.",
          tags: ["Espejo LED", "Mueble de madera", "Ventana exterior"],
          photo: "img/lazienka1.jpg"
        },
        {
          id: "bath2",
          badge: "Baño 2",
          title: "Ducha walk-in y lavabo doble",
          desc: "Moderna ducha walk-in acristalada, mueble de doble seno y estanterías de madera equipadas con toallas.",
          tags: ["Ducha walk-in", "Lavabo doble", "Juego de toallas"],
          photo: "img/lazienka2.jpg"
        },
        {
          id: "bath3",
          badge: "Baño 3",
          title: "Bañera y ventana de arco",
          desc: "Baño relajante con bañera completa, característica ventana andaluza en arco y estantería de madera natural.",
          tags: ["Bañera", "Ventana de arco", "Estantería de madera"],
          photo: "img/lazienka3.jpg"
        }
      ]
    },
    gallery: {
      eyebrow: "Galería completa",
      title: "Descubre cada <em>rincón de la villa</em>",
      lead: "Haz clic en cualquier fotografía para abrir el visor a pantalla completa con teclado y gestos táctiles.",
      filtersAria: "Filtros de galería",
      filters: {
        all: "Todas",
        exterior: "Piscina y Exterior",
        bedrooms: "Dormitorios",
        bathrooms: "Baños"
      }
    },
    images: {
      dom: "Villa Vista Mijas — villa blanca con terrazas y piscina privada",
      taras: "Terraza cubierta con comedor exterior y zona de descanso",
      ogrod: "Jardín con piscina privada, palmeras y zona lounge bajo sombrilla",
      sypialnia1: "Dormitorio 1 (Planta alta) — cama doble y pared de listones de madera",
      sypialnia1b: "Dormitorio 1 (Planta alta) — zona Smart TV y salida a terraza",
      sypialnia2: "Dormitorio 2 (Planta alta) — cabecero tapizado y salida a terraza",
      sypialnia3: "Dormitorio 3 (Planta baja) — papel botánico de palmas y terraza",
      sypialnia4: "Dormitorio 4 (Planta baja) — vestidor iluminado y baño contiguo",
      lazienka1: "Baño 1 — mueble de madera clara y espejo circular iluminado",
      lazienka2: "Baño 2 — ducha walk-in y doble lavabo",
      lazienka3: "Baño 3 — bañera, ventana de arco y estantería de madera"
    },
    pricing: {
      eyebrow: "Tarifas y condiciones",
      title: "Precios claros <em>para toda la villa</em>",
      lead: "Sin cargos ocultos ni comisiones de plataformas. Cuanto más larga sea tu estancia en Andalucía, menor será la tarifa por noche.",
      bestBadge: "Mejor tarifa",
      perPersonMax: (pp, maxG) => `desde ${pp} € / pers. (para ${maxG} pers.)`,
      tierNotes: {
        t1: "Mínimo 5 noches · villa completa hasta 8 pers.",
        t2: "Ideal para una semana de vacaciones en la costa",
        t3: "Dos o tres semanas sin prisas en la Costa del Sol",
        t4: "Perfecto para teletrabajo y estancias de invierno"
      },
      tierLabels: {
        t1: "5–6 noches",
        t2: "7–13 noches",
        t3: "14–27 noches",
        t4: "28 noches o más"
      },
      terms: [
        { title: "Limpieza final incluida", desc: "Sin cargos extra de limpieza ni ropa de cama." },
        { title: `Fianza reembolsable ${CONFIG.booking.depositEur} €`, desc: "Devuelta íntegramente tras la revisión a la salida." },
        { title: `Cancelación gratuita hasta ${CONFIG.booking.freeCancelDays} días`, desc: `Cancela sin coste hasta ${CONFIG.booking.freeCancelDays} días antes de la llegada.` },
        { title: `Check-in desde las ${CONFIG.booking.checkInFrom}`, desc: `Licencia turística: ${CONFIG.licenseNumber}.` }
      ]
    },
    steps: {
      title: "Reserva en 4 pasos sencillos",
      ctaCalc: "Calcular estancia",
      ctaContact: "Hacer una consulta",
      items: [
        { title: "Elige fechas y calcula el precio", desc: "Introduce entrada, salida y huéspedes en la calculadora para conocer el importe total al instante." },
        { title: "Envía tu consulta por WhatsApp o e-mail", desc: "Confirmamos disponibilidad personalmente en menos de 24 horas y pre-bloqueamos tus fechas." },
        { title: "Señal y confirmación de reserva", desc: "Recibirás las condiciones claras y los datos bancarios para abonar la señal." },
        { title: `Llegada desde las ${CONFIG.booking.checkInFrom} y a disfrutar`, desc: "Antes de viajar te enviamos la ubicación exacta, instrucciones de entrada y nuestra guía local." }
      ]
    },
    amenities: {
      eyebrow: "Equipamiento y confort",
      title: "Todo listo <em>para tus vacaciones</em>",
      items: [
        { icon: "ac",      title: "Aire acondicionado en cada dormitorio", desc: "Control individual para un descanso perfecto" },
        { icon: "wifi",    title: "Wi-Fi rápido y Smart TV", desc: "Conexión estable ideal para teletrabajo y ocio" },
        { icon: "kitchen", title: "Cocina totalmente equipada", desc: "Lavavajillas, cafetera, horno y menaje completo" },
        { icon: "grill",   title: "Barbacoa y comedor exterior", desc: "Mesa cubierta en terraza para cenas al aire libre" },
        { icon: "parking", title: "Parking privado tras portón", desc: "Estacionamiento seguro dentro de la parcela" },
        { icon: "towels",  title: "Ropa de cama y toallas", desc: "Incluye toallas grandes de piscina para todos" },
        { icon: "washer",  title: "Lavadora con detergente", desc: "Comodidad total para familias y estancias largas" },
        { icon: "fan",     title: "Ventiladores de techo", desc: "Brisa suave para las cálidas noches mediterráneas" },
        { icon: "lounge",  title: "Zona lounge bajo sombrilla", desc: "Sofás exteriores y tumbonas junto a la piscina" },
        { icon: "sparkle", title: "Limpieza final incluida", desc: "Ya incluida en todas las tarifas por noche" }
      ]
    },
    location: {
      eyebrow: "Ubicación",
      title: "Colinas de Mijas, <em>Costa del Sol</em>",
      lead: "Un entorno tranquilo y soleado con rápido acceso a las playas de Fuengirola, al pintoresco pueblo blanco de Mijas Pueblo y al aeropuerto de Málaga.",
      driveNote: "Tiempos aproximados en coche. Haz clic en un destino para localizarlo en el mapa.",
      distancesTitle: "Tiempos en coche",
      backToVilla: "Volver a la villa",
      openMaps: "Abrir zona en Google Maps",
      mapAria: "Mapa interactivo de la ubicación de Villa Vista Mijas",
      fallbackTitle: "Villa Vista Mijas · Costa del Sol",
      fallbackDesc: "Colinas de Mijas (36.5959° N, 4.6372° W) — a aprox. 10 min de la playa de Fuengirola y 25 min del aeropuerto de Málaga.",
      villaPopupSub: "Colinas de Mijas · villa privada con piscina",
      drivePrefix: "aprox.",
      minUnit: "min",
      landmarks: {
        fuengirola: { name: "Playa de Fuengirola", note: "Amplias playas de arena y paseo marítimo" },
        mijasPueblo: { name: "Mijas Pueblo", note: "Encantador pueblo blanco andaluz con miradores" },
        airport: { name: "Aeropuerto de Málaga (AGP)", note: "Acceso rápido directo por autovía AP-7 / A-7" },
        marbella: { name: "Marbella", note: "Casco antiguo, Puerto Banús y clubes de playa" },
        malaga: { name: "Centro de Málaga", note: "Museo Picasso, Alcazaba y gastronomía local" }
      }
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Todo lo que conviene saber <em>antes de llegar</em>",
      lead: "Respuestas claras a las dudas más habituales de los huéspedes que reservan Villa Vista Mijas.",
      items: [
        {
          q: "¿Qué incluye el precio y existen costes ocultos?",
          a: "El precio de la calculadora incluye el uso exclusivo de toda la villa (hasta 8 personas), limpieza final, ropa de cama, toallas de baño y piscina, aire acondicionado, Wi-Fi rápido y aparcamiento privado. No cobramos comisiones de plataforma ni tasas ocultas."
        },
        {
          q: `¿Cómo funcionan la señal de reserva y la fianza de ${CONFIG.booking.depositEur} €?`,
          a: `Una vez confirmada la disponibilidad, enviamos los datos para el pago de la señal y el resto se abona antes de la llegada. La fianza reembolsable de ${CONFIG.booking.depositEur} € se devuelve íntegramente tras comprobar la vivienda al finalizar la estancia.`
        },
        {
          q: "¿La piscina es 100% privada e incluye toallas de piscina?",
          a: "Sí: la piscina, las tumbonas y todo el jardín vallado con zona lounge son de uso totalmente privado para vuestro grupo. Además dejamos toallas de piscina frescas preparadas para cada huésped."
        },
        {
          q: "¿Cómo llegar desde el aeropuerto de Málaga y dónde aparcar?",
          a: "El aeropuerto de Málaga (AGP) está a unos 25 minutos en coche por autovía. Recomendamos alquilar coche para recorrer la Costa del Sol con libertad; la villa dispone de aparcamiento privado dentro de la parcela con portón."
        },
        {
          q: "¿El Wi-Fi es suficientemente rápido para teletrabajar?",
          a: "Sí, contamos con conexión Wi-Fi rápida y estable con buena cobertura tanto en el interior como en la terraza cubierta, ideal para estancias de 2 a 4 semanas combinando trabajo y sol."
        },
        {
          q: "¿Cuáles son los horarios de check-in y check-out?",
          a: `La entrada habitual es a partir de las ${CONFIG.booking.checkInFrom} y la salida hasta las ${CONFIG.booking.checkOutUntil}. Siempre que el calendario lo permita, adaptamos los horarios a vuestro vuelo sin coste adicional.`
        },
        {
          q: "¿Es adecuada para familias con niños y cuál es la política de cancelación?",
          a: `Es ideal para familias: contar con dos dormitorios en planta baja y dos en planta alta facilita viajar con niños o abuelos, y el jardín está completamente cerrado. Ofrecemos cancelación gratuita hasta ${CONFIG.booking.freeCancelDays} días antes de la llegada.`
        }
      ]
    },
    closing: {
      title: "Tus vacaciones bajo el <em>sol de Andalucía</em> te esperan",
      subtitle: "Calcula el precio de tus fechas en segundos y reserva directamente con el propietario, sin comisiones.",
      ctaCalc: "Calcular precio y disponibilidad"
    },
    contact: {
      eyebrow: "Contacto directo",
      title: "Consulta fechas <em>sin compromiso</em>",
      lead: "Escríbenos por WhatsApp o envía el formulario. Respondemos personalmente en un máximo de 24 horas confirmando disponibilidad.",
      waLabel: "WhatsApp (respuesta más rápida)",
      emailLabel: "E-mail directo al propietario",
      metaHtml: `<div><strong>Ubicación:</strong> Mijas, Costa del Sol, España</div>
                 <div><strong>Licencia turística:</strong> ${CONFIG.licenseNumber}</div>
                 <div><strong>Tiempo de respuesta:</strong> habitualmente en pocas horas (máx. 24h)</div>`
    },
    form: {
      prefillNotice: "Los detalles de tu estancia desde la calculadora se han añadido al mensaje.",
      name: "Nombre y apellidos *",
      namePh: "Carlos García",
      email: "Correo electrónico *",
      emailPh: "carlos@example.com",
      phone: "Teléfono / WhatsApp (opcional)",
      phonePh: "+34 600 000 000",
      dates: "Fechas previstas y huéspedes",
      datesPh: "ej. 12–19 de julio, 6 huéspedes",
      message: "Mensaje *",
      messagePh: "Indícanos las fechas que te interesan o cualquier duda sobre la villa...",
      privacy: "Esta consulta no supone una reserva vinculante. Tus datos solo se usan para responderte.",
      submit: "Enviar consulta",
      submitting: "Enviando...",
      errName: "Introduce tu nombre y apellidos.",
      errEmail: "Introduce un correo electrónico válido.",
      errMessage: "Escribe un breve mensaje (mínimo 10 caracteres).",
      sentTitle: "¡Consulta enviada!",
      sentBody: "¡Gracias! Hemos recibido tu consulta y responderemos personalmente en un máximo de 24 horas.",
      sendErrorTitle: "No se pudo enviar automáticamente",
      sendErrorBody: "Hubo un error de conexión. Puedes enviar tu mensaje ya preparado por correo o WhatsApp:",
      successTitle: "¡Gracias! Tu consulta está lista para enviarse.",
      successBody: "Para un envío inmediato, puedes abrir el mensaje ya preparado en tu app de correo o enviarlo directamente por WhatsApp — respondemos en 24h.",
      successMailBtn: "Abrir en app de correo",
      successWaBtn: "Enviar por WhatsApp"
    },
    footer: {
      desc: "Villa vacacional privada con piscina y jardín en las colinas de Mijas, Costa del Sol. Alquiler directo con el propietario.",
      licensePrefix: "Licencia turística:",
      colVilla: "La Villa",
      colInfo: "Información",
      colContact: "Contacto",
      locationLine: "Mijas, Málaga, España",
      directNote: "Reserva directa · 0% comisiones de portales"
    },
    mobileBar: {
      aria: "Reserva rápida",
      price: (from) => `desde ${from} € / noche`,
      sub: "villa completa · 0% comisiones"
    },
    lightbox: {
      aria: "Galería de fotos",
      close: "Cerrar visor",
      prev: "Foto anterior",
      next: "Foto siguiente"
    }
  }
};

/* ==========================================================================
   MINIMALIST SVG ICONS LIBRARY
   ========================================================================== */
const ICONS = {
  guests: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M16 11a3 3 0 1 0 0-6"/><path d="M17 14c2.4.4 4 2.5 4 6"/>',
  bed: '<path d="M3 18V7"/><path d="M3 13h18v5"/><path d="M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',
  bath: '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 19l-1 2"/><path d="M17 19l1 2"/>',
  pool: '<path d="M2 18c2 1.3 4 1.3 6 0s4-1.3 6 0 4 1.3 6 0"/><path d="M2 14c2 1.3 4 1.3 6 0s4-1.3 6 0 4 1.3 6 0"/><path d="M8 11V5a2 2 0 0 1 4 0"/><path d="M14 11V5a2 2 0 0 1 4 0"/><path d="M8 8h6"/>',
  terrace: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.93 19.07l1.41-1.41"/><path d="M17.66 6.34l1.41-1.41"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  percent: '<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  ac: '<path d="M12 3v18"/><path d="M4.2 7.5l15.6 9"/><path d="M19.8 7.5L4.2 16.5"/><circle cx="12" cy="12" r="2"/>',
  wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="19.5" r="1"/>',
  kitchen: '<path d="M4 3v7a3 3 0 0 0 6 0V3"/><path d="M7 3v18"/><path d="M17 3v18"/><path d="M17 3a4 4 0 0 1 4 4v5h-4"/>',
  grill: '<path d="M4 11h16"/><path d="M6 11a6 6 0 0 0 12 0"/><path d="M9 17l-2 4"/><path d="M15 17l2 4"/><path d="M9 7c0-1.5 1-2 1-3"/><path d="M14 7c0-1.5 1-2 1-3"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
  towels: '<rect x="5" y="4" width="14" height="16" rx="2"/><line x1="5" y1="9" x2="19" y2="9"/><line x1="5" y1="15" x2="19" y2="15"/>',
  washer: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><line x1="8" y1="6.5" x2="10" y2="6.5"/><circle cx="16" cy="6.5" r="0.8"/>',
  fan: '<circle cx="12" cy="12" r="2"/><path d="M12 10C12 6 15 4 17 6s0 5-3 6"/><path d="M14 12c4 0 6 3 4 5s-5 0-6-3"/><path d="M12 14c0 4-3 6-5 4s0-5 3-6"/><path d="M10 12c-4 0-6-3-4-5s5 0 6 3"/>',
  lounge: '<path d="M12 3a9 9 0 0 0-9 9h18a9 9 0 0 0-9-9z"/><line x1="12" y1="12" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
  wa: '<path fill="currentColor" stroke="none" d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.65a11.9 11.9 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.34 11.93-11.92 0-3.18-1.24-6.17-3.48-8.42Zm-8.46 18.32h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.89 9.89 0 0 1-1.52-5.26c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.85 9.85 0 0 1 2.9 7c0 5.46-4.45 9.88-9.91 9.88Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/>'
};

/* ==========================================================================
   APPLICATION STATE & INITIALIZATION
   ========================================================================== */
(function initVillaVista() {
  const STORAGE_KEY = "vvm_lang";

  const state = {
    lang: getInitialLang(),
    galleryFilter: "all",
    interiorTab: "all",
    bed1Angle: 0,
    calcState: null,      // Stores last calculation (valid or error) so language switch updates live
    lightboxList: [],
    lightboxIndex: 0,
    openFaqIndex: 0,
    activeLandmarkId: null
  };

  let mapInstance = null;
  let villaMarker = null;
  const landmarkMarkers = {};

  function getInitialLang() {
    try {
      const qLang = new URLSearchParams(window.location.search).get("lang");
      if (qLang) {
        const normalized = qLang.trim().toLowerCase();
        if (I18N[normalized]) return normalized;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && I18N[saved]) return saved;
    } catch (_) { /* ignore storage restrictions */ }
    return "pl";
  }

  function t(path) {
    const parts = path.split(".");
    let cur = I18N[state.lang];
    for (const p of parts) {
      if (cur == null) return "";
      cur = cur[p];
    }
    return cur;
  }

  function cleanPhone(num) {
    return String(num).replace(/[^\d]/g, "");
  }

  function buildWhatsAppUrl(message) {
    const phone = cleanPhone(CONFIG.contact.whatsappNumber);
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function formatNumber(n) {
    return Number(n).toLocaleString(t("locale"));
  }

  function formatDateDisplay(isoDate) {
    if (!isoDate) return "";
    const [y, m, d] = isoDate.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(t("locale"), { day: "numeric", month: "short", year: "numeric" });
  }

  function getLowestNightlyRate() {
    return Math.min(...CONFIG.booking.pricingTiers.map((tier) => tier.priceEur));
  }

  function getTierForNights(nights) {
    for (const tier of CONFIG.booking.pricingTiers) {
      if (nights >= tier.minNights && (tier.maxNights === null || nights <= tier.maxNights)) {
        return tier;
      }
    }
    return CONFIG.booking.pricingTiers[0];
  }

  /* ------------------------------------------------------------------------
     Static & Attribute Translations
     ------------------------------------------------------------------------ */
  function applyStaticTranslations() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.title = dict.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", dict.meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", dict.meta.description);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", dict.meta.title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", dict.meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const val = t(el.dataset.i18nAria);
      if (typeof val === "string") el.setAttribute("aria-label", val);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const val = t(el.dataset.i18nAlt);
      if (typeof val === "string") el.setAttribute("alt", val);
    });

    // Sync language buttons everywhere (desktop + mobile drawer)
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === state.lang ? "true" : "false");
    });

    // Contact links & dynamic brand/pricing meta
    const fromRate = getLowestNightlyRate();
    const defaultWa = buildWhatsAppUrl(dict.common.defaultWaHello);
    const mailHref = `mailto:${CONFIG.contact.email}`;

    ["drawerWaLink", "aboutWaLink", "closingWaLink", "contactWaCard", "floatWaLink", "mobileBarWa", "footerWaLink"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = defaultWa;
    });

    const contactWaNumber = document.getElementById("contactWaNumber");
    if (contactWaNumber) contactWaNumber.textContent = CONFIG.contact.whatsappDisplay;

    const footerWaLink = document.getElementById("footerWaLink");
    if (footerWaLink) footerWaLink.textContent = `WhatsApp: ${CONFIG.contact.whatsappDisplay}`;

    const contactEmailCard = document.getElementById("contactEmailCard");
    if (contactEmailCard) contactEmailCard.href = mailHref;

    const contactEmailText = document.getElementById("contactEmailText");
    if (contactEmailText) contactEmailText.textContent = CONFIG.contact.email;

    const footerEmailLink = document.getElementById("footerEmailLink");
    if (footerEmailLink) {
      footerEmailLink.href = mailHref;
      footerEmailLink.textContent = CONFIG.contact.email;
    }

    const contactMeta = document.getElementById("contactMeta");
    if (contactMeta) contactMeta.innerHTML = dict.contact.metaHtml;

    const footerLicense = document.getElementById("footerLicense");
    if (footerLicense) footerLicense.textContent = `${dict.footer.licensePrefix} ${CONFIG.licenseNumber}`;

    const heroPriceMeta = document.getElementById("heroPriceMeta");
    if (heroPriceMeta) heroPriceMeta.innerHTML = dict.hero.priceMeta(fromRate, CONFIG.booking.minNights);

    const mobileBarPrice = document.getElementById("mobileBarPrice");
    if (mobileBarPrice) mobileBarPrice.textContent = dict.mobileBar.price(fromRate);

    const gmUrl = `https://www.google.com/maps/search/?api=1&query=${CONFIG.map.villaCoords[0]},${CONFIG.map.villaCoords[1]}`;
    ["googleMapsLink", "googleMapsFallbackLink"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = gmUrl;
    });
  }

  /* ------------------------------------------------------------------------
     Render Dynamic Sections
     ------------------------------------------------------------------------ */
  function renderGuestsSelect() {
    const select = document.getElementById("calcGuests");
    if (!select) return;
    const prevValue = Number(select.value) || 4;
    const optFn = I18N[state.lang].common.guestsOption;
    let html = "";
    for (let i = 1; i <= CONFIG.property.maxGuests; i++) {
      html += `<option value="${i}"${i === prevValue ? " selected" : ""}>${optFn(i)}</option>`;
    }
    select.innerHTML = html;
  }

  function renderFacts() {
    const list = document.getElementById("factsList");
    if (!list) return;
    const items = I18N[state.lang].facts.items;
    list.innerHTML = items.map((item) => `
      <li class="facts-item">
        <span class="facts-item__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">${ICONS[item.icon]}</svg>
        </span>
        <span>${item.text}</span>
      </li>
    `).join("");
  }

  function renderPillars() {
    const grid = document.getElementById("pillarsGrid");
    if (!grid) return;
    const items = I18N[state.lang].pillars.items;
    grid.innerHTML = items.map((item, i) => `
      <article class="pillar-card" style="--card-i:${i}">
        <div class="pillar-card__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">${ICONS[item.icon]}</svg>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `).join("");
  }

  function getFocalPoint(src) {
    const found = CONFIG.gallery.find((g) => g.src === src);
    return found ? found.objectPosition : "center center";
  }

  function renderInteriors() {
    const dict = I18N[state.lang];
    const bedGrid = document.getElementById("bedroomsGrid");
    const bathGrid = document.getElementById("bathroomsGrid");

    if (bedGrid) {
      bedGrid.innerHTML = dict.interiors.bedrooms.map((room, i) => {
        const isMulti = room.photos.length > 1;
        const activeIdx = isMulti ? state.bed1Angle : 0;
        const activeSrc = room.photos[activeIdx];
        const imgMarkup = isMulti
          ? room.photos.map((photoSrc, pIdx) => {
              const imgKey = photoSrc.replace("img/", "").replace(".jpg", "");
              const altText = dict.images[imgKey] || room.title;
              return `<img class="room-card__img room-card__img--slide${pIdx === activeIdx ? " is-active" : ""}" data-slide-index="${pIdx}" src="${photoSrc}" alt="${altText}" style="object-position:${getFocalPoint(photoSrc)}" loading="lazy">`;
            }).join("")
          : (() => {
              const imgKey = activeSrc.replace("img/", "").replace(".jpg", "");
              const altText = dict.images[imgKey] || room.title;
              return `<img class="room-card__img" src="${activeSrc}" alt="${altText}" style="object-position:${getFocalPoint(activeSrc)}" loading="lazy">`;
            })();

        return `
          <article class="room-card" style="--card-i:${i}" data-room-id="${room.id}">
            <div class="room-card__media">
              <button type="button" class="room-card__img-btn" data-lightbox-src="${activeSrc}" aria-label="${dict.interiors.openPhoto}: ${room.title}">
                ${imgMarkup}
              </button>
              <span class="room-card__floor">${room.floor}</span>
              <span class="room-card__zoom-hint" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${ICONS.zoom}</svg>
              </span>
              ${isMulti ? `
                <div class="angle-switcher">
                  <div class="angle-pill" role="group" aria-label="${room.title}">
                    <button type="button" class="angle-btn" data-angle="0" aria-pressed="${activeIdx === 0 ? "true" : "false"}">${dict.interiors.angle1}</button>
                    <button type="button" class="angle-btn" data-angle="1" aria-pressed="${activeIdx === 1 ? "true" : "false"}">${dict.interiors.angle2}</button>
                  </div>
                  <span class="angle-counter">${activeIdx + 1} / ${room.photos.length}</span>
                </div>
              ` : ""}
            </div>
            <div class="room-card__body">
              <h4>${room.title}</h4>
              <p>${room.desc}</p>
              <ul class="room-tags">
                ${room.tags.map((tag) => `<li>${tag}</li>`).join("")}
              </ul>
            </div>
          </article>
        `;
      }).join("");
    }

    if (bathGrid) {
      bathGrid.innerHTML = dict.interiors.bathrooms.map((bath, i) => {
        const imgKey = bath.photo.replace("img/", "").replace(".jpg", "");
        const altText = dict.images[imgKey] || bath.title;
        return `
          <article class="room-card" style="--card-i:${i}">
            <div class="room-card__media">
              <button type="button" class="room-card__img-btn" data-lightbox-src="${bath.photo}" aria-label="${dict.interiors.openPhoto}: ${bath.badge}">
                <img class="room-card__img" src="${bath.photo}" alt="${altText}" style="object-position:${getFocalPoint(bath.photo)}" loading="lazy">
              </button>
              <span class="room-card__floor">${bath.badge}</span>
              <span class="room-card__zoom-hint" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${ICONS.zoom}</svg>
              </span>
            </div>
            <div class="room-card__body">
              <h4>${bath.title}</h4>
              <p>${bath.desc}</p>
              <ul class="room-tags">
                ${bath.tags.map((tag) => `<li>${tag}</li>`).join("")}
              </ul>
            </div>
          </article>
        `;
      }).join("");
    }

    applyInteriorTab();
  }

  function applyInteriorTab() {
    const bedGroup = document.getElementById("bedroomsGroup");
    const bathGroup = document.getElementById("bathroomsGroup");
    document.querySelectorAll("[data-interior-tab]").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.dataset.interiorTab === state.interiorTab ? "true" : "false");
    });
    if (bedGroup) bedGroup.hidden = state.interiorTab === "bathrooms";
    if (bathGroup) bathGroup.hidden = state.interiorTab === "bedrooms";
  }

  function switchBedroomAngle(card, nextAngle) {
    if (!card) return;
    const slides = card.querySelectorAll(".room-card__img--slide");
    if (!slides.length) return;

    const clamped = Math.max(0, Math.min(nextAngle, slides.length - 1));
    state.bed1Angle = clamped;

    slides.forEach((img, idx) => {
      img.classList.toggle("is-active", idx === clamped);
    });

    const activeSlide = slides[clamped];
    const triggerBtn = card.querySelector(".room-card__img-btn");
    if (triggerBtn && activeSlide) {
      triggerBtn.dataset.lightboxSrc = activeSlide.getAttribute("src");
    }

    card.querySelectorAll(".angle-btn[data-angle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", Number(btn.dataset.angle) === clamped ? "true" : "false");
    });

    const counter = card.querySelector(".angle-counter");
    if (counter) {
      counter.textContent = `${clamped + 1} / ${slides.length}`;
    }
  }

  let gallerySwitchTimer = null;

  function renderGallery(animate = false) {
    const dict = I18N[state.lang];
    const filtersWrap = document.getElementById("galleryFilters");
    const grid = document.getElementById("galleryGrid");

    const counts = {
      all: CONFIG.gallery.length,
      exterior: CONFIG.gallery.filter((i) => i.category === "exterior").length,
      bedrooms: CONFIG.gallery.filter((i) => i.category === "bedrooms").length,
      bathrooms: CONFIG.gallery.filter((i) => i.category === "bathrooms").length
    };

    if (filtersWrap) {
      filtersWrap.innerHTML = ["all", "exterior", "bedrooms", "bathrooms"].map((cat) => `
        <button type="button" class="filter-btn" data-gallery-filter="${cat}" aria-pressed="${state.galleryFilter === cat ? "true" : "false"}">
          ${dict.gallery.filters[cat]} (${counts[cat]})
        </button>
      `).join("");
    }

    if (!grid) return;

    const paintItems = (withEnter) => {
      grid.dataset.filter = state.galleryFilter;
      const visible = state.galleryFilter === "all"
        ? CONFIG.gallery
        : CONFIG.gallery.filter((item) => item.category === state.galleryFilter);

      grid.innerHTML = visible.map((item, idx) => {
        const caption = dict.images[item.key] || "";
        const tag = dict.gallery.filters[item.category] || "";
        const enterCls = withEnter ? " is-entering" : "";
        return `
          <button type="button" class="gal-item${enterCls}" style="--stagger:${idx}" data-gallery-index="${idx}" data-lightbox-src="${item.src}" aria-label="${caption}">
            <img src="${item.src}" alt="${caption}" style="object-position:${item.objectPosition}" loading="lazy">
            <span class="gal-item__overlay">
              <span class="gal-item__caption">${caption}</span>
              <span class="gal-item__tag">${tag}</span>
            </span>
          </button>
        `;
      }).join("");
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && !reduceMotion) {
      clearTimeout(gallerySwitchTimer);
      grid.classList.add("is-switching");
      gallerySwitchTimer = setTimeout(() => {
        paintItems(true);
        requestAnimationFrame(() => {
          grid.classList.remove("is-switching");
        });
      }, 150);
    } else {
      grid.classList.remove("is-switching");
      paintItems(false);
    }
  }

  function renderPricingAndAmenities() {
    const dict = I18N[state.lang];
    const tiersGrid = document.getElementById("tiersGrid");
    const termsCard = document.getElementById("termsCard");
    const stepsList = document.getElementById("stepsList");
    const amenitiesGrid = document.getElementById("amenitiesGrid");

    if (tiersGrid) {
      tiersGrid.innerHTML = CONFIG.booking.pricingTiers.map((tier, i) => {
        const perPersonMax = Math.round(tier.priceEur / CONFIG.property.maxGuests);
        return `
        <button type="button" class="tier-card${tier.featured ? " tier-card--featured" : ""}" style="--card-i:${i}" data-tier-nights="${tier.minNights}">
          ${tier.featured ? `<span class="tier-card__badge">${dict.pricing.bestBadge}</span>` : ""}
          <span class="tier-card__nights">${dict.pricing.tierLabels[tier.id]}</span>
          <div class="tier-card__price">${tier.priceEur} € <small>${dict.common.perNight}</small></div>
          <span class="tier-card__per-person">${dict.pricing.perPersonMax(formatNumber(perPersonMax), CONFIG.property.maxGuests)}</span>
          <span class="tier-card__note">${dict.pricing.tierNotes[tier.id]}</span>
        </button>`;
      }).join("");
    }

    if (termsCard) {
      termsCard.innerHTML = dict.pricing.terms.map((term) => `
        <div class="term-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.check}</svg>
          <div>
            <strong>${term.title}</strong>
            <span>${term.desc}</span>
          </div>
        </div>
      `).join("");
    }

    if (stepsList) {
      stepsList.innerHTML = dict.steps.items.map((step, i) => `
        <li>
          <span class="step-num">${i + 1}</span>
          <div>
            <span class="step-title">${step.title}</span>
            <span class="step-desc">${step.desc}</span>
          </div>
        </li>
      `).join("");
    }

    if (amenitiesGrid) {
      amenitiesGrid.innerHTML = dict.amenities.items.map((item, i) => `
        <article class="amenity-card" style="--card-i:${i}">
          <span class="amenity-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">${ICONS[item.icon]}</svg>
          </span>
          <b>${item.title}</b>
          <span>${item.desc}</span>
        </article>
      `).join("");
    }
  }

  function renderDistances() {
    const dict = I18N[state.lang].location;
    const list = document.getElementById("distancesList");
    if (!list) return;

    list.innerHTML = CONFIG.map.landmarks.map((lm) => {
      const info = dict.landmarks[lm.id];
      const active = state.activeLandmarkId === lm.id ? " is-active" : "";
      return `
        <li>
          <button type="button" class="dist-btn${active}" data-landmark-id="${lm.id}">
            <span class="dist-btn__place">
              <span class="dist-btn__dot" aria-hidden="true"></span>
              <span>${info.name}</span>
            </span>
            <span class="dist-btn__time">${dict.drivePrefix} ${lm.driveMin} ${dict.minUnit}</span>
          </button>
        </li>
      `;
    }).join("");
  }

  function toggleFaqItem(clickedIdx) {
    const list = document.getElementById("faqList");
    if (!list) return;
    const nextOpen = state.openFaqIndex === clickedIdx ? -1 : clickedIdx;
    state.openFaqIndex = nextOpen;

    list.querySelectorAll(".faq-item").forEach((item) => {
      const btn = item.querySelector("[data-faq-index]");
      if (!btn) return;
      const itemIdx = Number(btn.dataset.faqIndex);
      const isOpen = itemIdx === nextOpen;
      item.classList.toggle("is-open", isOpen);
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  function renderFaq() {
    const list = document.getElementById("faqList");
    if (!list) return;
    const items = I18N[state.lang].faq.items;
    list.innerHTML = items.map((item, i) => {
      const isOpen = state.openFaqIndex === i;
      return `
        <article class="faq-item${isOpen ? " is-open" : ""}">
          <button type="button" class="faq-q" data-faq-index="${i}" aria-expanded="${isOpen ? "true" : "false"}">
            <span>${item.q}</span>
            <span class="faq-q__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </span>
          </button>
          <div class="faq-a-wrap">
            <div class="faq-a">
              <p>${item.a}</p>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  /* ------------------------------------------------------------------------
     Stay Calculator Logic (Live recalculation, quick pills, per-person, share)
     ------------------------------------------------------------------------ */
  const QUICK_NIGHTS = [5, 7, 14, 28];
  let toastTimer = null;

  function toIsoDate(dt) {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getSelectedNights() {
    const dIn = document.getElementById("calcCheckIn");
    const dOut = document.getElementById("calcCheckOut");
    if (!dIn || !dOut || !dIn.value || !dOut.value) return null;
    const start = new Date(dIn.value + "T00:00:00");
    const end = new Date(dOut.value + "T00:00:00");
    return Math.round((end - start) / 864e5);
  }

  function renderCalcQuickPills() {
    const wrap = document.getElementById("calcQuick");
    if (!wrap) return;
    const dict = I18N[state.lang].calc;
    const currentNights = getSelectedNights();

    wrap.innerHTML = `<span class="calc-quick__label">${dict.quickLabel}</span>` +
      QUICK_NIGHTS.map((n) => `
        <button type="button" class="calc-quick__btn" data-quick-nights="${n}" aria-pressed="${currentNights === n ? "true" : "false"}">
          ${dict.quickOption(n)}
        </button>
      `).join("");
  }

  function syncQuickPills() {
    const currentNights = getSelectedNights();
    document.querySelectorAll("[data-quick-nights]").forEach((btn) => {
      btn.setAttribute("aria-pressed", Number(btn.dataset.quickNights) === currentNights ? "true" : "false");
    });
  }

  function applyQuickNights(nights) {
    const dIn = document.getElementById("calcCheckIn");
    const dOut = document.getElementById("calcCheckOut");
    if (!dIn || !dOut) return;

    if (!dIn.value) {
      const defIn = new Date();
      defIn.setDate(defIn.getDate() + 14);
      dIn.value = toIsoDate(defIn);
    }

    const start = new Date(dIn.value + "T00:00:00");
    const end = new Date(start);
    end.setDate(end.getDate() + nights);
    dOut.min = dIn.value;
    dOut.value = toIsoDate(end);

    syncQuickPills();
    calculateAndRender();
  }

  function showToast(message) {
    const el = document.getElementById("appToast");
    if (!el) return;
    clearTimeout(toastTimer);
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.check}</svg><span>${message}</span>`;
    el.classList.add("is-visible");
    el.setAttribute("aria-hidden", "false");
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
      el.setAttribute("aria-hidden", "true");
    }, 3200);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) { /* fall through to textarea fallback */ }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0;";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function buildSmartShareUrl() {
    const url = new URL(window.location.href);
    const cs = state.calcState;
    if (cs && !cs.error && cs.checkIn && cs.checkOut) {
      url.searchParams.set("in", cs.checkIn);
      url.searchParams.set("out", cs.checkOut);
      url.searchParams.set("g", String(cs.guests));
      url.searchParams.set("lang", state.lang);
    }
    url.hash = "kalkulator";
    return url.toString();
  }

  async function shareQuote(payload) {
    const dict = I18N[state.lang].calc;
    const shareUrl = buildSmartShareUrl();
    const shareText = dict.shareText(payload);
    const isMobile = window.matchMedia("(max-width: 900px) and (pointer: coarse)").matches ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: dict.shareTitle, text: shareText, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    const copied = await copyToClipboard(`${shareText}\n${shareUrl}`);
    showToast(copied ? dict.toastCopied : dict.toastCopyFailed);
  }

  function calculateAndRender() {
    const dIn = document.getElementById("calcCheckIn");
    const dOut = document.getElementById("calcCheckOut");
    const guestsSel = document.getElementById("calcGuests");
    if (!dIn || !dOut || !guestsSel) return;

    if (!dIn.value || !dOut.value) {
      state.calcState = { error: "missing" };
      renderCalcResult();
      return;
    }

    const start = new Date(dIn.value + "T00:00:00");
    const end = new Date(dOut.value + "T00:00:00");
    const nights = Math.round((end - start) / 864e5);

    if (nights <= 0) {
      state.calcState = { error: "order" };
      renderCalcResult();
      return;
    }

    if (nights < CONFIG.booking.minNights) {
      state.calcState = { error: "minNights", nights };
      renderCalcResult();
      return;
    }

    state.calcState = {
      error: null,
      checkIn: dIn.value,
      checkOut: dOut.value,
      nights,
      guests: Number(guestsSel.value) || 4
    };
    renderCalcResult();
  }

  function initCalculatorDates() {
    const dIn = document.getElementById("calcCheckIn");
    const dOut = document.getElementById("calcCheckOut");
    const guestsSel = document.getElementById("calcGuests");
    if (!dIn || !dOut) return;

    const now = new Date();
    const todayIso = toIsoDate(now);
    dIn.min = todayIso;
    dOut.min = todayIso;

    // Set friendly default upcoming 7-night window (+14 to +21 days) so users can test in 1 click
    const defIn = new Date(now);
    defIn.setDate(defIn.getDate() + 14);
    const defOut = new Date(defIn);
    defOut.setDate(defOut.getDate() + 7);
    dIn.value = toIsoDate(defIn);
    dOut.value = toIsoDate(defOut);
    dOut.min = dIn.value;

    dIn.addEventListener("change", () => {
      if (!dIn.value) {
        syncQuickPills();
        if (state.calcState) calculateAndRender();
        return;
      }
      dOut.min = dIn.value;
      const inDt = new Date(dIn.value + "T00:00:00");
      const outDt = dOut.value ? new Date(dOut.value + "T00:00:00") : null;
      if (!outDt || (outDt - inDt) / 864e5 < CONFIG.booking.minNights) {
        const suggested = new Date(inDt);
        suggested.setDate(suggested.getDate() + 7);
        dOut.value = toIsoDate(suggested);
      }
      syncQuickPills();
      if (state.calcState) calculateAndRender();
    });

    dOut.addEventListener("change", () => {
      syncQuickPills();
      if (state.calcState) calculateAndRender();
    });

    if (guestsSel) {
      guestsSel.addEventListener("change", () => {
        if (state.calcState) calculateAndRender();
      });
    }
  }

  function renderCalcResult() {
    const box = document.getElementById("calcResult");
    if (!box) return;
    if (!state.calcState) {
      box.innerHTML = "";
      return;
    }

    const dict = I18N[state.lang];
    const cs = state.calcState;

    if (cs.error) {
      let msg = "";
      if (cs.error === "missing") msg = dict.calc.errMissing;
      else if (cs.error === "order") msg = dict.calc.errOrder;
      else if (cs.error === "minNights") msg = dict.calc.errMinNights(CONFIG.booking.minNights, cs.nights);
      box.innerHTML = `<div class="calc-alert" role="alert">${msg}</div>`;
      return;
    }

    const baseRate = CONFIG.booking.pricingTiers[0].priceEur;
    const tier = getTierForNights(cs.nights);
    const rate = tier.priceEur;
    const total = cs.nights * rate;
    const perPerson = Math.round(total / cs.nights / cs.guests);
    const saved = Math.round(total * (CONFIG.booking.otaSavingsPercent / 100));
    const unit = dict.common.nightsUnit(cs.nights);
    const guestsLabel = dict.common.guestsOption(cs.guests);
    const checkInText = formatDateDisplay(cs.checkIn);
    const checkOutText = formatDateDisplay(cs.checkOut);
    const showBaseStrike = rate < baseRate ? formatNumber(baseRate) : null;

    const payload = {
      checkIn: checkInText,
      checkOut: checkOutText,
      nights: cs.nights,
      unit,
      guestsLabel,
      rate: formatNumber(rate),
      total: formatNumber(total),
      perPerson: formatNumber(perPerson)
    };

    const waHref = buildWhatsAppUrl(dict.calc.waMessage(payload));

    box.innerHTML = `
      <div class="calc-summary">
        <div class="calc-summary__top">
          <div>
            <div class="calc-summary__dates">${checkInText} – ${checkOutText}</div>
            <p class="calc-summary__breakdown">${dict.calc.breakdownHtml(cs.nights, unit, formatNumber(rate), showBaseStrike, guestsLabel)}</p>
          </div>
          <div class="calc-summary__total">
            <span class="calc-summary__total-label">${dict.calc.totalLabel}</span>
            <span class="calc-summary__total-price">${formatNumber(total)} €</span>
            <span class="calc-per-person">${dict.calc.perPerson(formatNumber(perPerson))}</span>
          </div>
        </div>

        <div class="calc-summary__perks">
          <span class="calc-perk">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.check}</svg>
            ${dict.calc.perkCleaning}
          </span>
          <span class="calc-perk">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.check}</svg>
            ${dict.calc.perkCancel(CONFIG.booking.freeCancelDays)}
          </span>
          <span class="calc-perk calc-perk--savings">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.check}</svg>
            ${dict.calc.perkSavings(CONFIG.booking.otaSavingsPercent, formatNumber(saved))}
          </span>
        </div>

        <div class="calc-summary__actions">
          <a class="btn btn--whatsapp" href="${waHref}" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS.wa}</svg>
            <span>${dict.calc.btnWhatsApp}</span>
          </a>
          <button type="button" class="btn btn--outline" id="calcToEmailBtn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <span>${dict.calc.btnEmail}</span>
          </button>
          <button type="button" class="btn btn--outline calc-share-btn" id="calcShareBtn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.share}</svg>
            <span>${dict.calc.btnShare}</span>
          </button>
        </div>
      </div>
    `;

    const toEmailBtn = document.getElementById("calcToEmailBtn");
    if (toEmailBtn) {
      toEmailBtn.addEventListener("click", () => {
        prefillContactForm(payload);
      });
    }

    const shareBtn = document.getElementById("calcShareBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        shareQuote(payload);
      });
    }
  }

  function prefillContactForm(payload) {
    const dict = I18N[state.lang];
    const fDates = document.getElementById("fDates");
    const fMessage = document.getElementById("fMessage");
    const note = document.getElementById("formPrefillNote");
    const contactSection = document.getElementById("kontakt");

    if (fDates) fDates.value = `${payload.checkIn} – ${payload.checkOut}, ${payload.guestsLabel}`;
    if (fMessage) fMessage.value = dict.calc.emailMessage(payload);
    if (note) note.classList.add("is-visible");

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        const fName = document.getElementById("fName");
        if (fName) fName.focus({ preventScroll: true });
      }, 550);
    }
  }

  function handleCalcSubmit(e) {
    e.preventDefault();
    calculateAndRender();
  }

  function isValidIsoDate(str) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
    const [y, m, d] = str.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }

  function applyUrlQueryParams() {
    let params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (_) {
      return;
    }

    const inParam = params.get("in");
    const outParam = params.get("out");
    const gParam = params.get("g");
    if (!inParam || !outParam) return;
    if (!isValidIsoDate(inParam) || !isValidIsoDate(outParam)) return;

    const inDt = new Date(inParam + "T00:00:00");
    const outDt = new Date(outParam + "T00:00:00");
    const nights = Math.round((outDt - inDt) / 864e5);
    if (nights < CONFIG.booking.minNights) return;

    const dIn = document.getElementById("calcCheckIn");
    const dOut = document.getElementById("calcCheckOut");
    const guestsSel = document.getElementById("calcGuests");
    if (!dIn || !dOut || !guestsSel) return;

    dIn.value = inParam;
    dOut.min = inParam;
    dOut.value = outParam;

    if (gParam !== null) {
      const gNum = Number(gParam);
      if (Number.isInteger(gNum) && gNum >= 1 && gNum <= CONFIG.property.maxGuests) {
        guestsSel.value = String(gNum);
      }
    }

    syncQuickPills();
    calculateAndRender();
  }

  /* ------------------------------------------------------------------------
     Interactive Leaflet Map (CartoDB Voyager light tiles + safe fallback)
     ------------------------------------------------------------------------ */
  function initLeafletMap() {
    const container = document.getElementById("villaMap");
    const fallback = document.getElementById("mapFallback");
    if (!container || typeof window.L === "undefined") {
      return;
    }

    try {
      mapInstance = L.map(container, {
        center: CONFIG.map.villaCoords,
        zoom: CONFIG.map.defaultZoom,
        scrollWheelZoom: false
      });

      // Note: CartoDB basemaps.cartocdn.com now returns "API KEY REQUIRED" watermark tiles without a CARTO key,
      // so we use clean OpenStreetMap tiles softened via CSS to match the light Andalusian palette.
      const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18
      });

      tiles.on("load", () => {
        if (fallback) fallback.style.display = "none";
      });
      tiles.addTo(mapInstance);

      const villaIcon = L.divIcon({
        className: "",
        html: '<div class="villa-pin" aria-hidden="true"></div>',
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -18]
      });

      villaMarker = L.marker(CONFIG.map.villaCoords, { icon: villaIcon, zIndexOffset: 500 }).addTo(mapInstance);

      const lmIcon = L.divIcon({
        className: "",
        html: '<div class="landmark-pin" aria-hidden="true"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
        popupAnchor: [0, -10]
      });

      CONFIG.map.landmarks.forEach((lm) => {
        const marker = L.marker(lm.coords, { icon: lmIcon }).addTo(mapInstance);
        marker.on("click", () => {
          state.activeLandmarkId = lm.id;
          renderDistances();
        });
        landmarkMarkers[lm.id] = marker;
      });

      updateMapPopups();
      villaMarker.openPopup();
    } catch (_) {
      // Safe fallback stays visible automatically
    }
  }

  function updateMapPopups() {
    if (!mapInstance || !villaMarker) return;
    const dict = I18N[state.lang].location;

    villaMarker.bindPopup(`<strong>${CONFIG.brandName}</strong><span>${dict.villaPopupSub}</span>`);

    CONFIG.map.landmarks.forEach((lm) => {
      const marker = landmarkMarkers[lm.id];
      const info = dict.landmarks[lm.id];
      if (marker && info) {
        marker.bindPopup(`<strong>${info.name}</strong><span>${info.note} · ${dict.drivePrefix} ${lm.driveMin} ${dict.minUnit}</span>`);
      }
    });
  }

  function focusLandmarkOnMap(lmId) {
    state.activeLandmarkId = lmId;
    renderDistances();
    if (!mapInstance) return;

    const lm = CONFIG.map.landmarks.find((item) => item.id === lmId);
    const marker = landmarkMarkers[lmId];
    if (lm && marker) {
      mapInstance.flyTo(lm.coords, 12, { duration: 0.7 });
      marker.openPopup();
    }
  }

  function resetMapToVilla() {
    state.activeLandmarkId = null;
    renderDistances();
    if (!mapInstance || !villaMarker) return;
    mapInstance.flyTo(CONFIG.map.villaCoords, CONFIG.map.defaultZoom, { duration: 0.7 });
    villaMarker.openPopup();
  }

  /* ------------------------------------------------------------------------
     Pro Lightbox (Keyboard + Touch Swipe + Smooth Transitions + Thumbnails)
     ------------------------------------------------------------------------ */
  const lb = {
    el: document.getElementById("lightbox"),
    figure: document.querySelector("#lightbox .lightbox__figure"),
    img: document.getElementById("lbImg"),
    caption: document.getElementById("lbCaption"),
    counter: document.getElementById("lbCounter"),
    thumbs: document.getElementById("lbThumbs"),
    stage: document.getElementById("lbStage"),
    closeBtn: document.getElementById("lbClose"),
    prevBtn: document.getElementById("lbPrev"),
    nextBtn: document.getElementById("lbNext"),
    touchStartX: 0,
    touchStartY: 0,
    transitionToken: 0
  };

  function preloadImage(src) {
    return new Promise((resolve) => {
      const pre = new Image();
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      pre.onload = finish;
      pre.onerror = finish;
      pre.src = src;
      if (pre.complete) finish();
      setTimeout(finish, 260);
    });
  }

  function preloadAdjacentSlides() {
    const list = state.lightboxList;
    if (list.length < 2) return;
    const nextItem = list[(state.lightboxIndex + 1) % list.length];
    const prevItem = list[(state.lightboxIndex - 1 + list.length) % list.length];
    if (nextItem) { const i = new Image(); i.src = nextItem.src; }
    if (prevItem) { const i = new Image(); i.src = prevItem.src; }
  }

  function clearLightboxAnimClasses() {
    if (!lb.figure) return;
    lb.figure.classList.remove("is-leaving-left", "is-leaving-right", "is-entering-left", "is-entering-right");
  }

  function openLightbox(list, startIndex) {
    if (!lb.el || !list.length) return;
    lb.transitionToken++;
    clearLightboxAnimClasses();
    state.lightboxList = list;
    state.lightboxIndex = (startIndex + list.length) % list.length;
    renderLightboxSlide(0);
    lb.el.classList.add("is-open");
    lb.el.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    if (lb.closeBtn) lb.closeBtn.focus();
  }

  function closeLightbox() {
    if (!lb.el) return;
    lb.transitionToken++;
    clearLightboxAnimClasses();
    lb.el.classList.remove("is-open");
    lb.el.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function updateLightboxMeta() {
    const dict = I18N[state.lang];
    const list = state.lightboxList;
    if (!list.length) return;
    const item = list[state.lightboxIndex];
    const caption = dict.images[item.key] || "";

    lb.img.src = item.src;
    lb.img.alt = caption;
    lb.caption.textContent = caption;
    lb.counter.textContent = `${state.lightboxIndex + 1} / ${list.length}`;

    lb.thumbs.innerHTML = list.map((it, idx) => `
      <button type="button" class="lightbox__thumb${idx === state.lightboxIndex ? " is-active" : ""}" data-lb-thumb="${idx}" aria-label="${dict.images[it.key] || ""}">
        <img src="${it.src}" alt="">
      </button>
    `).join("");

    const activeThumb = lb.thumbs.querySelector(".is-active");
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
    preloadAdjacentSlides();
  }

  function renderLightboxSlide(direction = 0) {
    const list = state.lightboxList;
    if (!list.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isOpen = lb.el && lb.el.classList.contains("is-open");

    if (!isOpen || !lb.figure || direction === 0 || reduceMotion) {
      clearLightboxAnimClasses();
      updateLightboxMeta();
      return;
    }

    const token = ++lb.transitionToken;
    const item = list[state.lightboxIndex];
    const leaveClass = direction > 0 ? "is-leaving-left" : "is-leaving-right";
    const enterClass = direction > 0 ? "is-entering-right" : "is-entering-left";

    clearLightboxAnimClasses();
    lb.figure.classList.add(leaveClass);

    const waitFade = new Promise((r) => setTimeout(r, 175));
    Promise.all([waitFade, preloadImage(item.src)]).then(() => {
      if (token !== lb.transitionToken) return;
      clearLightboxAnimClasses();
      lb.figure.classList.add(enterClass);
      updateLightboxMeta();
      void lb.figure.offsetWidth; // Commit starting offset before gliding in
      requestAnimationFrame(() => {
        if (token !== lb.transitionToken) return;
        lb.figure.classList.remove(enterClass);
      });
    });
  }

  function stepLightbox(delta) {
    if (!state.lightboxList.length) return;
    state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxList.length) % state.lightboxList.length;
    renderLightboxSlide(delta >= 0 ? 1 : -1);
  }

  function initLightboxEvents() {
    if (!lb.el) return;
    lb.closeBtn.addEventListener("click", closeLightbox);
    lb.prevBtn.addEventListener("click", () => stepLightbox(-1));
    lb.nextBtn.addEventListener("click", () => stepLightbox(1));

    lb.el.addEventListener("click", (e) => {
      if (e.target === lb.el || e.target === lb.stage) closeLightbox();
      const thumb = e.target.closest("[data-lb-thumb]");
      if (thumb) {
        const targetIdx = Number(thumb.dataset.lbThumb);
        if (targetIdx === state.lightboxIndex) return;
        const dir = targetIdx > state.lightboxIndex ? 1 : -1;
        state.lightboxIndex = targetIdx;
        renderLightboxSlide(dir);
      }
    });

    // Touch swipe support
    lb.stage.addEventListener("touchstart", (e) => {
      if (!e.changedTouches.length) return;
      lb.touchStartX = e.changedTouches[0].clientX;
      lb.touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    lb.stage.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - lb.touchStartX;
      const dy = e.changedTouches[0].clientY - lb.touchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer + Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const drawer = {
    el: document.getElementById("mobileDrawer"),
    backdrop: document.getElementById("drawerBackdrop"),
    toggle: document.getElementById("menuToggle"),
    close: document.getElementById("drawerClose")
  };

  function setDrawerOpen(open) {
    if (!drawer.el || !drawer.backdrop || !drawer.toggle) return;
    drawer.el.classList.toggle("is-open", open);
    drawer.el.setAttribute("aria-hidden", open ? "false" : "true");
    drawer.toggle.setAttribute("aria-expanded", open ? "true" : "false");
    drawer.backdrop.hidden = !open;
    requestAnimationFrame(() => {
      drawer.backdrop.classList.toggle("is-open", open);
    });
    document.body.classList.toggle("no-scroll", open);
    if (open && drawer.close) drawer.close.focus();
  }

  function initHeaderAndDrawer() {
    const header = document.getElementById("siteHeader");
    const progressEl = document.getElementById("scrollProgress");
    let scrollTick = false;

    const updateHeaderScroll = () => {
      scrollTick = false;
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 36);
      if (progressEl) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (window.scrollY < 160) {
        setActiveNavLink("");
      }
    };

    const scheduleScrollUpdate = () => {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(updateHeaderScroll);
    };

    updateHeaderScroll();
    window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
    window.addEventListener("resize", scheduleScrollUpdate, { passive: true });

    if (drawer.toggle) drawer.toggle.addEventListener("click", () => setDrawerOpen(true));
    if (drawer.close) drawer.close.addEventListener("click", () => setDrawerOpen(false));
    if (drawer.backdrop) drawer.backdrop.addEventListener("click", () => setDrawerOpen(false));

    document.querySelectorAll("[data-drawer-close]").forEach((el) => {
      el.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  function setActiveNavLink(sectionId) {
    document.querySelectorAll(".nav-links a[href^='#'], .drawer-nav a[href^='#']").forEach((link) => {
      const matches = sectionId && link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("is-active", Boolean(matches));
      if (matches) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initScrollspy() {
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = navLinks
      .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const visibleSections = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSections.set(entry.target.id, entry.boundingClientRect.top);
        } else {
          visibleSections.delete(entry.target.id);
        }
      });

      if (window.scrollY < 160) {
        setActiveNavLink("");
        return;
      }

      if (visibleSections.size > 0) {
        // Pick the section closest to the top reading band
        let bestId = "";
        let bestDist = Infinity;
        visibleSections.forEach((_top, id) => {
          const el = document.getElementById(id);
          if (!el) return;
          const dist = Math.abs(el.getBoundingClientRect().top - 120);
          if (dist < bestDist) {
            bestDist = dist;
            bestId = id;
          }
        });
        if (bestId) setActiveNavLink(bestId);
      }
    }, { rootMargin: "-20% 0px -58% 0px", threshold: [0, 0.15] });

    sections.forEach((sec) => observer.observe(sec));
  }

  function initStoryParallax() {
    const visuals = document.querySelector(".story-visuals");
    const inset = document.querySelector(".story-inset");
    if (!visuals || !inset) return;

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 901px)");
    let rafPending = false;

    const updateParallax = () => {
      rafPending = false;
      if (reduceMotionQuery.matches || !desktopQuery.matches) {
        inset.style.setProperty("--parallax-y", "0px");
        return;
      }

      const rect = visuals.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -60 || rect.top > vh + 60) return;

      const centerOffset = (rect.top + rect.height * 0.5) - vh * 0.5;
      const progress = Math.max(-1, Math.min(1, centerOffset / (vh * 0.7)));
      const shift = progress * -18;
      inset.style.setProperty("--parallax-y", `${shift.toFixed(1)}px`);
    };

    const scheduleParallax = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", scheduleParallax, { passive: true });
    window.addEventListener("resize", scheduleParallax, { passive: true });
    if (reduceMotionQuery.addEventListener) {
      reduceMotionQuery.addEventListener("change", scheduleParallax);
    }
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", scheduleParallax);
    }
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Confirmation
     ------------------------------------------------------------------------ */
  function clearFormValidationErrors() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    form.querySelectorAll(".form-field.is-invalid").forEach((wrap) => wrap.classList.remove("is-invalid"));
    ["errName", "errEmail", "errMessage"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    });
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const clearFieldErr = (name) => {
      const wrap = form.querySelector(`[data-field="${name}"]`);
      if (wrap) wrap.classList.remove("is-invalid");
      const err = document.getElementById("err" + name.charAt(0).toUpperCase() + name.slice(1));
      if (err) err.textContent = "";
    };

    ["name", "email", "message"].forEach((field) => {
      const input = form.querySelector(`[name="${field}"]`);
      if (input) input.addEventListener("input", () => clearFieldErr(field));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const dict = I18N[state.lang].form;
      const nameVal = form.name.value.trim();
      const emailVal = form.email.value.trim();
      const phoneVal = form.phone.value.trim();
      const datesVal = form.dates.value.trim();
      const msgVal = form.message.value.trim();

      let valid = true;

      if (nameVal.length < 2) {
        form.querySelector('[data-field="name"]').classList.add("is-invalid");
        document.getElementById("errName").textContent = dict.errName;
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        form.querySelector('[data-field="email"]').classList.add("is-invalid");
        document.getElementById("errEmail").textContent = dict.errEmail;
        valid = false;
      }

      if (msgVal.length < 10) {
        form.querySelector('[data-field="message"]').classList.add("is-invalid");
        document.getElementById("errMessage").textContent = dict.errMessage;
        valid = false;
      }

      if (!valid) return;

      const subject = `${CONFIG.brandName} — ${datesVal || nameVal}`;
      const bodyLines = [
        `${nameVal} (${emailVal}${phoneVal ? `, ${phoneVal}` : ""})`,
        datesVal ? `Dates: ${datesVal}` : "",
        "",
        msgVal
      ].filter(Boolean).join("\n");

      const mailtoHref = `mailto:${CONFIG.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
      const waHref = buildWhatsAppUrl(bodyLines);
      const statusBox = document.getElementById("formStatus");
      const endpoint = (CONFIG.contact.formEndpoint || "").trim();

      if (endpoint) {
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.classList.add("is-loading");
          submitBtn.textContent = dict.submitting;
        }
        statusBox.innerHTML = "";

        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
              name: nameVal,
              email: emailVal,
              phone: phoneVal,
              dates: datesVal,
              message: msgVal,
              language: state.lang,
              property: CONFIG.brandName
            })
          });

          if (!response.ok) throw new Error(`HTTP ${response.status}`);

          statusBox.innerHTML = `
            <div class="form-success">
              <strong>${dict.sentTitle}</strong>
              <p>${dict.sentBody}</p>
            </div>
          `;
          form.reset();
          const note = document.getElementById("formPrefillNote");
          if (note) note.classList.remove("is-visible");
        } catch (_) {
          statusBox.innerHTML = `
            <div class="form-success">
              <strong>${dict.sendErrorTitle}</strong>
              <p>${dict.sendErrorBody}</p>
              <div class="form-success__links">
                <a class="btn btn--primary btn--sm" href="${mailtoHref}">${dict.successMailBtn}</a>
                <a class="btn btn--whatsapp btn--sm" href="${waHref}" target="_blank" rel="noopener noreferrer">${dict.successWaBtn}</a>
              </div>
            </div>
          `;
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove("is-loading");
            submitBtn.textContent = I18N[state.lang].form.submit;
          }
        }
        return;
      }

      statusBox.innerHTML = `
        <div class="form-success">
          <strong>${dict.successTitle}</strong>
          <p>${dict.successBody}</p>
          <div class="form-success__links">
            <a class="btn btn--primary btn--sm" href="${mailtoHref}">${dict.successMailBtn}</a>
            <a class="btn btn--whatsapp btn--sm" href="${waHref}" target="_blank" rel="noopener noreferrer">${dict.successWaBtn}</a>
          </div>
        </div>
      `;
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

    els.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Global Delegated Interactions & Language Switching
     ------------------------------------------------------------------------ */
  function setLanguage(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) { /* ignore */ }

    clearFormValidationErrors();
    renderAll();
  }

  function renderAll() {
    applyStaticTranslations();
    renderGuestsSelect();
    renderCalcQuickPills();
    renderFacts();
    renderPillars();
    renderInteriors();
    renderGallery();
    renderPricingAndAmenities();
    renderDistances();
    renderFaq();
    renderCalcResult();
    updateMapPopups();
    if (lb.el && lb.el.classList.contains("is-open")) {
      renderLightboxSlide();
    }
  }

  function bindGlobalEvents() {
    // Language switcher buttons
    document.addEventListener("click", (e) => {
      const langBtn = e.target.closest(".lang-btn[data-lang]");
      if (langBtn) {
        setLanguage(langBtn.dataset.lang);
        return;
      }

      // Quick stay duration pills
      const quickBtn = e.target.closest("[data-quick-nights]");
      if (quickBtn) {
        applyQuickNights(Number(quickBtn.dataset.quickNights));
        return;
      }

      // Clickable pricing tier cards -> apply tier stay duration & scroll to calculator
      const tierBtn = e.target.closest("[data-tier-nights]");
      if (tierBtn) {
        applyQuickNights(Number(tierBtn.dataset.tierNights));
        const calcEl = document.getElementById("kalkulator");
        if (calcEl) calcEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      // Interiors tabs
      const intTab = e.target.closest("[data-interior-tab]");
      if (intTab) {
        state.interiorTab = intTab.dataset.interiorTab;
        applyInteriorTab();
        return;
      }

      // Bedroom 1 angle switcher (1/2) — smooth crossfade in place
      const angleBtn = e.target.closest(".angle-btn[data-angle]");
      if (angleBtn) {
        e.stopPropagation();
        const card = angleBtn.closest(".room-card");
        switchBedroomAngle(card, Number(angleBtn.dataset.angle) || 0);
        return;
      }

      // Gallery category filters — smooth fade & stagger transition
      const filterBtn = e.target.closest("[data-gallery-filter]");
      if (filterBtn) {
        const nextFilter = filterBtn.dataset.galleryFilter;
        if (nextFilter === state.galleryFilter) return;
        state.galleryFilter = nextFilter;
        renderGallery(true);
        return;
      }

      // Distance list item -> focus Leaflet map
      const distBtn = e.target.closest("[data-landmark-id]");
      if (distBtn) {
        focusLandmarkOnMap(distBtn.dataset.landmarkId);
        return;
      }

      // Reset map back to Villa Vista Mijas
      if (e.target.closest("#resetMapVillaBtn")) {
        resetMapToVilla();
        return;
      }

      // FAQ accordion (toggle classes/attributes directly for smooth CSS grid-template-rows animation)
      const faqBtn = e.target.closest("[data-faq-index]");
      if (faqBtn) {
        toggleFaqItem(Number(faqBtn.dataset.faqIndex));
        return;
      }

      // Lightbox triggers (Gallery, Rooms, About photos)
      const lbTrigger = e.target.closest("[data-lightbox-src]");
      if (lbTrigger) {
        const src = lbTrigger.dataset.lightboxSrc;
        if (lbTrigger.hasAttribute("data-gallery-index")) {
          const list = state.galleryFilter === "all"
            ? CONFIG.gallery
            : CONFIG.gallery.filter((item) => item.category === state.galleryFilter);
          openLightbox(list, Number(lbTrigger.dataset.galleryIndex));
        } else {
          const idx = CONFIG.gallery.findIndex((item) => item.src === src);
          openLightbox(CONFIG.gallery, idx >= 0 ? idx : 0);
        }
      }
    });

    // Keyboard shortcuts (Lightbox + Drawer Escape)
    document.addEventListener("keydown", (e) => {
      if (lb.el && lb.el.classList.contains("is-open")) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }
      if (e.key === "Escape" && drawer.el && drawer.el.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });

    const calcForm = document.getElementById("calcForm");
    if (calcForm) calcForm.addEventListener("submit", handleCalcSubmit);
  }

  // Boot sequence
  initCalculatorDates();
  initHeaderAndDrawer();
  initScrollspy();
  initStoryParallax();
  initLightboxEvents();
  initContactForm();
  bindGlobalEvents();
  renderAll();
  applyUrlQueryParams();
  initLeafletMap();
  initScrollReveal();
})();

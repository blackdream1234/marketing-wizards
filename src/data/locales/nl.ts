import { SiteContent } from '../../types';
import { ASSETS } from '../shared';

export const nlContent: SiteContent = {
  metaTitle: 'MarketingWizards — Bureau voor Digitale Marketing, Webengineering & SEO',
  nav: {
    services: 'Diensten',
    portfolio: 'Projecten',
    about: 'Over ons',
    blog: 'Artikelen',
    contact: 'Contact',
    cta: 'Offerte aanvragen',
    skipToContent: 'Naar hoofdinhoud gaan',
    menuLabel: 'Navigatiemenu openen',
    closeMenuLabel: 'Navigatiemenu sluiten',
    switchLanguageLabel: 'Taal selecteren',
  },
  hero: {
    kicker: 'Tanger, Marokko · Internationale Levering in 6 Talen',
    headline: 'Websites en SEO-strategieën ontworpen voor meetbare groei.',
    subheadline:
      'MarketingWizards ontwikkelt razendsnelle, conversiegerichte websites, technische SEO-architecturen en meertalige campagnes voor ambitieuze bedrijven in Europa, de Benelux, Noord-Amerika en wereldwijd.',
    primaryCta: 'Plan een kennismaking',
    secondaryCta: 'Bekijk projecten',
    imageAlt: 'Minimalistische werkplek met een responsieve MarketingWizards-website op een laptop',
    stats: [
      {
        value: '14+',
        label: 'Jaar in Productie',
        context: 'Web- en groeisystemen sinds 2012',
      },
      {
        value: '180+',
        label: 'Websites Gelanceerd',
        context: 'In React, WordPress, Webflow en Shopify',
      },
      {
        value: '+142%',
        label: 'Gem. Organische Groei',
        context: 'Gemeten over 6 maanden SEO-begeleiding',
      },
      {
        value: '6',
        label: 'Ondersteunde Talen',
        context: 'EN · FR · ES · IT · NL · DE',
      },
    ],
  },
  capabilities: {
    kicker: 'Kernexpertises',
    heading: 'Design, webengineering en acquisitie onder één dak.',
    subheading:
      'Elk project verbindt visuele helderheid met technische snelheid en vindbaarheid—zonder kloof tussen merkuitstraling en commercieel resultaat.',
    viewAll: 'Alle diensten bekijken',
    items: [
      {
        id: 'custom-web',
        number: '01.',
        category: 'development',
        categoryLabel: 'Webengineering',
        title: 'Maatwerk & Dynamische Website-ontwikkeling',
        summary:
          'Responsieve bedrijfsplatformen, React-interfaces, WordPress-ecosystemen en dynamische webapplicaties gebouwd voor laadtijden onder één seconde en moeiteloos beheer.',
        deliverables: [
          'Maatwerk in React, WordPress, Webflow & Squarespace',
          'Dynamische PHP-, Node- & SQL-portalen met beheerpanelen',
          'WCAG AA-toegankelijkheid & meertalige structuur',
          'Core Web Vitals-optimalisatie & technische QA',
        ],
        outcomeMetric: '95+ Lighthouse-prestatiedoel bij elke livegang',
        featured: true,
        image: ASSETS.webflowWorkspace,
      },
      {
        id: 'seo-ai-search',
        number: '02.',
        category: 'seo',
        categoryLabel: 'SEO & AI-Zoeken',
        title: 'Technische SEO & AI-Zoekoptimalisatie',
        summary:
          'Datagedreven organische acquisitie met technische crawl-audits, gestructureerde schema-opmaak, autoritaire content en zichtbaarheid in moderne AI-zoekmachines.',
        deliverables: [
          'Volledige technische crawl- & indexatiearchitectuur',
          'Semantische on-page structuur & zoekwoordstrategie',
          'Gestructureerde data (JSON-LD) & AI-zoekzichtbaarheid',
          'Lokale, nationale & internationale meertalige SEO',
        ],
        outcomeMetric: '+140% gekwalificeerd organisch verkeer binnen 6 maanden',
        featured: true,
      },
      {
        id: 'ecommerce',
        number: '03.',
        category: 'commerce',
        categoryLabel: 'E-Commerce',
        title: 'Conversiegerichte Webshops',
        summary:
          'Hoog-converterende webshops op Shopify, WooCommerce en BigCommerce om afhakers bij het afrekenen te verminderen, grote catalogi te beheren en de orderwaarde te verhogen.',
        deliverables: [
          'Geoptimaliseerde productpagina- & winkelwagen-UX',
          'Multi-valuta & meertalige winkelconfiguratie',
          'Koppelingen met betalingen, verzending en ERP',
        ],
        outcomeMetric: 'Gemiddeld 28% minder verlaten winkelwagens',
        image: ASSETS.ecommerceMockup,
      },
      {
        id: 'digital-marketing',
        number: '04.',
        category: 'seo',
        categoryLabel: 'Groeicampagnes',
        title: 'Betaalde Advertenties & Social Marketing',
        summary:
          'Gedisciplineerde zoekmachineadvertenties, social campagnes en landingspagina-tests gericht op kosten per gekwalificeerde lead en aantoonbaar rendement.',
        deliverables: [
          'Google Ads- & Meta-campagnearchitectuur',
          'Doelgerichte conversielandingspagina’s',
          'Attributietracking & maandelijkse ROI-rapportage',
        ],
        outcomeMetric: '3,4x mediaan rendement op advertentie-uitgaven',
      },
      {
        id: 'ceo-branding',
        number: '05.',
        category: 'branding',
        categoryLabel: 'Merkstrategie',
        title: 'Corporate & Executive Branding',
        summary:
          'Positioneringssystemen voor oprichters, directies en groeiende ondernemingen die visuele identiteit, redactionele toon en digitale autoriteit samenbrengen.',
        deliverables: [
          'Executive positionering & boodschapraamwerk',
          'Visuele huisstijl & typografierichtlijnen',
          'Thought-leadership hubs & digitale persmappen',
        ],
        outcomeMetric: 'Consistente merkherkenning op elk contactpunt',
      },
      {
        id: 'maintenance',
        number: '06.',
        category: 'development',
        categoryLabel: 'Doorlopend Beheer',
        title: 'Website-onderhoud, Beveiliging & Support',
        summary:
          'Proactieve monitoring, beveiligingsupdates, snelheidsoptimalisatie, snelle foutherstel en doorontwikkeling zodat uw digitale platform stabiel blijft draaien.',
        deliverables: [
          'Dagelijkse automatische back-ups & beveiligingshardening',
          'Snelle bugfixes & CMS-updates op dezelfde dag',
          'Maandelijkse prestatie- & uptimerapportages',
        ],
        outcomeMetric: '99,9% uptime-SLA met prioriteitssupport',
      },
    ],
  },
  featuredWork: {
    kicker: 'Uitgelicht Werk',
    heading: 'Bewezen digitale projecten in luxe interieur, Europese werving en internationale merken.',
    subheading:
      'Ontdek echte websites en campagnes gebouwd door ons team. Klik op een project voor de volledige aanpak, resultaten en een link naar de live website.',
    viewAll: 'Volledig portfolio bekijken',
    inspectProject: 'Bekijk casestudy',
    visitLiveSite: 'Bezoek website',
  },
  process: {
    kicker: 'Werkwijze',
    heading: 'Hoe we strategie omzetten in een sterk presterend digitaal platform.',
    subheading:
      'Een transparant proces in vier fasen dat giswerk voorkomt, planningen bewaakt en elke ontwerpkeuze koppelt aan concrete bedrijfsdoelen.',
    steps: [
      {
        number: '01',
        title: 'Analyse & Commerciële Audit',
        description:
          'We analyseren uw huidige website, SEO-profiel, concurrenten en klantreis om concrete KPI’s, sitemaparchitectuur en meertalige prioriteiten vast te leggen.',
        deliverable: 'Strategieplan & Technische Sitemap',
      },
      {
        number: '02',
        title: 'Interface & Merkarchitectuur',
        description:
          'We ontwerpen toegankelijke maatwerklayouts passend bij uw merkidentiteit, met heldere hiërarchie, leesritme en duidelijke conversiepaden.',
        deliverable: 'Interactief Design System & Prototypes',
      },
      {
        number: '03',
        title: 'Full-Stack Ontwikkeling & SEO',
        description:
          'Met moderne frameworks en schone semantische code bouwen we snelle, responsieve pagina’s inclusief technische SEO, gestructureerde data en analytics.',
        deliverable: 'Testomgeving & Core Web Vitals-controle',
      },
      {
        number: '04',
        title: 'Lancering & Doorlopende Groei',
        description:
          'Na livegang monitoren we zoekposities, verbeteren we conversieratio’s en zorgen we voor continue beveiliging en technische ondersteuning.',
        deliverable: 'Livegang & Maandelijkse Groei-evaluatie',
      },
    ],
  },
  whyUs: {
    kicker: 'Waarom MarketingWizards',
    heading: 'Senior uitvoering zonder bureaucratische vertraging.',
    subheading:
      'Klanten blijven bij ons omdat we helder communiceren, afspraken nakomen en onderhoudbare systemen bouwen die jaar na jaar meer waarde opleveren.',
    imageAlt: 'UX-wireframes geschetst in een notitieboek naast een smartphone op een houten bureau',
    points: [
      {
        title: 'Commercieel Resultaat Voorop',
        description:
          'Elke pagina is opgebouwd rond zoekintentie, leadkwalificatie en heldere call-to-actions—zonder overbodige franje die conversie afremt.',
      },
      {
        title: '14+ Jaar Multi-Platform Ervaring',
        description:
          'Praktische expertise in React, WordPress, Shopify, Webflow, Squarespace en PHP/SQL zorgt ervoor dat we altijd het juiste platform adviseren.',
      },
      {
        title: 'Europese & Wereldwijde Toegankelijkheid',
        description:
          'Van de Benelux en Europa tot Noord-Amerika bouwen we natuurlijk gelokaliseerde websites met schone hreflang-SEO en WCAG AA-toegankelijkheid.',
      },
      {
        title: 'Directe Verantwoordelijkheid',
        description:
          'Van eerste audit tot nazorg werkt u rechtstreeks samen met de strategen en ontwikkelaars die uw project bouwen en lanceren.',
      },
    ],
  },
  testimonials: {
    kicker: 'Klantervaringen',
    heading: 'Meetbare resultaten gerapporteerd door de teams waarmee we samenwerken.',
    subheading:
      'Langdurige samenwerkingen gebouwd op technische betrouwbaarheid, transparante rapportages en stabiele leadgroei.',
    items: [
      {
        id: 'ryan',
        quote:
          'MarketingWizards heeft onze website opnieuw opgebouwd en onze digitale acquisitie herstructureerd. Binnen één kwartaal verdubbelden onze gekwalificeerde aanvragen en daalden de kosten per lead merkbaar.',
        author: 'Ryan Brooks',
        role: 'Algemeen Directeur',
        company: 'Brooks Advisory Group',
        outcome: '2,1x Gekwalificeerde Leads / Maand',
      },
      {
        id: 'olivia',
        quote:
          'Hun team combineerde sterke webengineering met gedisciplineerde zoek- en advertentiecampagnes. Onze zichtbaarheid in belangrijke markten groeide gestaag met heldere rapportages.',
        author: 'Olivia Carter',
        role: 'VP Groei',
        company: 'Veridian Commerce',
        outcome: '+138% Organische Omzet in 6 Mnd.',
      },
      {
        id: 'emily',
        quote:
          'Onze verouderde website kostte ons geloofwaardigheid bij zakelijke klanten. De nieuwe site laadt onder een seconde en verhoogde direct het aantal demo-aanvragen.',
        author: 'Emily Parker',
        role: 'Oprichter',
        company: 'Northstar Logistics',
        outcome: '+64% Adviesgesprekken Geboekt',
      },
      {
        id: 'daniel',
        quote:
          'We waardeerden hoe naadloos ze merkpositionering, technische SEO en schone ontwikkeling verbonden. Onze site weerspiegelt nu ons niveau en levert elke maand nieuwe klanten op.',
        author: 'Daniel Walker',
        role: 'Managing Partner',
        company: 'Walker & Co. Architecture',
        outcome: 'Top 3 Posities op 18 Zoektermen',
      },
      {
        id: 'sophia',
        quote:
          'Proactief, helder in communicatie en technisch sterk. MarketingWizards moderniseerde onze volledige online aanwezigheid en maakte ons campagnerendement eindelijk inzichtelijk.',
        author: 'Sophia Mitchell',
        role: 'Hoofd Marketing',
        company: 'Meridian Health Clinics',
        outcome: '3,6x Geverifieerde Campagne-ROAS',
      },
      {
        id: 'michael',
        quote:
          'Dankzij hun technische SEO-traject en website-herontwerp staan we nu boven gevestigde concurrenten en trekken we sterke B2B-klanten aan in meerdere internationale markten.',
        author: 'Michael Thompson',
        role: 'Operationeel Directeur',
        company: 'Apex Global Supply',
        outcome: '+165% Internationaal Organisch Verkeer',
      },
    ],
  },
  ctaBand: {
    kicker: 'Start een Project',
    heading: 'Klaar voor een snellere, beter converterende online aanwezigheid?',
    subheading:
      'Plan een vrijblijvend kennismakingsgesprek van 30 minuten. We beoordelen uw huidige website, benoemen directe SEO-kansen en schetsen een helder stappenplan.',
    primaryCta: 'Vraag gratis advies aan',
    secondaryCta: 'Bekijk casestudies',
  },
  servicesPage: {
    kicker: 'Diensten & Technologie',
    heading: 'Volledige webengineering, zoekmachineoptimalisatie en merkgroei.',
    subheading:
      'Filter onze diensten per vakgebied om leveringen, platformexpertise en onze gestructureerde SEO-aanpak te bekijken.',
    filterAll: 'Alle diensten',
    filterDev: 'Webengineering',
    filterSeo: 'SEO & Groei',
    filterCommerce: 'E-Commerce',
    filterBranding: 'Branding',
    deliverablesLabel: 'Inbegrepen leveringen',
    requestServiceCta: 'Bespreek deze dienst',
    platformsHeading: 'Platformen & Frameworks Waarop Wij Bouwen',
    platformsSubheading:
      'Of uw team nu een React-webapplicatie, een redactionele Webflow-site of een schaalbare WordPress- of Shopify-winkel nodig heeft: wij leveren schone, onderhoudbare code.',
    platforms: [
      {
        name: 'React & Tailwind CSS',
        role: 'Moderne Webapplicaties',
        description: 'Snelle, modulaire interfaces met meertalige routing, toegankelijkheid en maatwerk API-koppelingen.',
      },
      {
        name: 'WordPress & WooCommerce',
        role: 'Flexibel CMS & Publicatie',
        description: 'Lichtgewicht maatwerkthema’s, sterke beveiliging, geavanceerde caching en intuïtief beheer.',
      },
      {
        name: 'Webflow',
        role: 'Designgedreven Marketingsites',
        description: 'Pixelnauwkeurige responsieve websites met overzichtelijke CMS-collecties voor marketingteams.',
      },
      {
        name: 'Shopify & BigCommerce',
        role: 'Schaalbare E-Commerce',
        description: 'Webshops geoptimaliseerd voor snel mobiel afrekenen, meerdere valuta’s en klantbehoud.',
      },
      {
        name: 'Squarespace & Wix Studio',
        role: 'Snelle Merklanceringen',
        description: 'Strakke herontwerpen, technische migraties, maatwerk CSS/JS en on-page SEO-herstructurering.',
      },
      {
        name: 'Dynamisch PHP, Node & SQL',
        role: 'Maatwerk Bedrijfsportalen',
        description: 'Ledenportalen, beheerpanelen op maat, database-optimalisatie en CRM-automatisering.',
      },
    ],
    seoHeading: 'Ons 4-Pijler SEO & AI-Zoekraamwerk',
    seoSubheading:
      'Blijvende topposities vragen om technische precisie, sterke inhoud en externe autoriteit in samenhang.',
    seoPillars: [
      {
        number: '01.',
        title: 'Technische SEO & Snelheid',
        description: 'Verwijder crawl-obstakels en lever razendsnelle laadtijden op desktop en mobiel.',
        items: [
          'Core Web Vitals & mediacompressie',
          'XML-sitemaps, canonicals & crawlbudget-opschoning',
          'Gestructureerde JSON-LD schema’s voor Google & AI',
          'Nauwkeurige meertalige hreflang-implementatie',
        ],
      },
      {
        number: '02.',
        title: 'On-Page Architectuur & Semantiek',
        description: 'Stem elke landingspagina af op commerciële zoekintentie en een heldere structuur.',
        items: [
          'Zoekwoord- en onderwerpclusters per intentie',
          'Semantische koppenstructuur & metadata-optimalisatie',
          'Interne linkstructuur voor optimale autoriteitsverdeling',
          'Conversiegerichte pagina-indelingen & heldere CTA’s',
        ],
      },
      {
        number: '03.',
        title: 'Content & AI-Zoekgereedheid',
        description: 'Publiceer betrouwbare, goed gestructureerde antwoorden voor Google én AI-overzichten.',
        items: [
          'Redactionele kalenders gericht op koopintentie',
          'Natuurlijke lokalisatie in meerdere Europese talen',
          'Heldere entiteiten en feitelijke bewijsvoering',
          'Doorlopende actualisatie van strategische pagina’s',
        ],
      },
      {
        number: '04.',
        title: 'Externe Autoriteit & Lokale Vindbaarheid',
        description: 'Bouw duurzame vertrouwenssignalen op die de domeinautoriteit structureel versterken.',
        items: [
          'Digitale PR & relevante redactionele backlinks',
          'Google Bedrijfsprofiel & nauwkeurige lokale vermeldingen',
          'Concurrentieanalyse op autoriteitskansen',
          'Transparante maandelijkse ranking- & leadrapportages',
        ],
      },
    ],
  },
  portfolioPage: {
    kicker: 'Klantenportfolio',
    heading: 'Geselecteerde websites gebouwd voor helderheid, snelheid en conversie.',
    subheading:
      'Elke preview hieronder is een echt project geleverd door ons team. Klik op een case om het volledige ontwerp en de technische aanpak te bekijken.',
    filters: {
      all: 'Alle projecten',
      web: 'Webdesign',
      ecommerce: 'E-Commerce',
      branding: 'Merk & Redactie',
      multilingual: 'Meertalig',
    },
    modal: {
      close: 'Voorbeeld sluiten',
      challenge: 'De Uitdaging',
      solution: 'Onze Aanpak',
      deliverables: 'Belangrijkste Leveringen',
      platform: 'Platform',
      impact: 'Gemeten Resultaat',
      startSimilar: 'Start een soortgelijk project',
      visitLiveSite: 'Bezoek live website',
      scrollHint: 'Scroll in het voorbeeld om het volledige ontwerp te bekijken',
    },
    items: [
      {
        id: 'luxury-design-tangier',
        title: 'Luxury Design',
        client: 'Luxury Design — Tanger',
        industry: 'Interieurarchitectuur, Maatwerkmeubels & Keukens',
        category: 'branding',
        categoryLabel: 'Merk & Redactie',
        platform: 'Meertalige Web, SEO & Merkcampagnes',
        metric: '+155% Gekwalificeerde Showroom-aanvragen in 6 Mnd.',
        summary:
          'Meertalige vlaggenschipwebsite, technische SEO-architectuur en digitale merkcampagnes voor de toonaangevende specialist in Tanger op het gebied van interieurarchitectuur, moderne keukens en luxe maatwerkmeubels.',
        challenge:
          'Luxury Design zocht een verfijnde digitale showroom om residentiële, hospitality- en zakelijke projecten te presenteren en gerichte aanvragen uit Marokko en Europa aan te trekken.',
        solution:
          'We bouwden een snelle meertalige website rond kerncollecties (maatwerkmeubels, moderne keukens, parket, textiel en buitenleven), ondersteund door regionale SEO en gerichte merkcampagnes.',
        deliverables: [
          'Website-ontwerp & Ontwikkeling',
          'Technische SEO & Zoekmachinemarketing',
          'Meertalige Website-inrichting',
          'Branding & Digitale Campagnes',
        ],
        image: ASSETS.portfolio.luxuryDesign,
        imageFit: 'center',
        liveUrl: 'https://www.luxurydesign.ma/fr/',
        featured: true,
      },
      {
        id: 'fisa-bv-netherlands',
        title: 'FISA BV',
        client: 'FISA BV — Utrecht, Nederland',
        industry: 'Werving & Uitzending in Transport, Logistiek & Administratie',
        category: 'multilingual',
        categoryLabel: 'Meertalig',
        platform: 'Maatwerk Web, SEO & WervingsCampagnes',
        metric: '+128% Gekwalificeerde Werkgever- & Kandidaatleads',
        summary:
          'Conversiegerichte corporate website, zoekmachinemarketing en digitale branding voor een Nederlands uitzend- en wervingsbureau gespecialiseerd in transport, logistiek en administratief personeel.',
        challenge:
          'In de competitieve Nederlandse uitzendmarkt had FISA BV een snelle, betrouwbare website nodig die zowel logistieke werkgevers als mobiele sollicitanten effectief converteert.',
        solution:
          'We ontwikkelden een strakke Europese B2B-website met meertalige opzet, gerichte zoekmachinemarketing voor transport- en logistiekfuncties en consistente employer-brandingcampagnes.',
        deliverables: [
          'Website-ontwerp & Ontwikkeling',
          'SEO & Zoekmachinemarketing',
          'Meertalige Website-inrichting',
          'Branding & Digitale Campagnes',
        ],
        image: ASSETS.portfolio.fisaBv,
        imageFit: 'center',
        liveUrl: 'https://fisabv.nl',
        featured: true,
      },
      {
        id: 'ground-up-truss-haus',
        title: 'Ground Up — Truss Haus',
        client: 'Ground Up Architecture',
        industry: 'Architectuur & Interieurontwerp',
        category: 'web',
        categoryLabel: 'Webdesign',
        platform: 'Maatwerk Responsieve Web',
        metric: '+84% Particuliere Projectaanvragen in 4 Mnd.',
        summary:
          'Redactioneel architectuurportfolio op een donker canvas met nadruk op hedendaagse woningbouw en beeldvullende ruimtelijke fotografie.',
        challenge:
          'De studio zocht een ingetogen portfolio waar complexe architectuurprojecten spreken via scherpe fotografie zonder afleidende interface-elementen.',
        solution:
          'We ontwierpen een minimalistisch donker grid met vaste projectbeschrijvingen, snelle progressieve WebP-galerijen en directe aanvraagroutes.',
        deliverables: ['Redactioneel maatwerkontwerp', 'Progressieve beeldgalerij', 'Mobiele navigatie', 'Technische SEO'],
        image: ASSETS.portfolio.trussHaus,
        featured: false,
      },
      {
        id: 'enueke-foundation',
        title: 'Enueke Foundation',
        client: 'Enueke Foundation',
        industry: 'Onderwijs & Jongeren-NGO',
        category: 'multilingual',
        categoryLabel: 'Meertalig',
        platform: 'Tweetalig Webplatform FR / EN',
        metric: '+112% Internationale Partneraanvragen',
        summary:
          'Tweetalige Frans/Engelse institutionele website ter ondersteuning van onderwijsvernieuwing en jeugdleiderschap in West-Afrika.',
        challenge:
          'De stichting had een betrouwbare en toegankelijke website nodig die zowel Franstalige onderwijsinstellingen als internationale donoren aanspreekt.',
        solution:
          'We creëerden een heldere redactionele structuur met taalkiezer, duidelijke programmapijlers en laagdrempelige aanmeld- en partnerflows.',
        deliverables: ['Tweetalige FR/EN-architectuur', 'Programma-overzicht', 'Wervingsflows', 'WCAG-toegankelijkheid'],
        image: ASSETS.portfolio.enueke,
        featured: true,
      },
      {
        id: 'goldenberry-farms',
        title: 'Goldenberry Farms',
        client: 'Goldenberry Farms',
        industry: 'Agro-Food Export & Traceerbaarheid',
        category: 'multilingual',
        categoryLabel: 'Meertalig',
        platform: 'Meertalige WordPress',
        metric: '+95% B2B Importeursaanvragen',
        summary:
          'Meertalig merkplatform dat volledige ketentraceerbaarheid van teler tot internationale distributeur zichtbaar maakt.',
        challenge:
          'Internationale inkopers hadden direct inzicht nodig in herkomst, exportcertificeringen en seizoenscatalogi in meerdere talen.',
        solution:
          'We combineerden heldere merkverhalen met meertalige lokalisatie, interactieve productcatalogi en directe B2B-aanvraagformulieren.',
        deliverables: ['Meertalige lokalisatie', 'Traceerbaarheidsverhaal', 'Productcatalogus', 'B2B-leadgeneratie'],
        image: ASSETS.portfolio.goldenberry,
        featured: false,
      },
      {
        id: 'garrett-field-estancia',
        title: 'Garrett Field Estancia',
        client: 'Garrett Field',
        industry: 'Luxe Evenementenlocatie & Pololandgoed',
        category: 'branding',
        categoryLabel: 'Merk & Redactie',
        platform: 'Squarespace Maatwerk',
        metric: '3,2x Meer Privérondleidingen Geboekt',
        summary:
          'Stijlvolle erfgoedwebsite voor een historisch pololandgoed en luxe trouwlocatie opgericht in 1959.',
        challenge:
          'De historische sfeer van het landgoed overbrengen en tegelijk bezichtigingsaanvragen voor eventplanners vereenvoudigen.',
        solution:
          'We combineerden klassieke redactionele typografie met samengestelde fotogalerijen, geïntegreerde video en een vloeiende boekingsflow.',
        deliverables: ['Merkwebdesign', 'Mediagalerijen', 'Video-integratie', 'Rondleidingsfunnel'],
        image: ASSETS.portfolio.garrettField,
      },
      {
        id: 'sharlas-law',
        title: "Sharla's Law, PL",
        client: 'Sharla J. Edwards, Esq.',
        industry: 'Advocatenkantoor Intellectueel Eigendom',
        category: 'branding',
        categoryLabel: 'Merk & Redactie',
        platform: 'WordPress Maatwerkthema',
        metric: '+76% Ingeplande Juridische Consulten',
        summary:
          'Gezaghebbend juridisch platform voor ondernemers, creatieven en merkoprichters op het gebied van intellectueel eigendom en contractrecht.',
        challenge:
          'Juridische deskundigheid en autoriteit uitstralen en tegelijk toegankelijk blijven voor creatieve ondernemers.',
        solution:
          'We ontwierpen een contrastrijke zakelijke lay-out met duidelijke rechtsgebieden, klantbewijs en directe afspraakplanning.',
        deliverables: ['Executive positionering', 'Rechtsgebiedenstructuur', 'Consultfunnel', 'Lokale juridische SEO'],
        image: ASSETS.portfolio.sharlasLaw,
      },
      {
        id: 'cult-aesthetics',
        title: 'CULT Aesthetics Conferences',
        client: 'CULT Aesthetics',
        industry: 'Esthetische Geneeskunde & Congressen',
        category: 'ecommerce',
        categoryLabel: 'E-Commerce',
        platform: 'Shopify & Evenemententickets',
        metric: 'Uitverkochte Edities Binnen 3 Weken',
        summary:
          'Redactionele congres- en lidmaatschapssite gebouwd om tickets voor exclusieve opleidingen te verkopen aan gecertificeerde specialisten.',
        challenge:
          'Snelle ticketverkoop realiseren voor kleinschalige medische retreats terwijl toelatingscriteria direct duidelijk blijven.',
        solution:
          'We ontwikkelden een gerichte conversiepagina met programma, deelnamecriteria, ticketoverzicht en soepele uitnodigingsaanvraag.',
        deliverables: ['Evenementenpagina', 'Ticket- & ledenflow', 'Fotogalerij', 'E-mailacquisitie'],
        image: ASSETS.portfolio.cultAesthetics,
      },
      {
        id: 'allison-villa',
        title: 'Allison Villa — Executive Praktijk',
        client: 'Allison Villa',
        industry: 'Coaching, Podcast & Online Programma’s',
        category: 'branding',
        categoryLabel: 'Merk & Redactie',
        platform: 'Maatwerk CMS & Quizfunnel',
        metric: '+120% Wachtlijstinschrijvingen',
        summary:
          'Rustig persoonlijk merkplatform dat coachingprogramma’s, podcastdistributie, redactioneel blog en een interactieve quiz samenbrengt.',
        challenge:
          'Individuele begeleiding, online cursussen, podcastafleveringen en nieuwsbriefgroei verenigen binnen één heldere omgeving.',
        solution:
          'We ontwierpen een warme redactionele site met intuïtieve navigatie naar programma’s, de interactieve quiz en diepgaande artikelen.',
        deliverables: ['Persoonlijk merksysteem', 'Interactieve quiz', 'Podcast- & bloghub', 'SEO-optimalisatie'],
        image: ASSETS.portfolio.allisonVilla,
      },
      {
        id: 'torren-foot',
        title: 'Torren Foot — Wereldtournee Hub',
        client: 'Torren Foot Management',
        industry: 'Muziek & Live Entertainment',
        category: 'ecommerce',
        categoryLabel: 'E-Commerce',
        platform: 'Maatwerk Web & Seated Ticketing',
        metric: '+58% Directe Fanlijst-conversies',
        summary:
          'Contrastrijke tournee- en fanwebsite met live internationale festivaldata, directe ticketverkoop en fanregistratie.',
        challenge:
          'Mobiel festivalverkeer zonder vertraging omzetten in directe kaartverkoop en eigen e-mail/sms-inschrijvingen.',
        solution:
          'We bouwden een mobiele donkere hub met live Seated-tourdata en een geïntegreerde snelle aanmeldmodule.',
        deliverables: ['Artiestenwebsite op maat', 'Live ticket-API', 'Fanacquisitiefunnel', 'Snelheidsoptimalisatie'],
        image: ASSETS.portfolio.torrenFoot,
      },
      {
        id: 'why-oh-why-music',
        title: 'Why Oh Why Music',
        client: 'Why Oh Why Studios',
        industry: 'Film- & Televisiecompositie',
        category: 'web',
        categoryLabel: 'Webdesign',
        platform: 'Maatwerk Portfolio CMS',
        metric: 'Laadtijd Media-archief Onder 1,2s',
        summary:
          'Strak redactioneel compositiearchief met originele muziek voor HBO, Viceland en internationale documentaires.',
        challenge:
          'Tientallen televisiecredits en audio/videoreels overzichtelijk tonen aan music supervisors zonder trage laadtijden.',
        solution:
          'We bouwden een lichtgewicht archiefgrid met lazy-loading thumbnails, componistenoverzicht en direct licentiecontact.',
        deliverables: ['Media-archiefgrid', 'Componisten-CMS', 'Lazy-load prestaties', 'Licentie-aanvraagflow'],
        image: ASSETS.portfolio.whyOhWhy,
      },
    ],
  },
  aboutPage: {
    kicker: 'Over MarketingWizards',
    heading: 'Veertien jaar technisch vakmanschap gekoppeld aan commerciële groei.',
    subheading:
      'Wij zijn een multidisciplinair digitaal bureau dat ondernemers, mkb-bedrijven en internationale organisaties helpt hun website om te zetten in een betrouwbare groeimotor.',
    storyHeading: 'Gebouwd op discipline, helderheid en meetbare resultaten.',
    storyParagraphs: [
      'MarketingWizards ontstond vanuit een praktische overtuiging: te veel bedrijven investeren in websites die er op de lanceringsdag mooi uitzien, maar slecht scoren in zoekmachines, traag laden op mobiel of bezoekers niet overtuigen.',
      'In meer dan 14 jaar hebben onze strategen, ontwerpers en ingenieurs ruim 180 websites en multichannel SEO-campagnes opgeleverd op React, WordPress, Webflow, Shopify en maatwerkplatformen.',
      'Vanuit ons hoofdkantoor in Tanger, Marokko, en met directe ondersteuning in zes Europese talen werken wij samen met opdrachtgevers in de Benelux, Europa, Noord-Amerika en MENA die waarde hechten aan directe communicatie en duurzame resultaten.',
    ],
    imageAlt: 'MarketingWizards UX-schetsboek en mobiel prototype op een houten studiotafel',
    valuesHeading: 'Hoe Wij Werken',
    values: [
      {
        number: '01.',
        title: 'Helderheid Boven Complexiteit',
        description:
          'Begrijpelijke strategie, strakke interfaces en onderhoudbare code die uw eigen team moeiteloos kan beheren.',
      },
      {
        number: '02.',
        title: 'Prestatie is Onderdeel van Design',
        description:
          'Snelheid, toegankelijkheid en SEO-indexeerbaarheid worden vanaf de eerste regel code ingebouwd, nooit achteraf toegevoegd.',
      },
      {
        number: '03.',
        title: 'Gemeten aan Omzetimpact',
        description:
          'We beoordelen elk project op gekwalificeerde leads, organisch marktaandeel en hogere conversie—niet op oppervlakkige cijfers.',
      },
      {
        number: '04.',
        title: 'Klaar voor Europa & de Wereld',
        description:
          'Ondersteuning in Engels, Frans, Spaans, Italiaans, Nederlands en Duits zorgt voor natuurlijke merkcommunicatie over landsgrenzen heen.',
      },
    ],
    globalHeading: 'Internationaal Bereik, Lokale Precisie',
    globalDescription:
      'Vanuit ons hoofdkantoor in Tanger, Marokko ondersteunen wij internationale teams in de Benelux, Europa, Noord-Amerika, het Midden-Oosten en Afrika.',
    regions: [
      {
        city: 'Tanger, Marokko',
        region: 'Hoofdkantoor',
        focus: 'Strategische marketing, webengineering, SEO/SEM & meertalige hub',
      },
      {
        city: 'Benelux & Europa',
        region: 'Europese Markten',
        focus: 'Lokalisatie in NL, DE, FR, ES & IT, Europese toegankelijkheid & B2B-groei',
      },
      {
        city: 'Noord-Amerika & Internationaal',
        region: 'Wereldwijde Levering',
        focus: 'Grensoverschrijdende e-commerce, dynamische portalen & toegewijde support',
      },
    ],
  },
  blogPage: {
    kicker: 'Artikelen & Inzichten',
    heading: 'Praktische gidsen over webengineering, SEO en internationale groei.',
    subheading:
      'Technische handleidingen en strategische kaders geschreven door de ontwikkelaars en marketeers die onze klantsystemen bouwen.',
    readArticle: 'Artikel lezen',
    backToAll: 'Terug naar alle artikelen',
    relatedHeading: 'Verder lezen',
    posts: [
      {
        id: 'dynamic-website-design-redesign-seo',
        title: 'Dynamisch Website-ontwerp, Herontwerp en SEO: Platformen Die Meegroeien',
        category: 'Webengineering',
        date: 'Maart 2026',
        readTime: '5 min leestijd',
        author: 'MarketingWizards Engineering Team',
        excerpt:
          'Hoe een datagedreven architectuur, modulaire React-componenten en gestructureerde SEO een statische website omvormen tot een schaalbaar bedrijfsplatform.',
        image: ASSETS.dynamicDesign,
        sections: [
          {
            heading: 'Waarom Statische Templates Snel Tegen Grenzen Aanlopen',
            paragraphs: [
              'Startende bedrijven kiezen vaak voor een starre template om snel online te zijn. Binnen een jaar blijkt het lastig om meertalige landingspagina’s te publiceren, een CRM te koppelen of productdata aan te passen zonder de lay-out te breken.',
              'Een dynamische architectuur scheidt gestructureerde inhoud van vormgeving, waardoor teams moeiteloos nieuwe cases, dienstenpagina’s en taalversies publiceren met behoud van snelle Core Web Vitals.',
            ],
          },
          {
            heading: 'SEO-waarde Behouden Tijdens een Herontwerp',
            paragraphs: [
              'Een van de kostbaarste fouten bij een herontwerp is het verliezen van opgebouwde Google-posities door gebroken URL’s, verdwenen metadata of ontbrekende 301-redirects.',
              'Bij MarketingWizards start elk herontwerp met een volledige URL-crawl, een redirectplan op basis van verkeer en schema-validatie vóór livegang.',
            ],
          },
          {
            heading: 'Blijven Optimaliseren Na Livegang',
            paragraphs: [
              'Sterk presterende websites blijven zich ontwikkelen. Door modulaire code te combineren met maandelijkse analyses verbeteren we koppen, formulieren en zoekposities stap voor stap.',
            ],
          },
        ],
      },
      {
        id: 'ai-search-optimization-technical-seo',
        title: 'Technische SEO & AI-Zoekoptimalisatie: Zichtbaarheid Winnen in 2026',
        category: 'Zoekstrategie',
        date: 'Februari 2026',
        readTime: '6 min leestijd',
        author: 'MarketingWizards Search Practice',
        excerpt:
          'Hoe schone semantische HTML, JSON-LD-entiteiten en feitelijke content uw merk laten scoren in zowel Google als AI-antwoorden.',
        image: ASSETS.webflowWorkspace,
        sections: [
          {
            heading: 'Hoe Online Oriëntatie is Veranderd',
            paragraphs: [
              'Zakelijke kopers vergelijken leveranciers zowel via klassieke zoekresultaten als via AI-samenvattingen. Hoewel algoritmes veranderen, blijven technische helderheid en aantoonbare expertise doorslaggevend.',
              'Trage pagina’s vol vage marketingtermen worden genegeerd. Snelle, goed gestructureerde pagina’s die concrete klantvragen beantwoorden winnen citaties en gerichte klikken.',
            ],
          },
          {
            heading: 'Vier Onmisbare Technische Fundamenten',
            paragraphs: [
              'Ten eerste: een strakke koppenstructuur en logische interne links. Ten tweede: gevalideerde JSON-LD-data. Ten derde: een mobiele LCP onder 1,8 seconde. Ten vierde: concrete casestudies met meetbare resultaten.',
            ],
          },
        ],
      },
      {
        id: 'bilingual-en-fr-global-accessibility',
        title: 'Toegankelijke Meertalige Websites Ontwerpen voor Europese en Globale Markten',
        category: 'Globale UX',
        date: 'Januari 2026',
        readTime: '4 min leestijd',
        author: 'MarketingWizards Design Team',
        excerpt:
          'Praktische richtlijnen voor tekstuitbreiding, WCAG AA-leesbaarheid, natuurlijke copywriting en internationale SEO in zes talen.',
        image: ASSETS.wireframeDesk,
        sections: [
          {
            heading: 'Houd Vanaf Dag Één Rekening met Tekstlengte',
            paragraphs: [
              'Nederlandse, Duitse, Franse en Spaanse teksten zijn vaak 15% tot 30% langer dan Engelse formuleringen. Knoppen en menu’s die te krap ontworpen zijn, breken al snel af bij vertaling.',
              'Door elk onderdeel al tijdens het ontwerpen in meerdere talen te testen, blijft de interface op elk scherm strak en evenwichtig.',
            ],
          },
          {
            heading: 'Technische Toegankelijkheid & Taalattributen',
            paragraphs: [
              'Echte internationale toegankelijkheid gaat verder dan vertalen: een dynamisch HTML lang-attribuut, 4,5:1 kleurcontrast en volledige toetsenbordnavigatie zorgen voor moeiteloos gebruik door iedereen.',
            ],
          },
        ],
      },
    ],
  },
  contactPage: {
    kicker: 'Neem Contact Op',
    heading: 'Vertel ons over uw project en groeidoelstellingen.',
    subheading:
      'Deel hieronder enkele details en een senior strateeg reageert binnen één werkdag—in uw voorkeurstaal—met eerste inzichten en vervolgstappen.',
    directHeading: 'Directe Kanalen',
    emailLabel: 'E-mail',
    phoneLabel: 'Telefoon',
    officeLabel: 'Hoofdkantoor',
    hoursLabel: 'Reactietijd',
    hoursValue: 'Binnen 1 werkdag (Ma–Vr, WET / CET)',
    languagesLabel: 'Advies in Talen',
    languagesValue: 'EN · FR · ES · IT · NL · DE',
    formHeading: 'Vraag een Projectofferte Aan',
    fields: {
      name: 'Volledige naam',
      namePlaceholder: 'Sander van Dijk',
      email: 'Zakelijk e-mailadres',
      emailPlaceholder: 'sander@bedrijf.nl',
      phone: 'Telefoonnummer',
      phonePlaceholder: '+212 661 40 37 38',
      postalCode: 'Postcode',
      postalCodePlaceholder: '90000',
      service: 'Gewenste hoofddienst',
      serviceOptions: [
        'Maatwerk Website-ontwerp & Ontwikkeling',
        'Technische SEO & AI-Zoekoptimalisatie',
        'E-Commerce Webshop (Shopify / WooCommerce)',
        'Betaalde Advertenties & Digitale Marketing',
        'Bedrijfs- & Executive Branding',
        'Website-onderhoud & Support',
      ],
      source: 'Hoe heeft u ons gevonden?',
      sourceOptions: [
        'Google Zoeken',
        'Zoekmachine-advertentie',
        'LinkedIn / Social Media',
        'Aanbeveling van klant',
        'Google Bedrijfsprofiel',
      ],
      message: 'Projectdetails',
      messagePlaceholder:
        'Vertel iets over uw huidige website, gewenste planning en belangrijkste bedrijfsdoelen...',
      submit: 'Aanvraag verzenden',
      submitting: 'Aanvraag verzenden...',
    },
    errors: {
      nameRequired: 'Vul alstublieft uw volledige naam in.',
      emailInvalid: 'Vul alstublieft een geldig e-mailadres in.',
      phoneInvalid: 'Vul alstublieft een geldig telefoonnummer in (minimaal 7 cijfers).',
      messageShort: 'Geef alstublieft een korte omschrijving van uw project (minimaal 15 tekens).',
    },
    success: {
      heading: 'Aanvraag verzonden — hartelijk dank.',
      body: 'Uw projectaanvraag is rechtstreeks verzonden naar info@marketingwizards.ma. Ons strategieteam reageert binnen één werkdag.',
      fallbackHeading: 'Klaar om via uw e-mailprogramma te verzenden.',
      fallbackBody:
        'Automatisch verzenden kon vanaf deze verbinding niet worden voltooid. Klik hieronder om uw vooraf ingevulde aanvraag rechtstreeks naar info@marketingwizards.ma te sturen.',
      sentToLabel: 'Ontvanger',
      openEmailApp: 'Open vooraf ingevulde e-mail aan info@marketingwizards.ma',
      summaryTitle: 'Overzicht van uw aanvraag',
      resetButton: 'Nog een aanvraag versturen',
    },
  },
  footer: {
    description:
      'MarketingWizards is een full-service bureau voor digitale marketing en webengineering dat bedrijven helpt groeien met maatwerkwebsites, technische SEO en meetbare campagnes.',
    navTitle: 'Bureau',
    servicesTitle: 'Diensten',
    contactTitle: 'Contact',
    serviceLinks: [
      { label: 'Maatwerk Webengineering', category: 'development' },
      { label: 'SEO & AI-Zoeken', category: 'seo' },
      { label: 'E-Commerce Oplossingen', category: 'commerce' },
      { label: 'Merkstrategie', category: 'branding' },
    ],
    languageLabel: 'Taal',
    copyright: '© 2026 MarketingWizards. Alle rechten voorbehouden.',
  },
};

import { SiteContent } from '../../types';
import { ASSETS } from '../shared';

export const deContent: SiteContent = {
  metaTitle: 'MarketingWizards — Agentur für Digitales Marketing, Web-Engineering & SEO',
  nav: {
    services: 'Leistungen',
    portfolio: 'Projekte',
    about: 'Über uns',
    blog: 'Einblicke',
    contact: 'Kontakt',
    cta: 'Angebot anfordern',
    skipToContent: 'Zum Hauptinhalt springen',
    menuLabel: 'Navigationsmenü öffnen',
    closeMenuLabel: 'Navigationsmenü schließen',
    switchLanguageLabel: 'Sprache auswählen',
  },
  hero: {
    kicker: 'Tanger, Marokko · Internationale Umsetzung in 6 Sprachen',
    headline: 'Websites und SEO-Strategien für messbares Unternehmenswachstum.',
    subheadline:
      'MarketingWizards entwickelt schnelle, konversionsstarke Websites, technische SEO-Architekturen und mehrsprachige Kampagnen für ambitionierte Unternehmen in Europa, der DACH-Region, Nordamerika und weltweit.',
    primaryCta: 'Beratung vereinbaren',
    secondaryCta: 'Projekte ansehen',
    imageAlt: 'Minimalistischer Arbeitsplatz mit einer responsiven MarketingWizards-Website auf einem Laptop',
    stats: [
      {
        value: '14+',
        label: 'Jahre Erfahrung',
        context: 'Web- & Wachstumssysteme seit 2012',
      },
      {
        value: '180+',
        label: 'Websites Realisiert',
        context: 'Mit React, WordPress, Webflow & Shopify',
      },
      {
        value: '+142%',
        label: 'Ø Organisches Wachstum',
        context: 'Gemessen über 6 Monate SEO-Betreuung',
      },
      {
        value: '6',
        label: 'Unterstützte Sprachen',
        context: 'EN · FR · ES · IT · NL · DE',
      },
    ],
  },
  capabilities: {
    kicker: 'Kernkompetenzen',
    heading: 'Design, Web-Engineering und Neukundengewinnung aus einer Hand.',
    subheading:
      'Jedes Projekt verbindet visuelle Klarheit mit technischer Geschwindigkeit und Sichtbarkeit in Suchmaschinen—ohne Lücke zwischen Markenauftritt und Vertriebserfolg.',
    viewAll: 'Alle Leistungen ansehen',
    items: [
      {
        id: 'custom-web',
        number: '01.',
        category: 'development',
        categoryLabel: 'Web-Engineering',
        title: 'Maßgeschneiderte & Dynamische Webentwicklung',
        summary:
          'Responsive Unternehmensplattformen, React-Oberflächen, WordPress-Systeme und datenbankgestützte Webanwendungen für Ladezeiten unter einer Sekunde und einfache Pflege.',
        deliverables: [
          'Maßarbeit mit React, WordPress, Webflow & Squarespace',
          'Dynamische PHP-, Node- & SQL-Portale mit Admin-Dashboards',
          'WCAG-AA-Barrierefreiheit & mehrsprachige Architektur',
          'Core-Web-Vitals-Optimierung & technische Qualitätssicherung',
        ],
        outcomeMetric: '95+ Lighthouse-Performanceziel bei jedem Livegang',
        featured: true,
        image: ASSETS.webflowWorkspace,
      },
      {
        id: 'seo-ai-search',
        number: '02.',
        category: 'seo',
        categoryLabel: 'SEO & KI-Suche',
        title: 'Technisches SEO & KI-Suchoptimierung',
        summary:
          'Datenbasierte organische Akquise aus technischen Crawl-Audits, strukturierten Schema-Daten, Fachinhalten und Sichtbarkeit in modernen KI-gestützten Suchsystemen.',
        deliverables: [
          'Vollständige technische Crawl- & Indexierungsarchitektur',
          'Semantische On-Page-Struktur & Keyword-Strategie',
          'Strukturierte Daten (JSON-LD) & KI-Suchsichtbarkeit',
          'Lokales, nationales & mehrsprachiges internationales SEO',
        ],
        outcomeMetric: '+140% qualifizierte organische Besuche in 6 Monaten',
        featured: true,
      },
      {
        id: 'ecommerce',
        number: '03.',
        category: 'commerce',
        categoryLabel: 'E-Commerce',
        title: 'Konversionsstarke Online-Shops',
        summary:
          'Leistungsfähige Shops auf Shopify, WooCommerce und BigCommerce, die Kaufabbrüche reduzieren, komplexe Kataloge strukturieren und den Warenkorbwert steigern.',
        deliverables: [
          'Optimierte Produktseiten- & Checkout-UX',
          'Mehrwährungs- & mehrsprachige Shop-Konfiguration',
          'Zahlungs-, Versand- & ERP-Anbindung',
        ],
        outcomeMetric: 'Durchschnittlich 28% weniger Checkout-Abbrüche',
        image: ASSETS.ecommerceMockup,
      },
      {
        id: 'digital-marketing',
        number: '04.',
        category: 'seo',
        categoryLabel: 'Wachstumskampagnen',
        title: 'Performance-Werbung & Social Media',
        summary:
          'Disziplinierte Suchmaschinenwerbung, Social Ads und Landingpage-Tests ausgerichtet auf Kosten pro qualifiziertem Lead und messbare Kapitalrendite.',
        deliverables: [
          'Google-Ads- & Meta-Kampagnenarchitektur',
          'Dedizierte Konversions-Landingpages',
          'Attributionstracking & monatliches ROI-Reporting',
        ],
        outcomeMetric: '3,4x mediane Rendite auf Werbeausgaben',
      },
      {
        id: 'ceo-branding',
        number: '05.',
        category: 'branding',
        categoryLabel: 'Markenstrategie',
        title: 'Unternehmens- & Executive-Branding',
        summary:
          'Positionierungssysteme für Gründer, Geschäftsführungen und wachsende Unternehmen, die visuelles Design, Sprache und digitale Autorität vereinen.',
        deliverables: [
          'Executive-Positionierung & Botschaftsarchitektur',
          'Visuelle Identität & Typografie-Richtlinien',
          'Thought-Leadership-Hubs & digitale Pressemappen',
        ],
        outcomeMetric: 'Konsistente Markenwirkung an jedem Kontaktpunkt',
      },
      {
        id: 'maintenance',
        number: '06.',
        category: 'development',
        categoryLabel: 'Laufende Betreuung',
        title: 'Website-Wartung, Sicherheit & Support',
        summary:
          'Proaktives Monitoring, Sicherheitsupdates, Geschwindigkeitsoptimierung, schnelle Fehlerbehebung und kontinuierliche Weiterentwicklung für verlässlichen Betrieb.',
        deliverables: [
          'Tägliche automatische Backups & Sicherheits-Hardening',
          'Schnelle Fehlerbehebung & CMS-Updates',
          'Monatliche Performance- & Verfügbarkeitsberichte',
        ],
        outcomeMetric: '99,9% Verfügbarkeits-SLA mit Prioritätssupport',
      },
    ],
  },
  featuredWork: {
    kicker: 'Ausgewählte Projekte',
    heading: 'Praxiserprobte Webprojekte in Luxus-Interieur, europäischer Personalvermittlung und globalen Marken.',
    subheading:
      'Entdecken Sie echte Websites und Kampagnen unseres Teams. Wählen Sie ein Projekt aus, um Umfang, Ergebnisse und die Live-Website anzusehen.',
    viewAll: 'Gesamtes Portfolio ansehen',
    inspectProject: 'Fallstudie ansehen',
    visitLiveSite: 'Website besuchen',
  },
  process: {
    kicker: 'Arbeitsweise',
    heading: 'Wie wir Strategie in ein leistungsstarkes digitales Asset verwandeln.',
    subheading:
      'Ein transparenter Ablauf in vier Phasen, der Rätselraten beseitigt, Zeitpläne schützt und jede Gestaltungsentscheidung an klaren Geschäftszielen ausrichtet.',
    steps: [
      {
        number: '01',
        title: 'Analyse & Kommerzielles Audit',
        description:
          'Wir prüfen Ihre bestehende Website, SEO-Präsenz, Wettbewerber und Kundenreise, um konkrete KPIs, Seitenstruktur und mehrsprachige Prioritäten festzulegen.',
        deliverable: 'Strategiepapier & Technische Sitemap',
      },
      {
        number: '02',
        title: 'Interface- & Markenarchitektur',
        description:
          'Wir gestalten barrierefreie, maßgeschneiderte Layouts passend zu Ihrer Marke—mit klarer Hierarchie, angenehmem Lesefluss und präzisen Konversionspfaden.',
        deliverable: 'Interaktives Designsystem & Prototypen',
      },
      {
        number: '03',
        title: 'Full-Stack-Entwicklung & SEO',
        description:
          'Mit modernen Frameworks und sauberem semantischem HTML entwickeln wir schnelle, responsive Seiten inklusive technischem SEO, Schema-Markup und Analytics.',
        deliverable: 'Staging-Umgebung & Core-Web-Vitals-Prüfung',
      },
      {
        number: '04',
        title: 'Livegang & Kontinuierliches Wachstum',
        description:
          'Nach dem Launch überwachen wir Suchpositionen, optimieren Konversionsraten und sorgen für fortlaufende Sicherheit und technischen Support.',
        deliverable: 'Deployment & Monatlicher Wachstumsbericht',
      },
    ],
  },
  whyUs: {
    kicker: 'Warum MarketingWizards',
    heading: 'Senior-Umsetzung ohne Agentur-Overhead.',
    subheading:
      'Kunden bleiben langfristig bei uns, weil wir klar kommunizieren, Termine einhalten und wartbare digitale Systeme schaffen, die über Jahre an Wert gewinnen.',
    imageAlt: 'UX-Wireframes in einem Notizbuch neben einem Smartphone auf einem Holztisch',
    points: [
      {
        title: 'Geschäftserfolg Zuerst',
        description:
          'Jede Seite orientiert sich an Nutzerintention, Lead-Qualifizierung und klaren Handlungsaufforderungen—statt an kurzlebigen Designspielereien.',
      },
      {
        title: '14+ Jahre Multi-Plattform-Expertise',
        description:
          'Fundierte Praxis in React, WordPress, Shopify, Webflow, Squarespace und PHP/SQL ermöglicht eine objektive Technologieempfehlung für Ihr Team.',
      },
      {
        title: 'Europäische & Globale Barrierefreiheit',
        description:
          'Von Europa und der DACH-Region bis Nordamerika erstellen wir mehrsprachige Websites mit sauberem hreflang-SEO und WCAG-AA-Konformität.',
      },
      {
        title: 'Direkte Verantwortung von Anfang bis Ende',
        description:
          'Von der ersten Analyse bis zur laufenden Wartung sprechen Sie direkt mit den Strategen und Entwicklern, die Ihr Projekt umsetzen.',
      },
    ],
  },
  testimonials: {
    kicker: 'Kundenstimmen',
    heading: 'Messbare Ergebnisse unserer Partnerunternehmen.',
    subheading:
      'Langfristige Partnerschaften auf Basis technischer Zuverlässigkeit, klarer Berichte und stetigen Lead-Wachstums.',
    items: [
      {
        id: 'ryan',
        quote:
          'MarketingWizards hat unsere Website neu aufgebaut und unsere digitale Neukundengewinnung strukturiert. Innerhalb eines Quartals verdoppelten sich unsere qualifizierten Anfragen bei sinkenden Lead-Kosten.',
        author: 'Ryan Brooks',
        role: 'Geschäftsführer',
        company: 'Brooks Advisory Group',
        outcome: '2,1x Qualifizierte Leads / Monat',
      },
      {
        id: 'olivia',
        quote:
          'Das Team verband präzises Web-Engineering mit disziplinierten Such- und Werbekampagnen. Unsere Sichtbarkeit in den Kernmärkten wuchs kontinuierlich bei voller Transparenz.',
        author: 'Olivia Carter',
        role: 'VP Growth',
        company: 'Veridian Commerce',
        outcome: '+138% Organischer Umsatz in 6 Mon.',
      },
      {
        id: 'emily',
        quote:
          'Unsere veraltete Website kostete uns Glaubwürdigkeit bei Großkunden. Der neue Auftritt lädt unter einer Sekunde und steigerte unsere Demo-Buchungen sofort spürbar.',
        author: 'Emily Parker',
        role: 'Gründerin',
        company: 'Northstar Logistics',
        outcome: '+64% Beratungsbuchungen',
      },
      {
        id: 'daniel',
        quote:
          'Besonders überzeugend war die Verbindung aus Markenpositionierung, technischem SEO und sauberer Entwicklung. Unsere Website spiegelt jetzt unseren Anspruch wider und bringt jeden Monat neue Mandate.',
        author: 'Daniel Walker',
        role: 'Geschäftsführender Partner',
        company: 'Walker & Co. Architecture',
        outcome: 'Top-3-Rankings für 18 Kernbegriffe',
      },
      {
        id: 'sophia',
        quote:
          'Proaktiv, klar in der Kommunikation und technisch sehr versiert. MarketingWizards modernisierte unseren gesamten Webauftritt und schuf endlich Klarheit über den Kampagnen-ROI.',
        author: 'Sophia Mitchell',
        role: 'Marketingleiterin',
        company: 'Meridian Health Clinics',
        outcome: '3,6x Verifizierter Kampagnen-ROAS',
      },
      {
        id: 'michael',
        quote:
          'Durch den technischen SEO-Relaunch überholen wir heute langjährige Wettbewerber und gewinnen qualifizierte B2B-Kunden in mehreren internationalen Zielmärkten.',
        author: 'Michael Thompson',
        role: 'Betriebsleiter',
        company: 'Apex Global Supply',
        outcome: '+165% Internationaler Organischer Traffic',
      },
    ],
  },
  ctaBand: {
    kicker: 'Projekt Starten',
    heading: 'Bereit für einen schnelleren, konversionsstärkeren Webauftritt?',
    subheading:
      'Vereinbaren Sie ein kostenloses 30-minütiges Erstgespräch. Wir prüfen Ihre aktuelle Website, zeigen sofortige SEO-Potenziale auf und skizzieren einen klaren Fahrplan.',
    primaryCta: 'Kostenlose Beratung anfragen',
    secondaryCta: 'Fallstudien entdecken',
  },
  servicesPage: {
    kicker: 'Leistungen & Technologie-Stack',
    heading: 'Ganzheitliches Web-Engineering, Suchmaschinenoptimierung und Markenwachstum.',
    subheading:
      'Filtern Sie unsere Leistungen nach Fachbereich, um Lieferumfang, Plattformkompetenz und unsere SEO-Methodik einzusehen.',
    filterAll: 'Alle Leistungen',
    filterDev: 'Web-Engineering',
    filterSeo: 'SEO & Wachstum',
    filterCommerce: 'E-Commerce',
    filterBranding: 'Branding',
    deliverablesLabel: 'Enthaltene Leistungen',
    requestServiceCta: 'Leistung anfragen',
    platformsHeading: 'Plattformen & Frameworks, Die Wir Entwickeln',
    platformsSubheading:
      'Ob maßgeschneiderte React-Webanwendung, redaktionelle Webflow-Seite oder skalierbarer WordPress- oder Shopify-Shop—wir liefern sauberen, wartbaren Code.',
    platforms: [
      {
        name: 'React & Tailwind CSS',
        role: 'Moderne Webanwendungen',
        description: 'Schnelle, komponentenbasierte Oberflächen mit mehrsprachigem Routing, Barrierefreiheit und API-Integrationen.',
      },
      {
        name: 'WordPress & WooCommerce',
        role: 'Flexibles CMS & Publishing',
        description: 'Schlanke Custom-Themes, hohe Sicherheit, Caching-Architektur und einfache redaktionelle Pflege.',
      },
      {
        name: 'Webflow',
        role: 'Designorientierte Marketing-Sites',
        description: 'Pixelgenaue responsive Websites mit strukturierten CMS-Sammlungen für eigenständige Marketingteams.',
      },
      {
        name: 'Shopify & BigCommerce',
        role: 'Skalierbarer E-Commerce',
        description: 'Online-Shops optimiert für schnellen mobilen Checkout, mehrere Währungen und Kundenbindung.',
      },
      {
        name: 'Squarespace & Wix Studio',
        role: 'Schnelle Marken-Launches',
        description: 'Saubere Redesigns, technische Migrationen, CSS/JS-Erweiterungen und On-Page-SEO-Strukturierung.',
      },
      {
        name: 'Dynamisches PHP, Node & SQL',
        role: 'Individuelle Unternehmensportale',
        description: 'Mitgliederportale, Admin-Dashboards, Datenbankoptimierung und CRM-Automatisierung.',
      },
    ],
    seoHeading: 'Unser 4-Säulen-Framework für SEO & KI-Suche',
    seoSubheading:
      'Nachhaltige Rankings erfordern technische Präzision, relevante Fachinhalte und externe Autorität im Zusammenspiel.',
    seoPillars: [
      {
        number: '01.',
        title: 'Technisches SEO & Performance',
        description: 'Crawl-Engpässe beseitigen und blitzschnelle Ladezeiten auf Desktop und Mobilgeräten liefern.',
        items: [
          'Core Web Vitals & Medienkompression',
          'XML-Sitemaps, Canonicals & Crawl-Budget-Optimierung',
          'Strukturierte JSON-LD-Daten für Google & KI-Suche',
          'Saubere mehrsprachige hreflang-Implementierung',
        ],
      },
      {
        number: '02.',
        title: 'On-Page-Architektur & Semantik',
        description: 'Jede Zielseite präzise auf kommerzielle Suchintention und klare Themenstruktur ausrichten.',
        items: [
          'Intentionsbasierte Keyword- & Themencluster',
          'Semantische Überschriftenhierarchie & Metadaten',
          'Strategische interne Verlinkung für Seitenautorität',
          'Konversionsorientierte Seitenstruktur & klare CTAs',
        ],
      },
      {
        number: '03.',
        title: 'Inhalte & KI-Suchbereitschaft',
        description: 'Verlässliche, klar strukturierte Antworten veröffentlichen, die in klassischen und KI-Ergebnissen überzeugen.',
        items: [
          'Redaktionspläne für kaufstarke Suchanfragen',
          'Muttersprachliche Lokalisierung für europäische Märkte',
          'Klare Entitäten und überprüfbare Kennzahlen',
          'Laufende Aktualisierung wichtiger Zielseiten',
        ],
      },
      {
        number: '04.',
        title: 'Externe Autorität & Lokale Sichtbarkeit',
        description: 'Nachhaltige Vertrauenssignale aufbauen, die Ihre Domain-Autorität dauerhaft stärken.',
        items: [
          'Digitale PR & relevante redaktionelle Backlinks',
          'Google-Unternehmensprofil & konsistente lokale Einträge',
          'Wettbewerbsanalyse zu Autoritätslücken',
          'Transparente monatliche Ranking- & Lead-Berichte',
        ],
      },
    ],
  },
  portfolioPage: {
    kicker: 'Kundenportfolio',
    heading: 'Ausgewählte Websites für Klarheit, Geschwindigkeit und Konversion.',
    subheading:
      'Jede Vorschau zeigt ein reales Kundenprojekt unseres Teams. Klicken Sie auf ein Projekt für Details, Lieferumfang und Live-Link.',
    filters: {
      all: 'Alle Projekte',
      web: 'Webdesign',
      ecommerce: 'E-Commerce',
      branding: 'Marke & Redaktion',
      multilingual: 'Mehrsprachig',
    },
    modal: {
      close: 'Vorschau schließen',
      challenge: 'Die Herausforderung',
      solution: 'Unser Ansatz',
      deliverables: 'Wesentliche Leistungen',
      platform: 'Plattform',
      impact: 'Gemessenes Ergebnis',
      startSimilar: 'Ähnliches Projekt starten',
      visitLiveSite: 'Live-Website besuchen',
      scrollHint: 'In der Vorschau scrollen, um das gesamte Layout anzusehen',
    },
    items: [
      {
        id: 'luxury-design-tangier',
        title: 'Luxury Design',
        client: 'Luxury Design — Tanger',
        industry: 'Innenarchitektur, Maßmöbel & Küchen',
        category: 'branding',
        categoryLabel: 'Marke & Redaktion',
        platform: 'Mehrsprachiges Web, SEO & Markenkampagnen',
        metric: '+155% Qualifizierte Showroom-Anfragen in 6 Mon.',
        summary:
          'Mehrsprachige Flaggschiff-Website, technische SEO-Architektur und digitale Markenkampagnen für Tangers führendes Haus für Innenarchitektur, moderne Küchen und Maßmöbel.',
        challenge:
          'Luxury Design benötigte einen hochwertigen digitalen Showroom, der Wohn-, Hotel- und Objektprojekte stilvoll präsentiert und qualifizierte Anfragen aus Marokko und Europa gewinnt.',
        solution:
          'Wir entwickelten eine schnelle mehrsprachige Plattform gegliedert nach Kernbereichen (Maßmöbel, moderne Küchen, Parkett, Textilien und Outdoor), unterstützt durch regionales SEO und digitale Kampagnen.',
        deliverables: [
          'Webdesign & Entwicklung',
          'Technisches SEO & Suchmaschinenmarketing',
          'Mehrsprachige Website-Einrichtung',
          'Branding & Digitale Kampagnen',
        ],
        image: ASSETS.portfolio.luxuryDesign,
        imageFit: 'center',
        liveUrl: 'https://www.luxurydesign.ma/fr/',
        featured: true,
      },
      {
        id: 'fisa-bv-netherlands',
        title: 'FISA BV',
        client: 'FISA BV — Utrecht, Niederlande',
        industry: 'Personalvermittlung Transport, Logistik & Verwaltung',
        category: 'multilingual',
        categoryLabel: 'Mehrsprachig',
        platform: 'Individuelles Web, SEO & Recruiting-Kampagnen',
        metric: '+128% Qualifizierte Arbeitgeber- & Bewerberleads',
        summary:
          'Konversionsorientierte Unternehmenswebsite, Suchmaschinenmarketing und digitales Branding für einen niederländischen Personaldienstleister mit Fokus auf Transport, Logistik und Verwaltung.',
        challenge:
          'Im wettbewerbsintensiven niederländischen Personalmarkt brauchte FISA BV eine schnelle, vertrauenswürdige Website, die Logistikunternehmen und mobile Bewerber gleichermaßen überzeugt.',
        solution:
          'Wir realisierten eine klare europäische B2B-Webpräsenz mit Mehrsprachigkeitsarchitektur, gezieltem Suchmaschinenmarketing für Transportberufe und konsistenten Employer-Branding-Kampagnen.',
        deliverables: [
          'Webdesign & Entwicklung',
          'SEO & Suchmaschinenmarketing',
          'Mehrsprachige Website-Einrichtung',
          'Branding & Digitale Kampagnen',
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
        industry: 'Architektur & Innenarchitektur',
        category: 'web',
        categoryLabel: 'Webdesign',
        platform: 'Individuelles Responsive Web',
        metric: '+84% Private Projektanfragen in 4 Mon.',
        summary:
          'Redaktionelles Architekturportfolio auf dunklem Hintergrund für anspruchsvolle Wohnprojekte und großformatige Raumfotografie.',
        challenge:
          'Das Büro suchte ein zurückhaltendes digitales Portfolio, in dem Architekturfotografie ohne visuelle Ablenkung wirkt.',
        solution:
          'Wir entwickelten ein minimalistisches Raster mit fixierten Projektbeschreibungen, schnellen progressiven WebP-Galerien und direkter Kontaktführung.',
        deliverables: ['Redaktionelles Webdesign', 'Progressive Bildergalerie', 'Mobile Navigation', 'Technisches SEO'],
        image: ASSETS.portfolio.trussHaus,
        featured: false,
      },
      {
        id: 'enueke-foundation',
        title: 'Enueke Foundation',
        client: 'Enueke Foundation',
        industry: 'Bildung & Jugend-NGO',
        category: 'multilingual',
        categoryLabel: 'Mehrsprachig',
        platform: 'Zweisprachige Webplattform FR / EN',
        metric: '+112% Internationale Partnerbewerbungen',
        summary:
          'Zweisprachige französisch-englische Stiftungswebsite zur Förderung moderner Bildung und junger Führungskräfte in Westafrika.',
        challenge:
          'Die Stiftung brauchte eine glaubwürdige, barrierefreie Webpräsenz für frankophone Bildungspartner sowie internationale Förderer.',
        solution:
          'Wir schufen eine klare redaktionelle Hierarchie mit Sprachumschalter, strukturierten Programmsäulen und reibungslosen Bewerbungswegen.',
        deliverables: ['Zweisprachige FR/EN-Struktur', 'Programmübersicht', 'Bewerbungsprozesse', 'WCAG-Barrierefreiheit'],
        image: ASSETS.portfolio.enueke,
        featured: true,
      },
      {
        id: 'goldenberry-farms',
        title: 'Goldenberry Farms',
        client: 'Goldenberry Farms',
        industry: 'Agrar-Export & Rückverfolgbarkeit',
        category: 'multilingual',
        categoryLabel: 'Mehrsprachig',
        platform: 'Mehrsprachiges WordPress',
        metric: '+95% B2B-Importeuranfragen',
        summary:
          'Mehrsprachige Markenplattform, die lückenlose Lieferketten-Rückverfolgbarkeit vom Anbau bis zum internationalen Handel zeigt.',
        challenge:
          'Internationale Großhändler benötigten schnellen Zugriff auf Herkunftsnachweise, Exportzertifikate und saisonale Kataloge in mehreren Sprachen.',
        solution:
          'Wir kombinierten klares Storytelling mit mehrsprachiger Lokalisierung, Produktkatalogen und direkter B2B-Anfrageerfassung.',
        deliverables: ['Mehrsprachige Lokalisierung', 'Rückverfolgbarkeits-Story', 'Produktkatalog', 'B2B-Leadgenerierung'],
        image: ASSETS.portfolio.goldenberry,
        featured: false,
      },
      {
        id: 'garrett-field-estancia',
        title: 'Garrett Field Estancia',
        client: 'Garrett Field',
        industry: 'Exklusive Eventlocation & Polo-Anwesen',
        category: 'branding',
        categoryLabel: 'Marke & Redaktion',
        platform: 'Squarespace Individuell',
        metric: '3,2x Mehr Gebuchte Besichtigungen',
        summary:
          'Elegante Heritage-Website für ein historisches Polo-Anwesen und luxuriöse Hochzeitslocation seit 1959.',
        challenge:
          'Den historischen Charakter des Anwesens vermitteln und gleichzeitig Besichtigungsanfragen für Eventplaner vereinfachen.',
        solution:
          'Wir verbanden klassische redaktionelle Typografie mit kuratierten Galerien, eingebettetem Video und klarer Anfrageführung.',
        deliverables: ['Marken-Webdesign', 'Kuratierte Mediengalerien', 'Video-Integration', 'Besichtigungsfunnel'],
        image: ASSETS.portfolio.garrettField,
      },
      {
        id: 'sharlas-law',
        title: "Sharla's Law, PL",
        client: 'Sharla J. Edwards, Esq.',
        industry: 'Kanzlei für Marken- & Urheberrecht',
        category: 'branding',
        categoryLabel: 'Marke & Redaktion',
        platform: 'Individuelles WordPress-Theme',
        metric: '+76% Vereinbarte Erstberatungen',
        summary:
          'Souveräne Kanzleiplattform für Unternehmer, Kreative und Markeninhaber im Bereich geistiges Eigentum und Vertragsrecht.',
        challenge:
          'Juristische Kompetenz und Seriosität ausstrahlen und zugleich nahbar für kreative Gründer bleiben.',
        solution:
          'Wir entwickelten ein kontrastreiches Executive-Layout mit klaren Rechtsgebieten, Referenzen und direkter Terminbuchung.',
        deliverables: ['Executive-Positionierung', 'Rechtsgebiete-Architektur', 'Beratungsfunnel', 'Lokales Kanzlei-SEO'],
        image: ASSETS.portfolio.sharlasLaw,
      },
      {
        id: 'cult-aesthetics',
        title: 'CULT Aesthetics Conferences',
        client: 'CULT Aesthetics',
        industry: 'Ästhetische Medizin & Fachkongresse',
        category: 'ecommerce',
        categoryLabel: 'E-Commerce',
        platform: 'Shopify & Event-Ticketing',
        metric: 'Ausverkaufte Kongresse in 3 Wochen',
        summary:
          'Redaktionelle Konferenz- und Mitgliederwebsite für den Ticketverkauf exklusiver Fortbildungen an approbierte Fachkräfte.',
        challenge:
          'Schnellen Ticketabverkauf für exklusive medizinische Retreats erzielen und Teilnahmekriterien eindeutig kommunizieren.',
        solution:
          'Wir gestalteten eine strukturierte Konversionsseite mit Lehrplan, Zulassungskriterien, Leistungsumfang und Einladungsanfrage.',
        deliverables: ['Event-Konversionsseite', 'Ticket- & Mitgliederflow', 'Editorial-Fotogalerie', 'E-Mail-Erfassung'],
        image: ASSETS.portfolio.cultAesthetics,
      },
      {
        id: 'allison-villa',
        title: 'Allison Villa — Executive Praxis',
        client: 'Allison Villa',
        industry: 'Coaching, Podcast & Digitale Programme',
        category: 'branding',
        categoryLabel: 'Marke & Redaktion',
        platform: 'Individuelles CMS & Quiz-Funnel',
        metric: '+120% Wartelisten-Anmeldungen',
        summary:
          'Ruhiger Personal-Brand-Hub, der Coaching-Programme, Podcast, Blog und einen interaktiven Orientierungs-Quiz verbindet.',
        challenge:
          'Einzelberatung, Online-Programme, Podcast-Folgen und Newsletter-Wachstum in einer stimmigen Plattform bündeln.',
        solution:
          'Wir gestalteten eine warme redaktionelle Oberfläche mit klarer Führung zwischen Programmen, Quiz und Fachbeiträgen.',
        deliverables: ['Personal-Brand-System', 'Interaktiver Quiz-Funnel', 'Podcast- & Blog-Hub', 'SEO-Optimierung'],
        image: ASSETS.portfolio.allisonVilla,
      },
      {
        id: 'torren-foot',
        title: 'Torren Foot — Welttournee-Hub',
        client: 'Torren Foot Management',
        industry: 'Musik & Live-Entertainment',
        category: 'ecommerce',
        categoryLabel: 'E-Commerce',
        platform: 'Individuelles Web & Seated Ticketing',
        metric: '+58% Direkte Fan-Registrierungen',
        summary:
          'Kontrastreicher Tournee- und Fan-Hub mit internationalen Festivalterminen, direktem Ticketkauf und Fan-Anmeldung.',
        challenge:
          'Mobilen Festival-Traffic ohne Verzögerung in Ticketverkäufe und eigene E-Mail-/SMS-Anmeldungen umwandeln.',
        solution:
          'Wir entwickelten eine dunkle Mobile-First-Plattform mit aktuellem Seated-Tourplan und schnellem Anmeldemodul.',
        deliverables: ['Individuelle Künstler-Website', 'Live-Ticket-API', 'Fan-Akquise-Funnel', 'Ladezeit-Tuning'],
        image: ASSETS.portfolio.torrenFoot,
      },
      {
        id: 'why-oh-why-music',
        title: 'Why Oh Why Music',
        client: 'Why Oh Why Studios',
        industry: 'Film- & TV-Komposition',
        category: 'web',
        categoryLabel: 'Webdesign',
        platform: 'Individuelles Portfolio-CMS',
        metric: 'Medienarchiv lädt in < 1,2s',
        summary:
          'Übersichtliches Kompositionsarchiv für Originalmusik aus Produktionen für HBO, Viceland und internationale Dokumentationen.',
        challenge:
          'Dutzende TV-Credits und Audio-/Videoreels für Music Supervisors schnell und ohne lange Ladezeiten zugänglich machen.',
        solution:
          'Wir bauten ein leichtgewichtiges Archiv-Grid mit Lazy-Loading-Vorschauen, Komponistenverzeichnis und direktem Lizenzkontakt.',
        deliverables: ['Medienarchiv-Grid', 'Komponisten-CMS', 'Lazy-Load-Optimierung', 'Lizenz-Anfrageprozess'],
        image: ASSETS.portfolio.whyOhWhy,
      },
    ],
  },
  aboutPage: {
    kicker: 'Über MarketingWizards',
    heading: 'Vierzehn Jahre technisches Handwerk verbunden mit geschäftlichem Wachstum.',
    subheading:
      'Wir sind eine multidisziplinäre Digitalagentur, die Gründer, mittelständische Unternehmen und internationale Organisationen dabei unterstützt, ihre Website zu einem verlässlichen Wachstumsmotor auszubauen.',
    storyHeading: 'Aufgebaut auf Disziplin, Klarheit und messbaren Ergebnissen.',
    storyParagraphs: [
      'MarketingWizards entstand aus einer klaren Beobachtung: Zu viele Unternehmen investieren in Websites, die am ersten Tag gut aussehen, aber in Suchmaschinen nicht ranken, mobil zu langsam laden oder Besucher nicht überzeugen.',
      'Seit über 14 Jahren haben unsere Strategen, Designer und Entwickler mehr als 180 Produktiv-Websites und kanalübergreifende SEO-Kampagnen auf React, WordPress, Webflow, Shopify und individuellen Datenbankplattformen umgesetzt.',
      'Von unserem Hauptsitz in Tanger, Marokko aus begleiten wir Kunden in Europa, der DACH-Region, Nordamerika und MENA in sechs Sprachen—mit direkter Kommunikation, transparenten Zahlen und langlebiger Technik.',
    ],
    imageAlt: 'MarketingWizards UX-Skizzenbuch und mobiles Prototyp-Modell auf einem Holztisch',
    valuesHeading: 'Unsere Arbeitsprinzipien',
    values: [
      {
        number: '01.',
        title: 'Klarheit Vor Komplexität',
        description:
          'Verständliche Strategie, aufgeräumte Oberflächen und wartbarer Code, den Ihr eigenes Team problemlos nutzen kann.',
      },
      {
        number: '02.',
        title: 'Performance ist Teil des Designs',
        description:
          'Ladegeschwindigkeit, Barrierefreiheit und SEO-Indexierbarkeit werden von Anfang an eingebaut—niemals nachträglich geflickt.',
      },
      {
        number: '03.',
        title: 'Gemessen am Umsatzbeitrag',
        description:
          'Wir bewerten Projekte anhand qualifizierter Leads, organischer Sichtbarkeit und Konversionssteigerung statt leerer Kennzahlen.',
      },
      {
        number: '04.',
        title: 'Bereit für Europa & Internationale Märkte',
        description:
          'Unterstützung in Englisch, Französisch, Spanisch, Italienisch, Niederländisch und Deutsch sorgt für präzise Kommunikation über Grenzen hinweg.',
      },
    ],
    globalHeading: 'Internationale Reichweite, Lokale Präzision',
    globalDescription:
      'Von unserem Hauptsitz in Tanger, Marokko aus unterstützen wir internationale Teams in Europa, Nordamerika, dem Nahen Osten und Afrika.',
    regions: [
      {
        city: 'Tanger, Marokko',
        region: 'Hauptsitz',
        focus: 'Strategisches Marketing, Web-Engineering, SEO/SEM & mehrsprachiger Hub',
      },
      {
        city: 'Europa & DACH / Benelux',
        region: 'Europäische Märkte',
        focus: 'Lokalisierung in DE, NL, FR, ES & IT, europäische Barrierefreiheit & B2B-Wachstum',
      },
      {
        city: 'Nordamerika & International',
        region: 'Globale Umsetzung',
        focus: 'Grenzüberschreitender E-Commerce, dynamische Portale & dedizierter Support',
      },
    ],
  },
  blogPage: {
    kicker: 'Einblicke & Leitfäden',
    heading: 'Praxiswissen zu Web-Engineering, SEO und internationalem Wachstum.',
    subheading:
      'Technische Leitfäden und strategische Frameworks aus der täglichen Praxis unserer Entwickler und Marketingstrategen.',
    readArticle: 'Artikel lesen',
    backToAll: 'Zurück zu allen Artikeln',
    relatedHeading: 'Weiterlesen',
    posts: [
      {
        id: 'dynamic-website-design-redesign-seo',
        title: 'Dynamisches Webdesign, Relaunch und SEO: Plattformen, die skalieren',
        category: 'Web-Engineering',
        date: 'März 2026',
        readTime: '5 Min. Lesezeit',
        author: 'MarketingWizards Engineering Team',
        excerpt:
          'Wie datengetriebene Architektur, modulare React-Komponenten und strukturiertes SEO aus einer statischen Website ein skalierbares Geschäftssystem machen.',
        image: ASSETS.dynamicDesign,
        sections: [
          {
            heading: 'Warum Starre Templates Schnell an Grenzen Stoßen',
            paragraphs: [
              'Viele Unternehmen starten mit festen Vorlagen, um rasch online zu gehen. Nach einem Jahr scheitern Marketingteams oft daran, mehrsprachige Zielseiten zu erstellen, CRM-Systeme anzubinden oder Kataloge ohne Layoutfehler zu pflegen.',
              'Eine dynamische Architektur trennt strukturierte Inhalte sauber von der Darstellung—so veröffentlichen Teams neue Projekte und Sprachversionen bei konstant schnellen Core Web Vitals.',
            ],
          },
          {
            heading: 'SEO-Wert Beim Relaunch Schützen',
            paragraphs: [
              'Zu den teuersten Fehlern bei einem Website-Relaunch zählt der Verlust gewachsener Rankings durch geänderte URLs, entfernte Metadaten oder fehlende 301-Weiterleitungen.',
              'Bei MarketingWizards beginnt jeder Relaunch mit einem vollständigen URL-Crawl, einem verkehrsgewichteten Weiterleitungsplan und Schema-Prüfungen vor dem Livegang.',
            ],
          },
          {
            heading: 'Kontinuierliche Weiterentwicklung Nach dem Start',
            paragraphs: [
              'Leistungsstarke Websites entwickeln sich laufend weiter. Modularer Code in Verbindung mit monatlichen Auswertungen verbessert Überschriften, Formulare und Suchpositionen systematisch.',
            ],
          },
        ],
      },
      {
        id: 'ai-search-optimization-technical-seo',
        title: 'Technisches SEO & KI-Suchoptimierung: Sichtbarkeit im Jahr 2026 gewinnen',
        category: 'Suchstrategie',
        date: 'Februar 2026',
        readTime: '6 Min. Lesezeit',
        author: 'MarketingWizards Search Practice',
        excerpt:
          'Wie sauberes semantisches HTML, JSON-LD-Entitäten und faktenbasierte Inhalte sowohl in klassischen Suchergebnissen als auch in KI-Antworten überzeugen.',
        image: ASSETS.webflowWorkspace,
        sections: [
          {
            heading: 'Wie Sich die Online-Recherche Verändert Hat',
            paragraphs: [
              'Entscheider vergleichen Anbieter heute sowohl über klassische organische Treffer als auch über KI-generierte Zusammenfassungen. Technische Klarheit und belegbare Expertise bleiben dabei das Fundament.',
              'Überladene Seiten mit vagen Floskeln verlieren an Sichtbarkeit. Schnelle, sauber gegliederte Seiten mit konkreten Antworten gewinnen Zitate und kaufbereite Besucher.',
            ],
          },
          {
            heading: 'Vier Entscheidende Technische Grundlagen',
            paragraphs: [
              'Erstens eine klare Überschriftenstruktur und sprechende interne Links. Zweitens validierte JSON-LD-Daten. Drittens ein mobiler LCP unter 1,8 Sekunden. Viertens reale Fallstudien mit nachvollziehbaren Kennzahlen.',
            ],
          },
        ],
      },
      {
        id: 'bilingual-en-fr-global-accessibility',
        title: 'Barrierefreie Mehrsprachige Websites für Europäische und Globale Märkte gestalten',
        category: 'Globale UX',
        date: 'Januar 2026',
        readTime: '4 Min. Lesezeit',
        author: 'MarketingWizards Design Team',
        excerpt:
          'Praxistipps zu Textexpansion, WCAG-AA-Kontrast, muttersprachlichen Texten und internationalem SEO in sechs Sprachen.',
        image: ASSETS.wireframeDesk,
        sections: [
          {
            heading: 'Textlängen von Anfang an Einplanen',
            paragraphs: [
              'Deutsche, französische oder spanische Oberflächentexte sind oft 15% bis 30% länger als englische Begriffe. Zu knapp bemessene Buttons und Menüs brechen bei Übersetzungen schnell um.',
              'Indem wir jede Komponente frühzeitig in mehreren Sprachen prüfen, bleibt das Layout auf Desktop und Smartphone harmonisch und präzise.',
            ],
          },
          {
            heading: 'Technische Barrierefreiheit & Sprachattribute',
            paragraphs: [
              'Internationale Zugänglichkeit umfasst weit mehr als Übersetzung: ein dynamisch aktualisiertes HTML-lang-Attribut, 4,5:1-Farbkontrast und durchgängige Tastaturbedienbarkeit schaffen ein erstklassiges Nutzererlebnis.',
            ],
          },
        ],
      },
    ],
  },
  contactPage: {
    kicker: 'Kontakt',
    heading: 'Erzählen Sie uns von Ihrem Projekt und Ihren Wachstumszielen.',
    subheading:
      'Teilen Sie uns unten einige Eckdaten mit—ein Senior-Stratege meldet sich innerhalb eines Werktags in Ihrer bevorzugten Sprache mit ersten Einschätzungen.',
    directHeading: 'Direkte Kanäle',
    emailLabel: 'E-Mail',
    phoneLabel: 'Telefon',
    officeLabel: 'Hauptsitz',
    hoursLabel: 'Antwortzeit',
    hoursValue: 'Innerhalb 1 Werktags (Mo–Fr, WET / MEZ)',
    languagesLabel: 'Beratungssprachen',
    languagesValue: 'EN · FR · ES · IT · NL · DE',
    formHeading: 'Projektangebot Anfordern',
    fields: {
      name: 'Vollständiger Name',
      namePlaceholder: 'Lukas Weber',
      email: 'Geschäftliche E-Mail',
      emailPlaceholder: 'lukas@unternehmen.de',
      phone: 'Telefonnummer',
      phonePlaceholder: '+212 661 40 37 38',
      postalCode: 'Postleitzahl',
      postalCodePlaceholder: '90000',
      service: 'Gewünschte Hauptleistung',
      serviceOptions: [
        'Individuelles Webdesign & Entwicklung',
        'Technisches SEO & KI-Suchoptimierung',
        'E-Commerce-Shop (Shopify / WooCommerce)',
        'Performance-Werbung & Digitales Marketing',
        'Unternehmens- & Executive-Branding',
        'Website-Wartung & Support',
      ],
      source: 'Wie sind Sie auf uns aufmerksam geworden?',
      sourceOptions: [
        'Google-Suche',
        'Suchmaschinenanzeige',
        'LinkedIn / Social Media',
        'Kundenempfehlung',
        'Google-Unternehmensprofil',
      ],
      message: 'Projektdetails',
      messagePlaceholder:
        'Beschreiben Sie kurz Ihre aktuelle Website, den gewünschten Zeitrahmen und Ihre wichtigsten Ziele...',
      submit: 'Anfrage absenden',
      submitting: 'Anfrage wird gesendet...',
    },
    errors: {
      nameRequired: 'Bitte geben Sie Ihren vollständigen Namen ein.',
      emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      phoneInvalid: 'Bitte geben Sie eine gültige Telefonnummer ein (mindestens 7 Ziffern).',
      messageShort: 'Bitte geben Sie eine kurze Projektbeschreibung an (mindestens 15 Zeichen).',
    },
    success: {
      heading: 'Anfrage gesendet — vielen Dank.',
      body: 'Ihre Projektanfrage wurde direkt an info@marketingwizards.ma übermittelt. Unser Strategieteam meldet sich innerhalb eines Werktags bei Ihnen.',
      fallbackHeading: 'Bereit zum Versand über Ihr E-Mail-Programm.',
      fallbackBody:
        'Der automatische Versand konnte über diese Verbindung nicht abgeschlossen werden. Klicken Sie unten, um Ihre vorausgefüllte Anfrage direkt an info@marketingwizards.ma zu senden.',
      sentToLabel: 'Empfänger',
      openEmailApp: 'Vorausgefüllte E-Mail an info@marketingwizards.ma öffnen',
      summaryTitle: 'Zusammenfassung Ihrer Anfrage',
      resetButton: 'Weitere Anfrage senden',
    },
  },
  footer: {
    description:
      'MarketingWizards ist eine Full-Service-Agentur für digitales Marketing und Web-Engineering, die Unternehmen mit schnellen Websites, technischem SEO und messbaren Kampagnen beim Wachstum unterstützt.',
    navTitle: 'Agentur',
    servicesTitle: 'Leistungen',
    contactTitle: 'Kontakt',
    serviceLinks: [
      { label: 'Individuelles Web-Engineering', category: 'development' },
      { label: 'SEO & KI-Suche', category: 'seo' },
      { label: 'E-Commerce-Lösungen', category: 'commerce' },
      { label: 'Markenstrategie', category: 'branding' },
    ],
    languageLabel: 'Sprache',
    copyright: '© 2026 MarketingWizards. Alle Rechte vorbehalten.',
  },
};

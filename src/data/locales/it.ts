import { SiteContent } from '../../types';
import { ASSETS } from '../shared';

export const itContent: SiteContent = {
  metaTitle: 'MarketingWizards — Agenzia di Marketing Digitale, Sviluppo Web e SEO',
  nav: {
    services: 'Servizi',
    portfolio: 'Progetti',
    about: 'Chi Siamo',
    blog: 'Approfondimenti',
    contact: 'Contatti',
    cta: 'Richiedi Preventivo',
    skipToContent: 'Vai al contenuto principale',
    menuLabel: 'Apri menu di navigazione',
    closeMenuLabel: 'Chiudi menu di navigazione',
    switchLanguageLabel: 'Seleziona lingua',
  },
  hero: {
    kicker: 'Tangeri, Marocco · Supporto Internazionale in 6 Lingue',
    headline: 'Siti web e strategie SEO progettati per una crescita misurabile.',
    subheadline:
      'MarketingWizards realizza siti veloci orientati alla conversione, architetture SEO tecniche e campagne digitali multi-mercato per aziende ambiziose in Europa, Nord America e nel mondo.',
    primaryCta: 'Prenota una Consulenza',
    secondaryCta: 'Esplora i Progetti',
    imageAlt: 'Postazione studio minimalista con un sito web MarketingWizards visualizzato su portatile',
    stats: [
      {
        value: '14+',
        label: 'Anni di Esperienza',
        context: 'Sistemi web e crescita digitale dal 2012',
      },
      {
        value: '180+',
        label: 'Siti Pubblicati',
        context: 'Su React, WordPress, Webflow e Shopify',
      },
      {
        value: '+142%',
        label: 'Crescita Traffico Organico',
        context: 'Media rilevata su 6 mesi di attività SEO',
      },
      {
        value: '6',
        label: 'Lingue Supportate',
        context: 'EN · FR · ES · IT · NL · DE',
      },
    ],
  },
  capabilities: {
    kicker: 'Competenze Principali',
    heading: 'Design, ingegneria web e acquisizione riuniti in un unico team.',
    subheading:
      'Ogni progetto unisce chiarezza visiva, velocità tecnica e visibilità sui motori di ricerca, collegando identità di marca e risultati commerciali.',
    viewAll: 'Tutti i Servizi',
    items: [
      {
        id: 'custom-web',
        number: '01.',
        category: 'development',
        categoryLabel: 'Ingegneria Web',
        title: 'Sviluppo di Siti Web Su Misura e Dinamici',
        summary:
          'Piattaforme aziendali responsive, interfacce React, ecosistemi WordPress e applicazioni dinamiche costruite per caricamenti istantanei e gestione autonoma.',
        deliverables: [
          'Sviluppo su misura in React, WordPress, Webflow e Squarespace',
          'Portali dinamici PHP, Node e SQL con pannelli di controllo',
          'Accessibilità WCAG AA e struttura multilingue',
          'Ottimizzazione Core Web Vitals e QA tecnico',
        ],
        outcomeMetric: 'Obiettivo Lighthouse 95+ a ogni rilascio',
        featured: true,
        image: ASSETS.webflowWorkspace,
      },
      {
        id: 'seo-ai-search',
        number: '02.',
        category: 'seo',
        categoryLabel: 'SEO e Ricerca IA',
        title: 'SEO Tecnico e Ottimizzazione per Ricerca IA',
        summary:
          'Acquisizione organica basata sui dati che integra audit tecnici di scansione, dati strutturati, contenuti autorevoli e visibilità nei motori assistiti da IA.',
        deliverables: [
          'Audit tecnico completo e architettura di indicizzazione',
          'Gerarchia semantica on-page e mappatura keyword',
          'Dati strutturati JSON-LD per Google e ricerca IA',
          'SEO locale, nazionale e internazionale multilingue',
        ],
        outcomeMetric: '+140% sessioni organiche qualificate in 6 mesi',
        featured: true,
      },
      {
        id: 'ecommerce',
        number: '03.',
        category: 'commerce',
        categoryLabel: 'E-Commerce',
        title: 'Negozi Online Orientati alla Conversione',
        summary:
          'Store ad alta conversione su Shopify, WooCommerce e BigCommerce progettati per semplificare il checkout, gestire cataloghi complessi e aumentare lo scontrino medio.',
        deliverables: [
          'Architettura UX per schede prodotto e carrello',
          'Configurazione multi-valuta e store multilingue',
          'Integrazione pagamenti, spedizioni e gestionali ERP',
        ],
        outcomeMetric: '28% di riduzione media dell’abbandono carrello',
        image: ASSETS.ecommerceMockup,
      },
      {
        id: 'digital-marketing',
        number: '04.',
        category: 'seo',
        categoryLabel: 'Campagne di Crescita',
        title: 'Advertising a Pagamento e Social Marketing',
        summary:
          'Campagne Google Ads, social media e test di landing page ottimizzate sul costo per lead qualificato e sul ritorno reale sull’investimento.',
        deliverables: [
          'Architettura campagne Google Ads e Meta',
          'Landing page dedicate alla conversione',
          'Tracciamento attribuzione e report mensili ROI',
        ],
        outcomeMetric: '3,4x ritorno mediano sulla spesa pubblicitaria',
      },
      {
        id: 'ceo-branding',
        number: '05.',
        category: 'branding',
        categoryLabel: 'Strategia di Marca',
        title: 'Branding Aziendale ed Executive',
        summary:
          'Sistemi di posizionamento per fondatori, dirigenti e imprese in crescita che uniscono identità visiva, linguaggio editoriale e autorevolezza digitale.',
        deliverables: [
          'Posizionamento executive e framework di messaggistica',
          'Sistemi di identità visiva e linee guida tipografiche',
          'Hub editoriali e kit media digitali',
        ],
        outcomeMetric: 'Riconoscibilità coerente su ogni canale',
      },
      {
        id: 'maintenance',
        number: '06.',
        category: 'development',
        categoryLabel: 'Supporto Continuo',
        title: 'Manutenzione Web, Sicurezza e Assistenza',
        summary:
          'Monitoraggio proattivo, aggiornamenti di sicurezza, ottimizzazione delle prestazioni e interventi rapidi per mantenere la tua piattaforma sempre affidabile.',
        deliverables: [
          'Backup giornalieri automatici e protezione sicurezza',
          'Risoluzione bug in giornata e aggiornamenti CMS',
          'Report mensili su velocità e disponibilità',
        ],
        outcomeMetric: 'SLA di uptime 99,9% con risposta tecnica prioritaria',
      },
    ],
  },
  featuredWork: {
    kicker: 'Progetti Selezionati',
    heading: 'Soluzioni concrete in interior design, selezione europea e brand internazionali.',
    subheading:
      'Esplora siti web e campagne realizzati dal nostro team. Seleziona un progetto per analizzare deliverables, strategia e visitare il sito online.',
    viewAll: 'Vedi Tutto il Portfolio',
    inspectProject: 'Vedi Caso Studio',
    visitLiveSite: 'Visita il Sito',
  },
  process: {
    kicker: 'Metodo di Lavoro',
    heading: 'Come trasformiamo la strategia in un asset digitale performante.',
    subheading:
      'Un percorso trasparente in quattro fasi per rispettare le scadenze, eliminare imprevisti e collegare ogni scelta progettuale agli obiettivi commerciali.',
    steps: [
      {
        number: '01',
        title: 'Analisi e Audit Commerciale',
        description:
          'Valutiamo il sito esistente, la presenza SEO, i competitor e il percorso cliente per definire KPI concreti, mappa del sito e priorità multilingue.',
        deliverable: 'Strategia e Mappa Tecnica',
      },
      {
        number: '02',
        title: 'Architettura di Interfaccia e Brand',
        description:
          'Progettiamo layout su misura e accessibili in linea con la tua identità, curando gerarchia di lettura e percorsi ad alta conversione.',
        deliverable: 'Design System e Prototipi',
      },
      {
        number: '03',
        title: 'Sviluppo Full-Stack e SEO',
        description:
          'Realizziamo pagine responsive e veloci con codice semantico pulito, SEO tecnico, schema strutturato e monitoraggio analitico integrato.',
        deliverable: 'Ambiente di Test e Verifica Core Web Vitals',
      },
      {
        number: '04',
        title: 'Lancio e Ottimizzazione Continua',
        description:
          'Dopo la pubblicazione monitoriamo il posizionamento, ottimizziamo le conversioni e garantiamo aggiornamenti costanti di sicurezza.',
        deliverable: 'Messa Online e Review Mensile',
      },
    ],
  },
  whyUs: {
    kicker: 'Perché MarketingWizards',
    heading: 'Esecuzione senior senza la lentezza delle grandi agenzie.',
    subheading:
      'I clienti scelgono collaborazioni durature con noi per la comunicazione diretta, il rispetto delle tempistiche e la solidità tecnica delle piattaforme.',
    imageAlt: 'Wireframe UX disegnati su taccuino accanto a uno smartphone su scrivania in legno',
    points: [
      {
        title: 'Focus Commerciale Concreto',
        description:
          'Ogni pagina è progettata intorno all’intento del visitatore, alla qualificazione dei contatti e a inviti all’azione chiari.',
      },
      {
        title: '14+ Anni di Padronanza Multi-Piattaforma',
        description:
          'Competenza reale su React, WordPress, Shopify, Webflow, Squarespace e PHP/SQL per consigliare lo strumento più adatto al tuo team.',
      },
      {
        title: 'Accessibilità Europea e Globale',
        description:
          'Dal Marocco all’Europa fino al Nord America, costruiamo siti localizzati in più lingue con SEO hreflang e conformità WCAG AA.',
      },
      {
        title: 'Responsabilità Diretta End-to-End',
        description:
          'Dalla prima analisi alla manutenzione continuativa, collabori direttamente con gli strateghi e gli sviluppatori che costruiscono il tuo sito.',
      },
    ],
  },
  testimonials: {
    kicker: 'Testimonianze Clienti',
    heading: 'Risultati misurabili confermati dai team con cui collaboriamo.',
    subheading:
      'Relazioni di lungo periodo costruite su affidabilità tecnica, report trasparenti e crescita costante dei contatti.',
    items: [
      {
        id: 'ryan',
        quote:
          'MarketingWizards ha ricostruito il nostro sito e ristrutturato il funnel di acquisizione digitale. In un solo trimestre i contatti qualificati sono raddoppiati.',
        author: 'Ryan Brooks',
        role: 'Amministratore Delegato',
        company: 'Brooks Advisory Group',
        outcome: '2,1x Lead Qualificati / Mese',
      },
      {
        id: 'olivia',
        quote:
          'Hanno unito sviluppo web preciso e campagne search molto disciplinate. La visibilità nei nostri mercati prioritari è cresciuta costantemente con report trasparenti.',
        author: 'Olivia Carter',
        role: 'VP Growth',
        company: 'Veridian Commerce',
        outcome: '+138% Ricavi Organici in 6 Mesi',
      },
      {
        id: 'emily',
        quote:
          'Il nostro vecchio sito penalizzava la credibilità con clienti enterprise. La nuova piattaforma carica in meno di un secondo e ha subito aumentato le richieste di demo.',
        author: 'Emily Parker',
        role: 'Fondatrice',
        company: 'Northstar Logistics',
        outcome: '+64% Prenotazioni Consulenze',
      },
      {
        id: 'daniel',
        quote:
          'Abbiamo apprezzato l’integrazione tra posizionamento di marca, SEO tecnico e codice pulito. Il sito rispecchia finalmente il nostro studio e genera nuovi incarichi ogni mese.',
        author: 'Daniel Walker',
        role: 'Socio Principale',
        company: 'Walker & Co. Architecture',
        outcome: 'Top 3 per 18 Parole Chiave',
      },
      {
        id: 'sophia',
        quote:
          'Proattivi, comunicativi e molto competenti. MarketingWizards ha modernizzato la nostra presenza online e introdotto un tracciamento preciso del ROI.',
        author: 'Sophia Mitchell',
        role: 'Responsabile Marketing',
        company: 'Meridian Health Clinics',
        outcome: 'ROAS Verificato di 3,6x',
      },
      {
        id: 'michael',
        quote:
          'Grazie al restyling e all’intervento SEO tecnico oggi superiamo competitor storici e attiriamo clienti B2B qualificati su diversi mercati europei.',
        author: 'Michael Thompson',
        role: 'Direttore Operativo',
        company: 'Apex Global Supply',
        outcome: '+165% Traffico Organico Internazionale',
      },
    ],
  },
  ctaBand: {
    kicker: 'Avvia un Progetto',
    heading: 'Pronto a costruire una presenza digitale più veloce ed efficace?',
    subheading:
      'Prenota una consulenza gratuita di 30 minuti. Analizzeremo il tuo sito attuale, individueremo miglioramenti SEO immediati e definiremo un piano chiaro.',
    primaryCta: 'Richiedi Consulenza Gratuita',
    secondaryCta: 'Esplora i Progetti',
  },
  servicesPage: {
    kicker: 'Competenze e Stack Tecnico',
    heading: 'Ingegneria web completa, ottimizzazione SEO e crescita del brand.',
    subheading:
      'Filtra i nostri servizi per area per scoprire deliverables inclusi, piattaforme supportate e metodo SEO.',
    filterAll: 'Tutti i Servizi',
    filterDev: 'Ingegneria Web',
    filterSeo: 'SEO e Crescita',
    filterCommerce: 'E-Commerce',
    filterBranding: 'Brand',
    deliverablesLabel: 'Deliverables Inclusi',
    requestServiceCta: 'Parla di Questo Servizio',
    platformsHeading: 'Piattaforme e Framework che Progettiamo',
    platformsSubheading:
      'Dalle applicazioni React su misura ai siti Webflow fino agli store WordPress e Shopify, realizziamo codice pulito e manutenibile.',
    platforms: [
      {
        name: 'React e Tailwind CSS',
        role: 'Applicazioni Web Moderne',
        description: 'Interfacce rapide a componenti con gestione multilingue, accessibilità e integrazioni API.',
      },
      {
        name: 'WordPress e WooCommerce',
        role: 'CMS Flessibile ed Editoriale',
        description: 'Temi su misura leggeri, sicurezza avanzata, caching veloce e gestione intuitiva dei contenuti.',
      },
      {
        name: 'Webflow',
        role: 'Siti Marketing ad Alto Design',
        description: 'Siti responsive curati nei dettagli con collezioni CMS facilmente aggiornabili dal team.',
      },
      {
        name: 'Shopify e BigCommerce',
        role: 'E-Commerce Scalabile',
        description: 'Store ottimizzati per velocità mobile, vendite multi-valuta e fidelizzazione clienti.',
      },
      {
        name: 'Squarespace e Wix Studio',
        role: 'Lanci Rapidi di Brand',
        description: 'Restyling completi, migrazioni pulite, estensioni CSS/JS e riorganizzazione SEO.',
      },
      {
        name: 'PHP, Node e SQL Dinamico',
        role: 'Portali Aziendali Su Misura',
        description: 'Aree riservate, pannelli admin personalizzati, ottimizzazione database e automazione CRM.',
      },
    ],
    seoHeading: 'Il Nostro Metodo SEO e Ricerca IA in 4 Pilastri',
    seoSubheading:
      'Un posizionamento duraturo richiede precisione tecnica, contenuti autorevoli e credibilità esterna.',
    seoPillars: [
      {
        number: '01.',
        title: 'SEO Tecnico e Prestazioni',
        description: 'Eliminiamo i colli di bottiglia di scansione garantendo velocità su desktop e mobile.',
        items: [
          'Core Web Vitals e ottimizzazione risorse',
          'Sitemap XML, canonical e gestione crawl budget',
          'Dati strutturati JSON-LD per Google e ricerca IA',
          'Implementazione hreflang multilingue pulita',
        ],
      },
      {
        number: '02.',
        title: 'Architettura On-Page e Semantica',
        description: 'Allineiamo ogni pagina strategica con l’intento di ricerca commerciale.',
        items: [
          'Cluster tematici e ricerca keyword mirata',
          'Gerarchia semantica dei titoli e metadati',
          'Collegamenti interni per distribuire autorità',
          'Layout progettati per la conversione',
        ],
      },
      {
        number: '03.',
        title: 'Contenuti e Ricerca IA',
        description: 'Pubblichiamo risposte strutturate e documentate che emergono nella ricerca classica e IA.',
        items: [
          'Piani editoriali su ricerche ad alta intenzione',
          'Localizzazione nativa nelle lingue europee',
          'Entità chiare e prove concrete dei risultati',
          'Aggiornamento continuo delle pagine strategiche',
        ],
      },
      {
        number: '04.',
        title: 'Autorità Esterna e SEO Locale',
        description: 'Costruiamo segnali di fiducia verificabili che rafforzano il dominio nel tempo.',
        items: [
          'Digital PR e backlink editoriali pertinenti',
          'Ottimizzazione Google Business Profile e citazioni locali',
          'Analisi gap di autorità rispetto ai competitor',
          'Report mensili chiari su posizionamento e contatti',
        ],
      },
    ],
  },
  portfolioPage: {
    kicker: 'Portfolio Clienti',
    heading: 'Siti web progettati per chiarezza, velocità e conversione.',
    subheading:
      'Ogni anteprima rappresenta un progetto reale realizzato dal nostro team. Clicca su qualsiasi lavoro per esplorarne approccio, risultati e link live.',
    filters: {
      all: 'Tutti i Progetti',
      web: 'Web Design',
      ecommerce: 'E-Commerce',
      branding: 'Brand ed Editoriale',
      multilingual: 'Multilingue',
    },
    modal: {
      close: 'Chiudi anteprima',
      challenge: 'La Sfida',
      solution: 'Il Nostro Approccio',
      deliverables: 'Deliverables Chiave',
      platform: 'Piattaforma',
      impact: 'Risultato Misurato',
      startSimilar: 'Avvia un Progetto Simile',
      visitLiveSite: 'Visita il Sito Online',
      scrollHint: 'Scorri nell’anteprima per esplorare il layout completo',
    },
    items: [
      {
        id: 'luxury-design-tangier',
        title: 'Luxury Design',
        client: 'Luxury Design — Tangeri',
        industry: 'Architettura d’Interni, Arredo Su Misura e Cucine',
        category: 'branding',
        categoryLabel: 'Brand ed Editoriale',
        platform: 'Web Multilingue, SEO e Campagne Brand',
        metric: '+155% Richieste Showroom Qualificate in 6 Mesi',
        summary:
          'Piattaforma web multilingue, architettura SEO tecnica e campagne digitali per il punto di riferimento a Tangeri nell’architettura d’interni, cucine moderne e arredo di lusso.',
        challenge:
          'Luxury Design aveva bisogno di uno showroom digitale raffinato per valorizzare progetti residenziali, alberghieri e direzionali e generare richieste qualificate tra Marocco ed Europa.',
        solution:
          'Abbiamo progettato una piattaforma veloce e multilingue strutturata per linee di prodotto (arredo, cucine moderne, parquet, tessuti ed esterni), sostenuta da SEO regionale e campagne mirate.',
        deliverables: [
          'Design e Sviluppo Web',
          'SEO Tecnico e Search Marketing',
          'Configurazione Sito Multilingue',
          'Branding e Campagne Digitali',
        ],
        image: ASSETS.portfolio.luxuryDesign,
        imageFit: 'center',
        liveUrl: 'https://www.luxurydesign.ma/fr/',
        featured: true,
      },
      {
        id: 'fisa-bv-netherlands',
        title: 'FISA BV',
        client: 'FISA BV — Utrecht, Paesi Bassi',
        industry: 'Selezione Personale Trasporti, Logistica e Amministrazione',
        category: 'multilingual',
        categoryLabel: 'Multilingue',
        platform: 'Web Su Misura, SEO e Campagne Recruitment',
        metric: '+128% Contatti Qualificati Aziende e Candidati',
        summary:
          'Piattaforma aziendale orientata alla conversione, search marketing e brand digitale per un’agenzia olandese specializzata nel personale per trasporti, logistica e uffici.',
        challenge:
          'In un mercato olandese altamente competitivo, FISA BV necessitava di un sito credibile e veloce capace di convertire aziende logistiche e candidati da mobile.',
        solution:
          'Abbiamo realizzato una piattaforma B2B europea pronta al multilingue, affiancata da campagne di ricerca mirate al settore trasporti e da una chiara identità di employer branding.',
        deliverables: [
          'Design e Sviluppo Web',
          'SEO e Search Marketing',
          'Configurazione Sito Multilingue',
          'Branding e Campagne Digitali',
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
        industry: 'Architettura e Interior Design',
        category: 'web',
        categoryLabel: 'Web Design',
        platform: 'Web Responsive Su Misura',
        metric: '+84% Richieste Progetti Privati in 4 Mesi',
        summary:
          'Portfolio architettonico su fondo scuro che mette in risalto progetti residenziali contemporanei attraverso fotografia full-bleed.',
        challenge:
          'Lo studio cercava una vetrina sobria in cui la fotografia architettonica parlasse da sola senza elementi superflui.',
        solution:
          'Abbiamo costruito una griglia minimalista con testi fissi per progetto, gallerie WebP progressive e richiesta di consulenza immediata.',
        deliverables: ['Layout Editoriale Su Misura', 'Galleria Progressiva', 'Navigazione Mobile', 'SEO Tecnico'],
        image: ASSETS.portfolio.trussHaus,
        featured: false,
      },
      {
        id: 'enueke-foundation',
        title: 'Enueke Foundation',
        client: 'Fondazione Enueke',
        industry: 'Educazione e Non-Profit Giovanile',
        category: 'multilingual',
        categoryLabel: 'Multilingue',
        platform: 'Piattaforma Web Bilingue FR / EN',
        metric: '+112% Candidature Partner Internazionali',
        summary:
          'Sito istituzionale bilingue francese/inglese dedicato alla modernizzazione scolastica e alla leadership giovanile in Africa Occidentale.',
        challenge:
          'La fondazione necessitava di una presenza accessibile e autorevole sia per scuole francofone che per donatori internazionali.',
        solution:
          'Abbiamo realizzato una struttura editoriale chiara con selettore di lingua, aree d’intervento definite e flussi di candidatura diretti.',
        deliverables: ['Architettura Bilingue FR/EN', 'Vetrina Programmi', 'Flussi Candidatura', 'Accessibilità WCAG'],
        image: ASSETS.portfolio.enueke,
        featured: true,
      },
      {
        id: 'goldenberry-farms',
        title: 'Goldenberry Farms',
        client: 'Goldenberry Farms',
        industry: 'Export Agroalimentare e Tracciabilità',
        category: 'multilingual',
        categoryLabel: 'Multilingue',
        platform: 'WordPress Multilingue',
        metric: '+95% Richieste Importatori B2B',
        summary:
          'Piattaforma multilingue che racconta la tracciabilità agricola completa dal raccolto ai buyer internazionali.',
        challenge:
          'I buyer della grande distribuzione avevano bisogno di consultare tracciabilità, certificazioni e cataloghi stagionali in più lingue.',
        solution:
          'Abbiamo unito storytelling visivo, localizzazione multilingue, catalogo prodotti interattivo e modulo contatti B2B.',
        deliverables: ['Localizzazione Multilingue', 'Storytelling Tracciabilità', 'Catalogo Prodotti', 'Lead Capture B2B'],
        image: ASSETS.portfolio.goldenberry,
        featured: false,
      },
      {
        id: 'garrett-field-estancia',
        title: 'Garrett Field Estancia',
        client: 'Garrett Field',
        industry: 'Location Eventi di Lusso e Polo',
        category: 'branding',
        categoryLabel: 'Brand ed Editoriale',
        platform: 'Squarespace Su Misura',
        metric: '3,2x Prenotazioni Visite Private',
        summary:
          'Vetrina digitale raffinata per una storica tenuta di polo ed eventi esclusivi fondata nel 1959.',
        challenge:
          'Trasmettere il fascino storico della tenuta semplificando la prenotazione di visite per wedding planner.',
        solution:
          'Tipografia editoriale curata, gallerie selezionate, video integrato e percorso di contatto essenziale.',
        deliverables: ['Brand Web Design', 'Gallerie Media', 'Integrazione Video', 'Funnel Visite Private'],
        image: ASSETS.portfolio.garrettField,
      },
      {
        id: 'sharlas-law',
        title: "Sharla's Law, PL",
        client: 'Sharla J. Edwards, Esq.',
        industry: 'Studio Legale IP e Creativi',
        category: 'branding',
        categoryLabel: 'Brand ed Editoriale',
        platform: 'Tema WordPress Su Misura',
        metric: '+76% Consulenze Legali Prenotate',
        summary:
          'Piattaforma legale executive dedicata a imprenditori, creativi e brand per tutela marchi e contrattualistica.',
        challenge:
          'Comunicare rigore giuridico restando accessibile ai fondatori in cerca di assistenza legale strategica.',
        solution:
          'Layout contrastato con aree di pratica chiare, referenze clienti e prenotazione diretta della consulenza.',
        deliverables: ['Posizionamento Executive', 'Architettura Pratiche', 'Funnel Consulenza', 'SEO Legale Locale'],
        image: ASSETS.portfolio.sharlasLaw,
      },
      {
        id: 'cult-aesthetics',
        title: 'CULT Aesthetics Conferences',
        client: 'CULT Aesthetics',
        industry: 'Medicina Estetica ed Eventi',
        category: 'ecommerce',
        categoryLabel: 'E-Commerce',
        platform: 'Shopify e Biglietteria Eventi',
        metric: 'Edizioni Sold-Out in 3 Settimane',
        summary:
          'Sito editoriale per conferenze e membership progettato per vendere biglietti e connettere specialisti certificati.',
        challenge:
          'Accelerare la vendita di posti limitati chiarendo con precisione i criteri di partecipazione.',
        solution:
          'Percorso di conversione completo con programma, vantaggi inclusi e richiesta d’invito immediata.',
        deliverables: ['Pagina Conversione Eventi', 'Flusso Biglietti', 'Griglia Fotografica', 'Raccolta Contatti'],
        image: ASSETS.portfolio.cultAesthetics,
      },
      {
        id: 'allison-villa',
        title: 'Allison Villa — Studio Executive',
        client: 'Allison Villa',
        industry: 'Coaching, Podcast e Programmi Digitali',
        category: 'branding',
        categoryLabel: 'Brand ed Editoriale',
        platform: 'CMS Su Misura e Quiz Funnel',
        metric: '+120% Iscrizioni Lista d’Attesa',
        summary:
          'Hub di personal branding che unisce programmi di coaching, podcast, blog editoriale e quiz interattivo.',
        challenge:
          'Integrare servizi individuali, corsi online, podcast e newsletter in un unico spazio ordinato.',
        solution:
          'Esperienza calda ed editoriale con navigazione fluida tra percorsi, quiz interattivo e contenuti di approfondimento.',
        deliverables: ['Personal Brand System', 'Quiz Interattivo', 'Hub Podcast e Blog', 'Ottimizzazione SEO'],
        image: ASSETS.portfolio.allisonVilla,
      },
      {
        id: 'torren-foot',
        title: 'Torren Foot — Hub Tour Mondiale',
        client: 'Torren Foot Management',
        industry: 'Musica e Spettacolo dal Vivo',
        category: 'ecommerce',
        categoryLabel: 'E-Commerce',
        platform: 'Web Su Misura e Ticketing Seated',
        metric: '+58% Conversioni Dirette Fan List',
        summary:
          'Esperienza tour ad alto contrasto con date internazionali dei festival, biglietteria integrata e registrazione fan.',
        challenge:
          'Convertire il traffico mobile dai festival in vendite biglietti e iscrizioni dirette senza rallentamenti.',
        solution:
          'Interfaccia mobile-first scura con calendario Seated live e modulo iscrizione immediato.',
        deliverables: ['Sito Artista Su Misura', 'API Ticketing Live', 'Funnel Fan', 'Ottimizzazione Velocità'],
        image: ASSETS.portfolio.torrenFoot,
      },
      {
        id: 'why-oh-why-music',
        title: 'Why Oh Why Music',
        client: 'Why Oh Why Studios',
        industry: 'Composizione Musicale Cinema e TV',
        category: 'web',
        categoryLabel: 'Web Design',
        platform: 'CMS Portfolio Su Misura',
        metric: 'Caricamento Archivio Media < 1,2s',
        summary:
          'Archivio pulito dedicato alle colonne sonore originali prodotte per HBO, Viceland e documentari internazionali.',
        challenge:
          'Presentare decine di crediti televisivi e reel audiovisivi ai music supervisor con caricamenti rapidi.',
        solution:
          'Griglia leggera con caricamento progressivo, elenco compositori e modulo diretto per licenze.',
        deliverables: ['Griglia Archivio Media', 'CMS Compositori', 'Lazy-Load Performante', 'Contatto Licenze'],
        image: ASSETS.portfolio.whyOhWhy,
      },
    ],
  },
  aboutPage: {
    kicker: 'Chi è MarketingWizards',
    heading: 'Quattordici anni tra rigore tecnico e crescita commerciale.',
    subheading:
      'Siamo un’agenzia digitale multidisciplinare che aiuta imprese e organizzazioni internazionali a trasformare il proprio sito web in un motore affidabile di clienti.',
    storyHeading: 'Fondata su metodo, chiarezza e risultati verificabili.',
    storyParagraphs: [
      'MarketingWizards nasce da una convinzione semplice: troppe aziende investono in siti esteticamente curati ma lenti su mobile, poco visibili sui motori di ricerca e incapaci di generare contatti.',
      'In oltre 14 anni, i nostri strateghi, designer e sviluppatori hanno realizzato più di 180 siti in produzione e campagne SEO su React, WordPress, Webflow, Shopify e architetture dinamiche.',
      'Oggi, dalla sede di Tangeri in Marocco con supporto in sei lingue europee, lavoriamo al fianco di clienti in Europa, Nord America e MENA che cercano comunicazione diretta e sistemi duraturi.',
    ],
    imageAlt: 'Taccuino con wireframe UX MarketingWizards e prototipo mobile su tavolo in legno',
    valuesHeading: 'Come Operiamo',
    values: [
      {
        number: '01.',
        title: 'Chiarezza Prima della Complessità',
        description:
          'Strategia comprensibile, interfacce essenziali e codice pulito che il tuo team può gestire nel tempo.',
      },
      {
        number: '02.',
        title: 'La Performance è Design',
        description:
          'Velocità, accessibilità e SEO vengono progettati fin dal primo giorno, mai aggiunti come rimedio finale.',
      },
      {
        number: '03.',
        title: 'Misurati sul Valore Reale',
        description:
          'Valutiamo il nostro lavoro su lead qualificati, quota organica e conversioni, non su metriche superficiali.',
      },
      {
        number: '04.',
        title: 'Pronti per i Mercati Globali',
        description:
          'Il supporto in inglese, francese, spagnolo, italiano, olandese e tedesco garantisce una voce naturale in ogni paese.',
      },
    ],
    globalHeading: 'Portata Globale, Precisione Locale',
    globalDescription:
      'Dalla nostra sede di Tangeri, in Marocco, supportiamo aziende in Europa, Nord America, Medio Oriente e Africa.',
    regions: [
      {
        city: 'Tangeri, Marocco',
        region: 'Sede Centrale',
        focus: 'Marketing strategico, ingegneria web, SEO/SEM e hub multilingue',
      },
      {
        city: 'Europa e Benelux',
        region: 'Mercati Europei',
        focus: 'Localizzazione IT, FR, ES, NL, DE, accessibilità europea e crescita B2B',
      },
      {
        city: 'Nord America e Internazionale',
        region: 'Consegna Globale',
        focus: 'E-commerce transfrontaliero, portali dinamici e supporto dedicato',
      },
    ],
  },
  blogPage: {
    kicker: 'Approfondimenti',
    heading: 'Guide pratiche su sviluppo web, SEO e crescita internazionale.',
    subheading:
      'Metodi concreti e analisi tecniche scritti dagli ingegneri e strateghi che realizzano le piattaforme dei nostri clienti.',
    readArticle: 'Leggi Articolo',
    backToAll: 'Torna agli Articoli',
    relatedHeading: 'Continua a Leggere',
    posts: [
      {
        id: 'dynamic-website-design-redesign-seo',
        title: 'Design e Restyling di Siti Dinamici e SEO: Piattaforme che Scalano',
        category: 'Ingegneria Web',
        date: 'Marzo 2026',
        readTime: '5 min di lettura',
        author: 'Team Ingegneria MarketingWizards',
        excerpt:
          'Come architetture orientate ai dati, componenti React modulari e SEO strutturato trasformano un sito vetrina in un sistema aziendale scalabile.',
        image: ASSETS.dynamicDesign,
        sections: [
          {
            heading: 'Perché i Template Statici Raggiungono un Limite',
            paragraphs: [
              'Molte aziende partono con modelli rigidi per andare online in fretta. Entro un anno diventa complesso pubblicare pagine localizzate o integrare il CRM senza compromettere il layout.',
              'Un’architettura dinamica separa i dati dalla presentazione, consentendo di aggiornare casi studio e lingue mantenendo Core Web Vitals eccellenti.',
            ],
          },
          {
            heading: 'Proteggere il Capitale SEO Durante un Restyling',
            paragraphs: [
              'Uno degli errori più costosi nel restyling è perdere anni di posizionamento organico per URL modificate senza redirect 301 o dati strutturati.',
              'In MarketingWizards ogni restyling inizia con un crawl completo, mappa redirect basata sul traffico e validazione schema prima del lancio.',
            ],
          },
          {
            heading: 'Ottimizzazione Continua Dopo il Lancio',
            paragraphs: [
              'I siti migliori evolvono costantemente. Unire codice modulare e revisioni mensili dei dati permette di migliorare titoli, form e visibilità organica.',
            ],
          },
        ],
      },
      {
        id: 'ai-search-optimization-technical-seo',
        title: 'SEO Tecnico e Ricerca IA: Conquistare Visibilità nel 2026',
        category: 'Strategia SEO',
        date: 'Febbraio 2026',
        readTime: '6 min di lettura',
        author: 'Team Search MarketingWizards',
        excerpt:
          'Come HTML semantico pulito, entità JSON-LD e contenuti basati su prove aiutano il tuo brand nei risultati classici e nelle risposte IA.',
        image: ASSETS.webflowWorkspace,
        sections: [
          {
            heading: 'Come è Cambiata la Ricerca Online',
            paragraphs: [
              'I decisori confrontano fornitori sia nei risultati organici tradizionali sia nei riepiloghi generati dall’IA. Nonostante l’evoluzione degli algoritmi, chiarezza tecnica e autorevolezza restano decisive.',
              'Le pagine appesantite da script o frasi generiche vengono ignorate a favore di contenuti veloci, strutturati e ricchi di risposte concrete.',
            ],
          },
          {
            heading: 'Quattro Basi Tecniche Fondamentali',
            paragraphs: [
              'Prima: gerarchia dei titoli rigorosa e link interni chiari. Seconda: dati strutturati JSON-LD validati. Terza: LCP mobile sotto 1,8 secondi. Quarta: casi studio con risultati reali.',
            ],
          },
        ],
      },
      {
        id: 'bilingual-en-fr-global-accessibility',
        title: 'Progettare Siti Multilingue Accessibili per Mercati Europei e Globali',
        category: 'UX Globale',
        date: 'Gennaio 2026',
        readTime: '4 min di lettura',
        author: 'Team Design MarketingWizards',
        excerpt:
          'Buone pratiche per espansione del testo, leggibilità WCAG AA, testi nativi e SEO internazionale su sei lingue.',
        image: ASSETS.wireframeDesk,
        sections: [
          {
            heading: 'Prevedere l’Espansione dei Testi Fin dal Prototipo',
            paragraphs: [
              'I testi in italiano, francese, spagnolo o tedesco sono spesso dal 15% al 30% più lunghi dell’inglese. Pulsanti e menu rigidi rischiano di spezzarsi se non progettati per più lingue.',
              'Testare ogni componente nelle diverse lingue in fase di prototipazione mantiene equilibrio visivo e chiarezza su ogni schermo.',
            ],
          },
          {
            heading: 'Accessibilità Tecnica e Attributi Lingua',
            paragraphs: [
              'Una vera accessibilità internazionale aggiorna dinamicamente l’attributo HTML lang, mantiene contrasti 4.5:1 e supporta la navigazione da tastiera.',
            ],
          },
        ],
      },
    ],
  },
  contactPage: {
    kicker: 'Contattaci',
    heading: 'Raccontaci il tuo progetto e i tuoi obiettivi di crescita.',
    subheading:
      'Condividi alcuni dettagli qui sotto: uno stratega senior ti risponderà entro un giorno lavorativo nella tua lingua con le prime indicazioni.',
    directHeading: 'Contatti Diretti',
    emailLabel: 'Email',
    phoneLabel: 'Telefono',
    officeLabel: 'Sede Centrale',
    hoursLabel: 'Tempo di Risposta',
    hoursValue: 'Entro 1 giorno lavorativo (Lun–Ven, WET / CET)',
    languagesLabel: 'Lingue di Consulenza',
    languagesValue: 'EN · FR · ES · IT · NL · DE',
    formHeading: 'Richiedi un Preventivo',
    fields: {
      name: 'Nome Completo',
      namePlaceholder: 'Marco Conti',
      email: 'Email Aziendale',
      emailPlaceholder: 'marco@azienda.it',
      phone: 'Telefono',
      phonePlaceholder: '+212 661 40 37 38',
      postalCode: 'CAP',
      postalCodePlaceholder: '90000',
      service: 'Servizio Principale Richiesto',
      serviceOptions: [
        'Design e Sviluppo Sito Web Su Misura',
        'SEO Tecnico e Ottimizzazione Ricerca IA',
        'Negozio E-Commerce (Shopify / WooCommerce)',
        'Pubblicità Digitale e Marketing di Crescita',
        'Strategia di Brand ed Executive',
        'Manutenzione Web e Supporto',
      ],
      source: 'Come ci hai trovato?',
      sourceOptions: [
        'Ricerca Google',
        'Annuncio sui Motori di Ricerca',
        'LinkedIn / Social Media',
        'Passaparola Cliente',
        'Profilo Google Business',
      ],
      message: 'Dettagli del Progetto',
      messagePlaceholder:
        'Descrivi il tuo sito attuale, le tempistiche desiderate e gli obiettivi principali...',
      submit: 'Invia Richiesta',
      submitting: 'Invio in corso...',
    },
    errors: {
      nameRequired: 'Inserisci il tuo nome completo.',
      emailInvalid: 'Inserisci un indirizzo email valido.',
      phoneInvalid: 'Inserisci un numero di telefono valido (almeno 7 cifre).',
      messageShort: 'Inserisci una breve panoramica del progetto (almeno 15 caratteri).',
    },
    success: {
      heading: 'Richiesta inviata — grazie.',
      body: 'La tua richiesta è stata inviata direttamente a info@marketingwizards.ma. Il nostro team risponderà entro un giorno lavorativo.',
      fallbackHeading: 'Pronto per l’invio dal tuo client email.',
      fallbackBody:
        'L’invio automatico non ha raggiunto il server da questa connessione. Clicca qui sotto per inviare la richiesta precompilata a info@marketingwizards.ma.',
      sentToLabel: 'Destinatario',
      openEmailApp: 'Apri Email Precompilata verso info@marketingwizards.ma',
      summaryTitle: 'Riepilogo Richiesta',
      resetButton: 'Invia un’Altra Richiesta',
    },
  },
  footer: {
    description:
      'MarketingWizards è un’agenzia completa di marketing digitale e sviluppo web che aiuta le aziende a crescere con siti veloci, SEO tecnico e campagne misurabili.',
    navTitle: 'Agenzia',
    servicesTitle: 'Servizi',
    contactTitle: 'Contatti',
    serviceLinks: [
      { label: 'Ingegneria Web Su Misura', category: 'development' },
      { label: 'SEO e Ricerca IA', category: 'seo' },
      { label: 'Soluzioni E-Commerce', category: 'commerce' },
      { label: 'Strategia di Marca', category: 'branding' },
    ],
    languageLabel: 'Lingua',
    copyright: '© 2026 MarketingWizards. Tutti i diritti riservati.',
  },
};

import { Language, LanguageOption } from '../types';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français' },
  { code: 'es', shortLabel: 'ES', nativeName: 'Español' },
  { code: 'it', shortLabel: 'IT', nativeName: 'Italiano' },
  { code: 'nl', shortLabel: 'NL', nativeName: 'Nederlands' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch' },
];

export const ASSETS = {
  logoNavy: '/assets/aistudio/mw-logo-navy.png',
  logoWhite: '/assets/aistudio/mw-logo-white.png',
  heroStudio: '/assets/aistudio/WebsiteDesign-Header_daae7c3f.webp',
  wireframeDesk: '/assets/aistudio/pexels-picjumbo-com-55570-196644-1536x1024-1_1ef97322.webp',
  webflowWorkspace: '/assets/aistudio/webflow-services_4f6c0ce5.webp',
  ecommerceMockup: '/assets/aistudio/wix-design_fa87afd3.webp',
  staticDesign: '/assets/aistudio/static-website-design-use_90f095cd.webp',
  dynamicDesign: '/assets/aistudio/Dynamic-Website-Design_99ff040f.webp',
  wordpressDesign: '/assets/aistudio/wordpress-website-design_1a843b92.jpg',
  portfolio: {
    luxuryDesign: '/src/assets/images/luxury_design_showcase_1795793245575.jpg',
    fisaBv: '/src/assets/images/fisa_bv_showcase_1795793249381.jpg',
    trussHaus: '/assets/aistudio/38_cd8695cb.webp',
    enueke: '/assets/aistudio/44_8b5af6f1.webp',
    garrettField: '/assets/aistudio/32_99cb5462.webp',
    goldenberry: '/assets/aistudio/31_762f2fcf.webp',
    sharlasLaw: '/assets/aistudio/43_7bea9776.webp',
    cultAesthetics: '/assets/aistudio/33_9b2eb924.webp',
    allisonVilla: '/assets/aistudio/35_11100fa8.webp',
    torrenFoot: '/assets/aistudio/41_e3766967.webp',
    whyOhWhy: '/assets/aistudio/42_5c19d33f.webp',
  },
};

export const CONTACT_INFO: {
  email: string;
  phone: string;
  phoneHref: string;
  ice: string;
  addressByLang: Record<Language, string>;
} = {
  email: 'info@marketingwizards.ma',
  phone: '+212 661 40 37 38',
  phoneHref: 'tel:+212661403738',
  ice: '003678706000028',
  addressByLang: {
    en: 'Avenue Moulay Ismail, Résidence Volubilis, Bloc C, 1er Étage, N° 53, Province of Tanger-Assilah, Tanger-Médina, Morocco',
    fr: 'Avenue Moulay Ismail, Résidence Volubilis, Bloc C, 1er Étage, N° 53, Province de Tanger-Assilah, Tanger-Médina, Maroc',
    es: 'Avenue Moulay Ismail, Résidence Volubilis, Bloc C, 1er Étage, N° 53, Provincia de Tánger-Assilah, Tánger-Medina, Marruecos',
    it: 'Avenue Moulay Ismail, Résidence Volubilis, Bloc C, 1er Étage, N° 53, Provincia di Tangeri-Assilah, Tangeri-Medina, Marocco',
    nl: 'Avenue Moulay Ismail, Résidence Volubilis, Bloc C, 1er Étage, N° 53, Provincie Tanger-Assilah, Tanger-Médina, Marokko',
    de: 'Avenue Moulay Ismail, Résidence Volubilis, Bloc C, 1er Étage, N° 53, Provinz Tanger-Assilah, Tanger-Medina, Marokko',
  },
};

import type { LanguageCode } from "../types/history";

export interface UiDictionary {
  brandTitle: string;
  navAcademy: string;
  navResearch: string;
  navPractice: string;
  navJobs: string;
  navHistorian: string;
  navPortfolio: string;
  slogan: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  founderLabel: string;
  marketLabel: string;
  languageLabel: string;
  verifiedFactsLabel: string;
  disputedLabel: string;
  uncertaintiesLabel: string;
}

export const TRANSLATIONS: Record<LanguageCode, UiDictionary> = {
  en: {
    brandTitle: "History Job & Practice Pro",
    navAcademy: "Academy",
    navResearch: "Timeline & Lab",
    navPractice: "Practice",
    navJobs: "Careers & Jobs",
    navHistorian: "AI Historian",
    navPortfolio: "My Portfolio",
    slogan: "Understand the Past. Master the Present. Build the Future.",
    heroTitle: "Connecting Historical Scholarship with Practical Careers & Heritage Preservation",
    heroSubtitle:
      "An international platform rooted in Rwanda and built for the world—uniting accredited-style historical education, archival and archaeological fieldwork training, source verification, and verified global employment.",
    heroPrimaryCta: "Explore Academy",
    heroSecondaryCta: "Open Job Marketplace",
    founderLabel: "Founder & Project Lead: Nayituriki Emmanuel",
    marketLabel: "Launch Hub: Kigali, Rwanda · Global Expansion",
    languageLabel: "Interface Language",
    verifiedFactsLabel: "Verified Consensus & Primary Evidence",
    disputedLabel: "Disputed Interpretations & Historiography",
    uncertaintiesLabel: "Historical Uncertainties & Evidentiary Gaps",
  },
  fr: {
    brandTitle: "History Job & Practice Pro",
    navAcademy: "Académie",
    navResearch: "Chronologie & Labo",
    navPractice: "Pratique",
    navJobs: "Carrières & Emplois",
    navHistorian: "Historien IA",
    navPortfolio: "Mon Portfolio",
    slogan: "Comprendre le Passé. Maîtriser le Présent. Bâtir l'Avenir.",
    heroTitle: "Relier la Recherche Historique aux Carrières Pratiques et au Patrimoine",
    heroSubtitle:
      "Une plateforme internationale lancée au Rwanda pour le monde—réunissant formation historique, exercices d'archives et d'archéologie, vérification des sources et offres d'emploi vérifiées.",
    heroPrimaryCta: "Explorer l'Académie",
    heroSecondaryCta: "Offres d'Emploi",
    founderLabel: "Fondateur : Nayituriki Emmanuel",
    marketLabel: "Lancement : Kigali, Rwanda · Portée Mondiale",
    languageLabel: "Langue de l'interface",
    verifiedFactsLabel: "Consensus Vérifié & Sources Primaires",
    disputedLabel: "Interprétations Contestées & Historiographie",
    uncertaintiesLabel: "Incertitudes Historiques & Lacunes",
  },
  rw: {
    brandTitle: "History Job & Practice Pro",
    navAcademy: "Ishuri ry'Amateka",
    navResearch: "Ubushakashatsi",
    navPractice: "Imyitozo",
    navJobs: "Imirimo n'Umwuga",
    navHistorian: "Umuhanga AI",
    navPortfolio: "Umwirondoro",
    slogan: "Sobanukirwa Kahise. Menya None. Wubake Ejo Hazaza.",
    heroTitle: "Guhuza Ubumenyi bw'Amateka, Imyitozo y'Umwuga n'Amahirwe y'Akazi",
    heroSubtitle:
      "Urubuga mpuzamahanga rutangirira mu Rwanda rukagera ku isi yose—rutanga amasomo y'amateka, imyitozo yo gukora mu nzu ndangamurage n'ubushyinguranyandiko, ndetse n'isoko ry'imirimo yizewe.",
    heroPrimaryCta: "Tangira Kwiga",
    heroSecondaryCta: "Reba Imirimo",
    founderLabel: "Uwashinze Umushinga: Nayituriki Emmanuel",
    marketLabel: "Itangiriro: Kigali, Rwanda · Ku Isi Yose",
    languageLabel: "Ururimi rw'Urubuga",
    verifiedFactsLabel: "Ibimenyetso Byemejwe n'Inyandiko",
    disputedLabel: "Ibitekerezo Bitandukanye by'Abahanga",
    uncertaintiesLabel: "Ibitaramenyekana mu Mateka",
  },
  sw: {
    brandTitle: "History Job & Practice Pro",
    navAcademy: "Chuo cha Historia",
    navResearch: "Muda & Utafiti",
    navPractice: "Mazoezi",
    navJobs: "Ajira na Kazi",
    navHistorian: "Mwanahistoria AI",
    navPortfolio: "Wasifu Wangu",
    slogan: "Elewa Zamani. Tawala Sasa. Jenga Wakati Ujao.",
    heroTitle: "Kuunganisha Elimu ya Historia na Kazi za Vitendo na Uhifadhi wa Urithi",
    heroSubtitle:
      "Jukwaa la kimataifa linaloanzia Rwanda kuelekea ulimwenguni—likiunganisha masomo ya historia, mafunzo ya makumbusho na akiolojia, uchambuzi wa nyaraka, na ajira zilizothibitishwa.",
    heroPrimaryCta: "Fungua Chuo",
    heroSecondaryCta: "Soko la Ajira",
    founderLabel: "Mwanzilishi: Nayituriki Emmanuel",
    marketLabel: "Kituo cha Mwanzo: Kigali, Rwanda · Kimataifa",
    languageLabel: "Lugha ya Jukwaa",
    verifiedFactsLabel: "Ukweli Uliothibitishwa na Nyaraka",
    disputedLabel: "Tafsiri Zinazobishaniwa",
    uncertaintiesLabel: "Mambo Yasiyothibitika Kihistoria",
  },
};

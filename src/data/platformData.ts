import type {
  ArchiveDocument,
  CareerPathway,
  Course,
  HeritageSite,
  JobListing,
  PracticeScenario,
  SubscriptionPlan,
  TimelineEvent,
} from "../types/history";

export const LEARNING_PATHWAY_LEVELS = [
  {
    level: 1 as const,
    title: "History Beginner",
    subtitle: "Historical foundations and world civilizations",
    outcome: "Chronological literacy and regional context across Africa and the world.",
  },
  {
    level: 2 as const,
    title: "History Student",
    subtitle: "Historical research, writing, and source analysis",
    outcome: "Distinguishing primary from secondary evidence and writing cited briefs.",
  },
  {
    level: 3 as const,
    title: "Practical Historian",
    subtitle: "Archives, museums, and fieldwork education",
    outcome: "Hands-on accessioning, stratigraphy, and oral history interviewing.",
  },
  {
    level: 4 as const,
    title: "Professional Specialist",
    subtitle: "Specialized historical research and heritage management",
    outcome: "Conservation planning, exhibition curation, and provenance auditing.",
  },
  {
    level: 5 as const,
    title: "Career Development",
    subtitle: "Job preparation, professional portfolio, and career advancement",
    outcome: "Verified career readiness, CV precision, and interview mastery.",
  },
];

export const COURSES: Course[] = [
  {
    id: "crs-rw-ancient",
    code: "HIS-101",
    title: "Pre-Colonial Kingdoms of the Great Lakes & Rwanda",
    category: "African History",
    level: 1,
    levelTitle: "Level 1 · History Beginner",
    regionFocus: "Rwanda & Great Lakes Region",
    durationHours: 6,
    instructor: "Dr. Mukamana Clémence",
    institution: "Kigali Historical Institute",
    overview:
      "Examine political institutions, oral dynastic poetry (ibisigo), ironworking traditions, and agro-pastoral economies in the Great Lakes region from early settlements through the Nyiginya Kingdom.",
    learningObjectives: [
      "Evaluate oral royal chronicles alongside archaeological Urewe pottery evidence.",
      "Distinguish verified iron-age radiocarbon dates from later court recensions.",
      "Trace regional trade networks connecting Rwanda, Lake Victoria, and the Indian Ocean.",
    ],
    passingScorePercent: 66,
    lessons: [
      {
        id: "l-101-1",
        title: "01. Urewe Ironworking & Early Settlement Archaeology",
        durationMinutes: 40,
        summary: "Material evidence of Early Iron Age communities across the Great Lakes.",
        readingText:
          "Excavations across southern and central Rwanda—most notably around Kabuye and Gisagara—have uncovered Early Iron Age furnaces and distinctive dimple-based Urewe ceramics. Radiocarbon sequences indicate skilled iron smelting by the first millennium BCE–CE, supporting dense banana and sorghum cultivation long before European contact.",
        primaryCitation:
          "Van Grunderbeek, M.-C., Roche, E., & Doutrelepont, H. (1983). Le Premier Âge du Fer au Rwanda et au Burundi.",
        distinctionNote:
          "Verified dates come from charcoal radiocarbon assays; linguistic links to specific clans remain scholarly hypotheses.",
      },
      {
        id: "l-101-2",
        title: "02. Court Institutions, Ubuhake & Oral Historiography",
        durationMinutes: 45,
        summary: "How royal courts preserved memory through ibisigo and ubwiru.",
        readingText:
          "The Nyiginya kingdom maintained specialized ritualists (abiru) and dynastic poets (abasizi) who memorized institutional codes and praise lineages. Modern historians cross-examine Alexis Kagame's mid-20th-century transcriptions against comparative regional traditions in Burundi and Buganda to separate court ideology from verifiable political chronology.",
        primaryCitation:
          "Vansina, Jan (2004). Antecedents to Modern Rwanda: The Nyiginya Kingdom. University of Wisconsin Press.",
        distinctionNote:
          "Exact regnal lengths before the late 18th century are debated among oral historians.",
      },
    ],
    examQuestions: [
      {
        id: "q-101-1",
        prompt: "What type of physical evidence provides the firmest chronological anchor for Early Iron Age settlements in Rwanda?",
        options: [
          "Radiocarbon dating of smelting furnaces and Urewe ceramics",
          "20th-century colonial administrative maps",
          "Printed European travelogues from the 1920s",
          "Undated folk proverbs alone",
        ],
        correctIndex: 0,
        explanation:
          "Charcoal from smelting furnaces associated with Urewe ceramics allows direct radiocarbon dating.",
      },
      {
        id: "q-101-2",
        prompt: "Why do contemporary historians cross-reference ubwiru and ibisigo traditions with neighboring kingdoms?",
        options: [
          "Because oral traditions never contain useful historical data",
          "To control for court-centered ideological framing and verify chronology",
          "To replace archaeological fieldwork completely",
          "To eliminate all African primary sources",
        ],
        correctIndex: 1,
        explanation:
          "Comparative cross-referencing separates official royal narrative framing from corroborated regional events.",
      },
      {
        id: "q-101-3",
        prompt: "Which scholarly discipline works alongside oral history to date pre-colonial Great Lakes iron metallurgy?",
        options: [
          "Numismatic heraldry",
          "Archaeological stratigraphy and archaeometry",
          "Maritime admiralty law",
          "Industrial steam engineering",
        ],
        correctIndex: 1,
        explanation:
          "Archaeological excavation and radiocarbon/metallurgical analysis establish material timelines.",
      },
    ],
  },
  {
    id: "crs-world-ancient",
    code: "HIS-104",
    title: "Ancient Civilizations: Kush, Aksum, Mesopotamia & Alexandria",
    category: "Ancient Civilizations",
    level: 1,
    levelTitle: "Level 1 · History Beginner",
    regionFocus: "Nile Valley, Horn of Africa & Mediterranean",
    durationHours: 8,
    instructor: "Prof. Karekezi Jean-Baptiste",
    institution: "Global History Faculty",
    overview:
      "Compare state formation, monumental architecture, scripts (cuneiform, Ge'ez, Meroitic), and Red Sea–Indian Ocean commerce across antiquity.",
    learningObjectives: [
      "Compare administrative writing systems in Mesopotamia, Meroë, and Aksum.",
      "Analyze ancient trade connections linking East Africa to Mediterranean ports.",
    ],
    passingScorePercent: 66,
    lessons: [
      {
        id: "l-104-1",
        title: "01. Aksumite Currency & Red Sea Trade Diplomacy",
        durationMinutes: 35,
        summary: "How Aksum minted gold coinage to project sovereignty across global trade lanes.",
        readingText:
          "From the 3rd to 7th centuries CE, the Kingdom of Aksum (modern northern Ethiopia and Eritrea) minted gold, silver, and bronze coins bearing Greek and Ge'ez legends. Paired with the Periplus of the Erythraean Sea, coinage demonstrates Aksum's direct integration into Roman, South Arabian, and Indian Ocean commerce.",
        primaryCitation:
          "Munro-Hay, Stuart (1991). Aksum: An African Civilisation of Late Antiquity. Edinburgh University Press.",
        distinctionNote:
          "Minted coin legends confirm ruler sequences; inland rural demographic totals remain estimates.",
      },
    ],
    examQuestions: [
      {
        id: "q-104-1",
        prompt: "What makes Aksumite gold coinage valuable to historians of late antiquity?",
        options: [
          "It provides ruler names, religious shifts, and evidence of international trade reach",
          "It was minted exclusively for domestic barter in Europe",
          "It replaced all written inscriptions in Ge'ez",
          "It dates exclusively to the 19th century",
        ],
        correctIndex: 0,
        explanation:
          "Coin legends and metallurgy document royal succession, religious transitions, and international commerce.",
      },
      {
        id: "q-104-2",
        prompt: "Which first-century maritime text describes Red Sea and East African coastal trade?",
        options: [
          "Magna Carta",
          "The Periplus of the Erythraean Sea",
          "Treaty of Westphalia",
          "Domesday Book",
        ],
        correctIndex: 1,
        explanation:
          "The Periplus of the Erythraean Sea is a key primary Greek navigational and commercial account.",
      },
      {
        id: "q-104-3",
        prompt: "Why is Meroitic script still partially elusive to modern epigraphers?",
        options: [
          "No inscriptions survive on stone",
          "Phonetic values are deciphered, but vocabulary/grammar remain only partly understood",
          "It is written in modern French",
          "All Meroitic texts were digital",
        ],
        correctIndex: 1,
        explanation:
          "Scholars can read the phonetic alphabet of Meroitic, yet full lexical translation remains incomplete.",
      },
    ],
  },
  {
    id: "crs-hist-methods",
    code: "RES-202",
    title: "Source Criticism, Citation Standards & Archival Method",
    category: "World History",
    level: 2,
    levelTitle: "Level 2 · History Student",
    regionFocus: "International Comparative Method",
    durationHours: 7,
    instructor: "Dr. Uwimana Nadine",
    institution: "East African Archival Academy",
    overview:
      "Master internal and external source criticism, primary vs. secondary source hierarchies, provenance verification, and Chicago/APA academic citation.",
    learningObjectives: [
      "Perform external authentication and internal bias evaluation on historical records.",
      "Construct transparent bibliographies separating primary archives from scholarship.",
    ],
    passingScorePercent: 66,
    lessons: [
      {
        id: "l-202-1",
        title: "01. External & Internal Source Criticism",
        durationMinutes: 50,
        summary: "Evaluating authorship, material medium, audience, and corroboration.",
        readingText:
          "Historical verification rests on two pillars: external criticism (is the document genuine, properly dated, and unaltered?) and internal criticism (what could the author actually observe, and what institutional pressures shaped their framing?). Uncorroborated single accounts are flagged as provisional rather than settled fact.",
        primaryCitation:
          "Howell, Martha & Prevenier, Walter (2001). From Reliable Sources: An Introduction to Historical Methods.",
        distinctionNote:
          "Authenticity of a physical document does not automatically mean every claim inside it is accurate.",
      },
    ],
    examQuestions: [
      {
        id: "q-202-1",
        prompt: "What does external source criticism primarily investigate?",
        options: [
          "Whether the physical document, date, and authorship are authentic",
          "Whether the author's political opinion is popular today",
          "How to design museum gift shop merchandise",
          "Whether the text has been adapted into film",
        ],
        correctIndex: 0,
        explanation:
          "External criticism establishes physical authenticity, provenance, and authorship.",
      },
      {
        id: "q-202-2",
        prompt: "If a single colonial administrative report makes an extraordinary demographic claim without census data, how should a historian treat it?",
        options: [
          "Present it as uncontested quantitative fact",
          "Flag it as an uncorroborated estimate and cross-check independent sources",
          "Delete it from the archive",
          "Cite it without mentioning the author's institutional role",
        ],
        correctIndex: 1,
        explanation:
          "Uncorroborated estimates must be clearly attributed and flagged as provisional or contested.",
      },
      {
        id: "q-202-3",
        prompt: "Which citation style is the standard benchmark in professional historical monographs?",
        options: [
          "Chicago Notes and Bibliography",
          "AP News Wire Style",
          "IEEE Hardware Spec",
          "No citations if using primary documents",
        ],
        correctIndex: 0,
        explanation:
          "Chicago Notes and Bibliography supports detailed archival box/folio references.",
      },
    ],
  },
  {
    id: "crs-archival-practice",
    code: "ARC-305",
    title: "Archival Preservation, Digital Cataloguing & Museum Curation",
    category: "Social & Cultural",
    level: 3,
    levelTitle: "Level 3 · Practical Historian",
    regionFocus: "International Archival Standards (ISAD-G)",
    durationHours: 10,
    instructor: "Habimana Patrick, M.A.",
    institution: "Heritage Conservation Consortium",
    overview:
      "Practical training in accession numbering, acid-free housing, environmental monitoring (RH/temperature), metadata schema (ISAD-G), and ethical exhibition design.",
    learningObjectives: [
      "Draft ISAD(G)-compliant archival descriptions with provenance trails.",
      "Apply preventive conservation standards for paper, textiles, and ironwork.",
    ],
    passingScorePercent: 66,
    lessons: [
      {
        id: "l-305-1",
        title: "01. ISAD(G) Descriptive Standards & Accession Control",
        durationMinutes: 55,
        summary: "Structuring multi-level archival descriptions from fonds down to item.",
        readingText:
          "International archival practice preserves 'respect des fonds'—never mixing records from distinct originating institutions. Every item receives a unique accession code, physical condition assessment, and provenance history before digitization.",
        primaryCitation:
          "International Council on Archives (2000). ISAD(G): General International Standard Archival Description.",
        distinctionNote:
          "Platform training builds operational fluency; national archival appointments may require statutory civil-service or degree credentials.",
      },
    ],
    examQuestions: [
      {
        id: "q-305-1",
        prompt: "What does the archival principle 'respect des fonds' require?",
        options: [
          "Sorting all documents worldwide alphabetically by topic",
          "Keeping records grouped by the originating creator/institution rather than mixing collections",
          "Discarding duplicate receipts before cataloguing",
          "Storing paper manuscripts in direct sunlight",
        ],
        correctIndex: 1,
        explanation:
          "Respect des fonds preserves the organic context and provenance of records.",
      },
      {
        id: "q-305-2",
        prompt: "Why do museums log accession numbers before creating public digital scans?",
        options: [
          "To maintain an unbroken chain of custody and link digital surrogates to physical holdings",
          "To increase file size",
          "To replace physical conservation",
          "To hide the donor's identity permanently",
        ],
        correctIndex: 0,
        explanation:
          "Accession numbers bind metadata, legal custody, and preservation records to physical artifacts.",
      },
      {
        id: "q-305-3",
        prompt: "Which environmental factor accelerates ink corrosion and paper embrittlement most severely?",
        options: [
          "Unstable high relative humidity and UV exposure",
          "Acid-free buffered folders",
          "Cool, dark archival vaults",
          "Cotton-rag interleaving tissue",
        ],
        correctIndex: 0,
        explanation:
          "Fluctuating high humidity and UV light accelerate hydrolysis and fading.",
      },
    ],
  },
  {
    id: "crs-econ-political",
    code: "ECN-401",
    title: "Political Economy, Trade Routes & Post-Colonial Reconstruction",
    category: "Political & Economic",
    level: 4,
    levelTitle: "Level 4 · Professional Specialist",
    regionFocus: "Africa, Europe & Global Trade",
    durationHours: 9,
    instructor: "Dr. Niyonzima Eric",
    institution: "Global Policy & History Centre",
    overview:
      "Analyze Trans-Saharan trade, Atlantic mercantilism, Bretton Woods monetary architecture, and Rwanda's post-1994 institutional and economic reconstruction.",
    learningObjectives: [
      "Evaluate fiscal and trade ledgers as quantitative historical evidence.",
      "Compare post-conflict heritage memorialization and civic reconciliation models.",
    ],
    passingScorePercent: 66,
    lessons: [
      {
        id: "l-401-1",
        title: "01. Trans-Saharan Gold, Salt & Manuscript Economies",
        durationMinutes: 45,
        summary: "How scholarship and commerce reinforced each other in Timbuktu and Gao.",
        readingText:
          "Caravan networks across the Sahara transported gold from Bure and Bambuk alongside salt from Taghaza—and tens of thousands of legal, astronomical, and poetic manuscripts copied in Timbuktu. Economic history reveals paper supply chains from Venice and North Africa fueling West African scholarly workshops.",
        primaryCitation:
          "Lydon, Ghislaine (2009). On Trans-Saharan Trails: Islamic Law, Trade Networks, and Cross-Cultural Exchange.",
        distinctionNote:
          "Exact manuscript counts in private family libraries continue to be catalogued.",
      },
    ],
    examQuestions: [
      {
        id: "q-401-1",
        prompt: "What dual role did Trans-Saharan caravan networks play in Mali and Songhai?",
        options: [
          "They moved bulk commodities alongside scholarly manuscripts, paper, and legal correspondence",
          "They operated exclusively during the 1950s",
          "They banned written contracts",
          "They connected only coastal European ports",
        ],
        correctIndex: 0,
        explanation:
          "Caravans carried gold, salt, textiles, paper, and scholarly books simultaneously.",
      },
      {
        id: "q-401-2",
        prompt: "Why are commercial contracts in family archives critical for economic historians?",
        options: [
          "They reveal prices, credit rules, and dispute mechanisms directly from daily practice",
          "They replace macroeconomic statistics with fiction",
          "They are always written in stone",
          "They omit dates and parties",
        ],
        correctIndex: 0,
        explanation:
          "Primary contracts provide granular quantitative evidence of prices, credit, and legal norms.",
      },
      {
        id: "q-401-3",
        prompt: "Which contemporary factor most enhances heritage research in post-conflict societies?",
        options: [
          "Ethical archival stewardship paired with community oral testimony",
          "Destroying contested administrative files",
          "Prohibiting public museum access",
          "Ignoring international conservation ethics",
        ],
        correctIndex: 0,
        explanation:
          "Preserving physical records alongside ethically recorded survivor and community testimony anchors accountability.",
      },
    ],
  },
  {
    id: "crs-career-launch",
    code: "CAR-501",
    title: "Military, Diplomatic & Heritage Career Portfolio Mastery",
    category: "Modern & Contemporary",
    level: 5,
    levelTitle: "Level 5 · Career Development",
    regionFocus: "International Job Readiness",
    durationHours: 5,
    instructor: "Nayituriki Emmanuel & Advisory Faculty",
    institution: "History Job & Practice Pro Career Lab",
    overview:
      "Translate historical research, military/diplomatic archival analysis, and museum training into competitive CVs, fellowship proposals, and structured interview portfolios.",
    learningObjectives: [
      "Articulate archival, analytical, and heritage-management skills for employers.",
      "Distinguish platform skill certificates from statutory professional licensing.",
    ],
    passingScorePercent: 66,
    lessons: [
      {
        id: "l-501-1",
        title: "01. Building an Evidence-Based Historian Portfolio",
        durationMinutes: 40,
        summary: "Presenting curated finding aids, exhibition briefs, and cited policy memos.",
        readingText:
          "Museums, ministries, NGOs, and documentary studios hire candidates who demonstrate concrete artifacts of practice: an annotated finding aid, an exhibition label set, a heritage impact brief, or a verified primary-source research memo. Always distinguish educational training completions from university degrees or national teaching licenses.",
        primaryCitation:
          "American Historical Association (2023). Career Diversity for Historians Implementation Guide.",
        distinctionNote:
          "Certificates issued by this platform document course completion and applied simulation practice, not statutory state accreditation.",
      },
    ],
    examQuestions: [
      {
        id: "q-501-1",
        prompt: "What most strengthens a job application for a junior archivist or museum curatorial assistant?",
        options: [
          "Concrete portfolio samples such as an ISAD(G) catalog record or exhibition brief",
          "Listing only broad course names with no practical samples",
          "Claiming statutory licensing without official accreditation",
          "Omitting citation and provenance skills",
        ],
        correctIndex: 0,
        explanation:
          "Employers prioritize verifiable evidence of applied cataloguing, research, and communication.",
      },
      {
        id: "q-501-2",
        prompt: "How should an applicant represent an online practical training certificate alongside formal credentials?",
        options: [
          "Clearly label it as applied training/continuing education distinct from state/university accreditation",
          "List it as a doctoral degree",
          "Omit the issuing institution",
          "Avoid mentioning practical simulations",
        ],
        correctIndex: 0,
        explanation:
          "Ethical transparency distinguishes practical professional training from legally regulated degrees.",
      },
      {
        id: "q-501-3",
        prompt: "Which historical subfield commonly informs security studies, peacebuilding archives, and foreign policy analysis?",
        options: [
          "Military & Diplomatic History",
          "Botanical taxonomy alone",
          "Pastry arts",
          "Astrological forecasting",
        ],
        correctIndex: 0,
        explanation:
          "Military and diplomatic history train analysts in treaty archives, conflict causation, and institutional memory.",
      },
    ],
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "tl-1",
    yearSort: -3000,
    dateDisplay: "c. 3000 BCE",
    era: "Ancient",
    region: "Africa",
    title: "Early Nile Valley State Unification & Hieroglyphic Administration",
    summary:
      "Emergence of centralized Nile Valley administration in Upper/Lower Egypt alongside contemporary Nubian A-Group polities.",
    verifiedConsensus:
      "Confirmed through Narmer Palette iconography, Abydos tomb labels (U-j), and ceramic trade goods across Qustul.",
    historiographicalDebate:
      "Scholars debate the degree of sudden military conquest versus gradual economic integration in early unification.",
    archiveCitation: "British Museum EA 32169 · Dreyer, G. (1998) Umm el-Qaab I.",
  },
  {
    id: "tl-2",
    yearSort: -500,
    dateDisplay: "c. 500 BCE – 300 CE",
    era: "Ancient",
    region: "Rwanda & East Africa",
    title: "Urewe Iron Metallurgy & Highland Settlement in the Great Lakes",
    summary:
      "Communities across Rwanda, Burundi, and Lake Victoria pioneer high-temperature bloomery iron smelting and decorated Urewe pottery.",
    verifiedConsensus:
      "Verified via multiple radiocarbon-dated furnace sites in southern Rwanda (Kabuye, Remera) and northwestern Tanzania.",
    historiographicalDebate:
      "Exact routes and timing of Bantu linguistic dispersal relative to independent iron-smelting innovation remain actively researched.",
    archiveCitation: "National Museums of Rwanda Excavation Registry · Van Grunderbeek (1983).",
  },
  {
    id: "tl-3",
    yearSort: 1100,
    dateDisplay: "c. 11th – 15th Century",
    era: "Medieval & Pre-Colonial",
    region: "Africa",
    title: "Great Zimbabwe Stone Enclosures & Indian Ocean Gold Trade",
    summary:
      "Dry-stone granite architecture at Great Zimbabwe rises as a political and commercial hub linking plateau goldfields to Kilwa Kisiwani.",
    verifiedConsensus:
      "Stratigraphy, imported Persian/Chinese ceramics, and radiocarbon dates confirm indigenous Shona construction.",
    historiographicalDebate:
      "Historians debate exact population sizes inside the Great Enclosure versus surrounding terraced settlements.",
    archiveCitation: "UNESCO World Heritage Dossier #364 · Garlake, P. (1973).",
  },
  {
    id: "tl-4",
    yearSort: 1450,
    dateDisplay: "15th – 17th Century",
    era: "Medieval & Pre-Colonial",
    region: "Rwanda & East Africa",
    title: "Consolidation of the Kingdom of Rwanda (Gihanga to Ruganzu II Ndori)",
    summary:
      "Territorial expansion from central Gasabo, institutionalization of ubwiru ritual codes, and agricultural centralization across the central highlands.",
    verifiedConsensus:
      "Core institutional structures (royal drums, armies, court poetry) are documented in comparative oral corpora.",
    historiographicalDebate:
      "Chronological placement of early founding rulers like Gihanga versus 17th-century Ruganzu II Ndori involves interpretive variance.",
    archiveCitation: "Vansina, J. (2004), Antecedents to Modern Rwanda · IRST Oral Archive, Butare.",
  },
  {
    id: "tl-5",
    yearSort: 1500,
    dateDisplay: "c. 1464 – 1591",
    era: "Early Modern",
    region: "Africa",
    title: "Songhai Empire & the Sankoré Manuscript Workshops of Timbuktu",
    summary:
      "Askia Muhammad's patronage expands Timbuktu's scholarly networks, producing works in jurisprudence, astronomy, medicine, and chronicles.",
    verifiedConsensus:
      "Verified by surviving Arabic and Ajami manuscripts (Tarikh al-Sudan, Tarikh al-Fattash) preserved in Timbuktu libraries.",
    historiographicalDebate:
      "Scholars debate the authorship layers and later 19th-century interpolations inside Tarikh al-Fattash.",
    archiveCitation: "Mamma Haidara Library, Timbuktu · Hunwick, J. (1999).",
  },
  {
    id: "tl-6",
    yearSort: 1884,
    dateDisplay: "1884 – 1899",
    era: "Modern",
    region: "Global",
    title: "Berlin Conference & Colonial Boundary Partition of East Africa",
    summary:
      "European diplomatic partition alters East African sovereignty, placing Rwanda and Burundi under German East Africa before League of Nations mandate.",
    verifiedConsensus:
      "Documented via the 1885 General Act of Berlin, German colonial treaties, and 1894–1899 administrative dispatches.",
    historiographicalDebate:
      "Historians analyze the extent of local diplomatic agency by King Kigeli IV Rwabugiri in resisting early external incursion.",
    archiveCitation: "Bundesarchiv Berlin R 1001 · Des Forges, A. (2011), Defeat Is the Only Bad News.",
  },
  {
    id: "tl-7",
    yearSort: 1962,
    dateDisplay: "1 July 1962",
    era: "Modern",
    region: "Rwanda & East Africa",
    title: "Restoration of Rwandan Independence & Post-Mandate Statehood",
    summary:
      "Termination of the Belgian UN Trust Territory of Ruanda-Urundi, establishing the independent Republic of Rwanda.",
    verifiedConsensus:
      "Recorded in UN General Assembly Resolution 1746 (XVI) and diplomatic instruments of 1 July 1962.",
    historiographicalDebate:
      "Scholars analyze how colonial administrative identity categories shaped post-independence political crises.",
    archiveCitation: "UN General Assembly Resolution 1746 (XVI) · Kigali National Archives.",
  },
  {
    id: "tl-8",
    yearSort: 2004,
    dateDisplay: "2004 – Present",
    era: "Contemporary",
    region: "Rwanda & East Africa",
    title: "Memorial Preservation, Digital Archives & Heritage Tourism Growth",
    summary:
      "Opening of the Kigali Genocide Memorial archive, expansion of the Rwanda Cultural Heritage Academy, and international digitization partnerships.",
    verifiedConsensus:
      "Documented through institutional registries, UNESCO World Heritage inscriptions (2023), and digitized oral testimony collections.",
    historiographicalDebate:
      "Specialists examine best practices in balancing open digital research access with trauma-informed privacy ethics.",
    archiveCitation: "Rwanda Cultural Heritage Academy · UNESCO WHC 2023.",
  },
];

export const ARCHIVE_DOCUMENTS: ArchiveDocument[] = [
  {
    id: "doc-rw-1",
    accessionNumber: "ACC. RW-ARC-1962-04",
    title: "UN General Assembly Resolution 1746 (XVI): Future of Ruanda-Urundi",
    sourceType: "Primary",
    origin: "New York / Kigali",
    dateCreated: "27 June 1962",
    repository: "United Nations Dag Hammarskjöld Library & Rwanda National Archive",
    languageOriginal: "English / French (Official UN Text)",
    excerptOriginal:
      "Decides, in agreement with the Administering Authority, to terminate the Trusteeship Agreement of 13 December 1946 in respect of Ruanda-Urundi on 1 July 1962, on which date Rwanda and Burundi shall emerge as two independent and sovereign States.",
    excerptEnglish:
      "Formally terminates the UN Trusteeship Agreement on 1 July 1962 and recognizes Rwanda and Burundi as two separate sovereign states.",
    provenanceNotes:
      "Official multilateral diplomatic instrument adopted at the 1118th plenary meeting following the UN Commission for Ruanda-Urundi report.",
    limitationsOrBias:
      "Reflects Cold War UN diplomatic consensus and legal statehood frameworks rather than grassroots socio-economic conditions inside local communes.",
    citationChicago:
      'United Nations General Assembly, Resolution 1746 (XVI), "The Future of Ruanda-Urundi," A/RES/1746(XVI) (27 June 1962).',
    citationApa:
      "United Nations General Assembly. (1962, June 27). The future of Ruanda-Urundi (Resolution 1746 [XVI]).",
  },
  {
    id: "doc-timbuktu-2",
    accessionNumber: "ACC. ML-SAV-1589-12",
    title: "Commercial Partnership & Paper Acquisition Ledger (Timbuktu / Tuat)",
    sourceType: "Primary",
    origin: "Timbuktu, Songhai",
    dateCreated: "Late 16th Century (c. 1589)",
    repository: "SAVAMA-DCI Digitized Family Manuscripts Collection",
    languageOriginal: "Classical Arabic (Maghribi script)",
    excerptOriginal:
      "Aqarra al-sharīkān bi-taslīm thalāthīn rizmatan min al-kāghid al-bunduqī muqābila qīmatihi min al-tibr al-mawzūn...",
    excerptEnglish:
      "The two commercial partners acknowledge receipt of thirty reams of Venetian-watermarked paper valued against weighed gold dust, to be settled upon caravan arrival at Gao.",
    provenanceNotes:
      "Preserved within a private scholar-merchant family collection and digitized during the Timbuktu manuscript conservation program.",
    limitationsOrBias:
      "Represents elite literate urban merchant networks; does not capture informal rural exchange.",
    citationChicago:
      "Commercial Paper Ledger, Folio 12r, c. 1589, SAVAMA-DCI Digital Archive, Timbuktu.",
    citationApa:
      "SAVAMA-DCI Digital Archive. (c. 1589). Commercial partnership and paper acquisition ledger (Folio 12r). Timbuktu.",
  },
  {
    id: "doc-vansina-3",
    accessionNumber: "ACC. SEC-2004-09",
    title: "Historiographical Assessment of Nyiginya Royal Chronicles",
    sourceType: "Secondary",
    origin: "Madison, Wisconsin / Butare",
    dateCreated: "2004",
    repository: "University Research Monograph Collection",
    languageOriginal: "English",
    excerptOriginal:
      "Oral traditions recorded in the twentieth century were not static fossils of the past; they reflected active political competition over land, cattle clientage, and succession.",
    excerptEnglish:
      "Modern historians interpret recorded court traditions critically by comparing multiple lineages and avoiding unverified retroactive projections.",
    provenanceNotes:
      "Synthesizes field interviews conducted in Rwanda in the late 1950s with colonial archival records and archaeology.",
    limitationsOrBias:
      "Secondary synthesis dependent on available 1950s informants; ongoing archaeology continues to refine pre-17th-century dates.",
    citationChicago:
      "Vansina, Jan. Antecedents to Modern Rwanda: The Nyiginya Kingdom. Madison: University of Wisconsin Press, 2004.",
    citationApa:
      "Vansina, J. (2004). Antecedents to modern Rwanda: The Nyiginya kingdom. University of Wisconsin Press.",
  },
];

export const PRACTICE_SCENARIOS: PracticeScenario[] = [
  {
    id: "prac-archaeology",
    code: "PRAC-ARC-01",
    title: "Archaeological Stratigraphic Grid & Context Sheet Exercise",
    careerAlignment: "Archaeologist · Heritage Conservation Officer",
    difficulty: "Field Specialist",
    durationMinutes: 35,
    instructions:
      "Examine the three excavated soil strata from Trench B2 (Highland Savanna Site). Match each layer to its most probable chronological horizon based on law of superposition and associated finds, then write a concise field context log.",
    learningObjectives: [
      "Apply the Law of Superposition (deeper undisturbed strata are older).",
      "Record standardized trench coordinates, matrix color, and artifact associations.",
    ],
    evaluationCriteria: [
      "Accurate relative dating order across all three strata",
      "Clear separation of observed physical matrix from interpretive hypotheses",
      "Precise documentation of charcoal samples for radiocarbon verification",
    ],
    artifactOrBrief:
      "Trench B2 measures 2m x 2m. You have uncovered ceramic rims, iron slag, and an imported glass bead in distinct stratigraphic layers.",
    interactiveStratigraphy: [
      {
        layer: "Stratum I (0–22 cm)",
        depthCm: "0–22 cm",
        soilDescription: "Loose dark loam with modern root disturbance and ash lens",
        finds: "19th-century European blue glass trade bead & terracotta pipe fragment",
        correctPeriod: "19th-Century Trade Horizon",
      },
      {
        layer: "Stratum II (22–58 cm)",
        depthCm: "22–58 cm",
        soilDescription: "Compact reddish-brown clay with tuyère pipe fragments and charcoal",
        finds: "Iron bloomery slag, charcoal sample C-14-08, roulette-decorated pottery",
        correctPeriod: "Late Iron Age (c. 1200–1700 CE)",
      },
      {
        layer: "Stratum III (58–94 cm)",
        depthCm: "58–94 cm",
        soilDescription: "Dense ochre subsoil resting above weathered bedrock",
        finds: "Dimple-based bevelled Urewe ceramic rim sherd & carbonized sorghum seed",
        correctPeriod: "Early Iron Age (c. 400 BCE–600 CE)",
      },
    ],
    sampleFields: [
      {
        label: "Field Context Summary & Dating Justification",
        placeholder:
          "Explain how superposition and artifact associations establish the sequence from Stratum III up to Stratum I, and note which samples require lab testing...",
      },
    ],
  },
  {
    id: "prac-archival",
    code: "PRAC-DOC-02",
    title: "Archival Document Cataloguing & Preservation Assessment",
    careerAlignment: "Archivist · Documentary Researcher",
    difficulty: "Intermediate",
    durationMinutes: 30,
    instructions:
      "Draft an ISAD(G)-aligned cataloguing record for a newly donated 1954 municipal land register from Huye/Astrida showing iron-gall ink fading and damp staining along the spine.",
    learningObjectives: [
      "Assign structured accession metadata (Reference Code, Creator, Date, Extent).",
      "Identify immediate preventive conservation steps before digitization.",
    ],
    evaluationCriteria: [
      "Complete provenance and physical condition note",
      "Appropriate non-invasive stabilization recommendation (no tape or lamination)",
      "Clear access-restriction or privacy check for living individuals",
    ],
    artifactOrBrief:
      "Item: Bound ledger, 184 pages, handwritten French/Kinyarwanda annotations, 1954–1958. Foxing along edges, brittle spine sewing, minor damp tide-mark on pages 12–18.",
    sampleFields: [
      {
        label: "ISAD(G) Scope, Provenance & Conservation Action Plan",
        placeholder:
          "Enter proposed reference code, creator/fonds context, conservation housing steps (acid-free folder, RH control), and digitization sequence...",
      },
    ],
  },
  {
    id: "prac-museum",
    code: "PRAC-MUS-03",
    title: "Museum Exhibition Curation & Wall-Text Writing",
    careerAlignment: "Museum Curator · Cultural Tourism Specialist",
    difficulty: "Foundational",
    durationMinutes: 25,
    instructions:
      "Prepare an accessible 90-word museum gallery wall label for a 19th-century forged iron royal spear and woven agaseke basket display, balancing cultural accuracy with visitor clarity.",
    learningObjectives: [
      "Write concise, jargon-free interpretive text at a 65–100 word museum standard.",
      "Credit community craftsmanship and distinguish ceremonial use from oral myth.",
    ],
    evaluationCriteria: [
      "Accurate object title, date range, and material description",
      "Engaging visitor hook without speculative exaggeration",
      "Clear acknowledgement of cultural symbolism and artisan technique",
    ],
    artifactOrBrief:
      "Gallery Theme: 'Craft, Sovereignty & Daily Memory in Highland East Africa'. Target visitors: international travelers, university students, and local families.",
    sampleFields: [
      {
        label: "Draft Gallery Label & Display Lighting/Security Note",
        placeholder:
          "Write the artifact header, 80–100 word interpretive narrative, and brief conservation lighting note (lux limit for organic basket fibers)...",
      },
    ],
  },
  {
    id: "prac-oral",
    code: "PRAC-ORL-04",
    title: "Oral History Interview Protocol & Ethics Simulation",
    careerAlignment: "Historian · Researcher · Genealogy Researcher",
    difficulty: "Intermediate",
    durationMinutes: 30,
    instructions:
      "Design an ethical informed-consent introduction and 5 open-ended interview questions for an elder artisan recounting mid-20th-century pottery and regional market networks.",
    learningObjectives: [
      "Apply informed consent, trauma-aware pacing, and non-leading questioning.",
      "Cross-reference personal memory markers with dated civic events.",
    ],
    evaluationCriteria: [
      "Explicit consent & archival deposit explanation",
      "Open-ended 'how/what' questions avoiding leading prompts",
      "Plan for post-interview transcript verification with the narrator",
    ],
    artifactOrBrief:
      "Narrator: 82-year-old master potter in Muhanga District. Language: Kinyarwanda with English archival summary.",
    sampleFields: [
      {
        label: "Consent Statement & 5 Interview Questions",
        placeholder:
          "Draft your consent introduction, recording permission note, and 5 chronological open-ended questions...",
      },
    ],
  },
];

export const HERITAGE_SITES: HeritageSite[] = [
  {
    id: "her-nyanza",
    name: "King's Palace Museum (Rukari)",
    location: "Nyanza, Southern Province",
    country: "Rwanda",
    era: "Late 19th – Mid-20th Century",
    unescoOrNationalStatus: "National Heritage Museum · Rwanda Cultural Heritage Academy",
    conservationPriority: "Traditional thatch maintenance, humidity monitoring for royal regalia, and oral heritage recording of Inyambo cattle traditions.",
    tourGuideTrainingFocus:
      "Balancing architectural interpretation of the traditional thatched palace with the 1931 colonial-era masonry residence without conflating eras.",
    virtualTourStops: [
      {
        stopNumber: "Stop 01",
        title: "The Thatched Royal Residence (Inzu y'Umwami)",
        interpretationScript:
          "Reconstructed using traditional reed, eucalyptus, and grass techniques. Visitors observe the central hearth, milk-vessel platforms (uruhimbi), and structural symbolism of hospitality.",
      },
      {
        stopNumber: "Stop 02",
        title: "Inyambo Royal Cattle Heritage",
        interpretationScript:
          "Long-horned Inyambo cattle were curated for royal pageantry and oral praise poetry, demonstrating how pastoralism anchored diplomacy and social prestige.",
      },
      {
        stopNumber: "Stop 03",
        title: "The 1931 Modern Residence",
        interpretationScript:
          "Built for King Mutara III Rudahigwa, this brick structure illustrates the architectural transition during Belgian mandate governance.",
      },
    ],
  },
  {
    id: "her-huye",
    name: "Ethnographic Museum of Rwanda",
    location: "Huye (Butare), Southern Province",
    country: "Rwanda",
    era: "Pre-Colonial to 20th Century Collections",
    unescoOrNationalStatus: "East Africa's Premier Ethnographic Repository (Est. 1989)",
    conservationPriority: "Pest-free organic textile storage, basketry light-exposure caps (<50 lux), and digital cataloguing.",
    tourGuideTrainingFocus:
      "Explaining indigenous metallurgy, geometric imigongo art, and pottery across seven thematic galleries with verified provenance.",
    virtualTourStops: [
      {
        stopNumber: "Stop 01",
        title: "Ironworking & Agricultural Tooling Gallery",
        interpretationScript:
          "Displays bellows, forged hoes, and ceremonial blades demonstrating centuries-old highland metallurgical specialization.",
      },
      {
        stopNumber: "Stop 02",
        title: "Imigongo & Basketry Craftsmanship",
        interpretationScript:
          "Showcases geometric cow-dung relief art attributed historically to Kakira of Gisaka alongside intricately coiled agaseke baskets.",
      },
    ],
  },
  {
    id: "her-kigali-memorial",
    name: "Kigali Genocide Memorial & Documentation Archive",
    location: "Gisozi, Kigali",
    country: "Rwanda",
    era: "Contemporary History (1994 & Prevention Education)",
    unescoOrNationalStatus: "UNESCO World Heritage Site (Inscribed 2023)",
    conservationPriority: "Digital preservation of audio-visual survivor testimonies, climate-controlled photographic conservation, and ethical visitor guidance.",
    tourGuideTrainingFocus:
      "Trauma-informed historical facilitation, primary-source accuracy, and comparative genocide prevention pedagogy.",
    virtualTourStops: [
      {
        stopNumber: "Stop 01",
        title: "Historical Context & Media Propaganda Analysis",
        interpretationScript:
          "Examines primary radio transcripts, identity cards, and international diplomatic archives documenting the buildup and failures of intervention.",
      },
      {
        stopNumber: "Stop 02",
        title: "Preservation & Testimony Archive",
        interpretationScript:
          "Demonstrates how oral testimony, forensic documentation, and archival cataloging preserve memory for future generations and researchers.",
      },
    ],
  },
  {
    id: "her-great-zimbabwe",
    name: "Great Zimbabwe National Monument",
    location: "Masvingo Province",
    country: "Zimbabwe",
    era: "11th – 15th Century CE",
    unescoOrNationalStatus: "UNESCO World Heritage Site",
    conservationPriority: "Dry-stone granite wall stabilization, drainage control, and community site-stewardship.",
    tourGuideTrainingFocus:
      "Refuting colonial-era pseudohistory through verified archaeological stratigraphy and Shona oral history.",
    virtualTourStops: [
      {
        stopNumber: "Stop 01",
        title: "The Hill Complex & Great Enclosure",
        interpretationScript:
          "Built entirely without mortar from split granite blocks, demonstrating sophisticated geometric planning and elite ritual authority.",
      },
    ],
  },
];

export const CAREER_PATHWAYS: CareerPathway[] = [
  {
    id: "car-historian",
    roleTitle: "Historian",
    domain: "Research, Policy & Academia",
    practicalTrainingFocus: "Historical research, source criticism, and cited monograph writing.",
    educationalPreparation:
      "Platform courses in historiography, research methods, and primary-source verification.",
    legalOrAccreditationRequirements:
      "Academic faculty or senior public-historian posts typically require an accredited M.A. or Ph.D. from a recognized university.",
    keyEmployers: ["Universities", "Policy Think Tanks", "National Heritage Academies", "Publishing Houses"],
    entrySalaryRange: "600,000 – 1,400,000 RWF/mo (regional) · $48k–$75k (global)",
  },
  {
    id: "car-archaeologist",
    roleTitle: "Archaeologist",
    domain: "Fieldwork & Material Heritage",
    practicalTrainingFocus: "Excavation stratigraphy, artifact cataloguing, GIS mapping, and context sheets.",
    educationalPreparation:
      "Platform field-grid simulations, pottery typology briefs, and heritage impact assessment exercises.",
    legalOrAccreditationRequirements:
      "Legal excavation permits require state heritage authority authorization and an accredited Archaeology/Anthropology degree.",
    keyEmployers: ["National Museums", "Cultural Heritage Agencies", "Infrastructure EIA Consultancies", "Research Expeditions"],
    entrySalaryRange: "550,000 – 1,300,000 RWF/mo · $45k–$72k (global)",
  },
  {
    id: "car-archivist",
    roleTitle: "Archivist",
    domain: "Records & Digital Preservation",
    practicalTrainingFocus: "ISAD(G) cataloguing, preventive paper conservation, and metadata digitization.",
    educationalPreparation:
      "Hands-on accessioning labs, provenance auditing, and archival privacy compliance.",
    legalOrAccreditationRequirements:
      "National archives and public ministries often require a degree in Archival Science, Library/Information Science, or Civil Service certification.",
    keyEmployers: ["National Archives", "Banks & Legal Institutions", "UN Agencies", "University Special Collections"],
    entrySalaryRange: "500,000 – 1,250,000 RWF/mo · $46k–$70k (global)",
  },
  {
    id: "car-curator",
    roleTitle: "Museum Curator",
    domain: "Exhibitions & Collections",
    practicalTrainingFocus: "Collection management, conservation lighting, and interpretive exhibition writing.",
    educationalPreparation:
      "Exhibition design simulations, wall-text workshops, and provenance research labs.",
    legalOrAccreditationRequirements:
      "Senior curator appointments usually require postgraduate Museum Studies or History degrees plus verified collection stewardship.",
    keyEmployers: ["National & Regional Museums", "Memorial Centers", "Cultural Foundations", "Art & Artifact Galleries"],
    entrySalaryRange: "600,000 – 1,500,000 RWF/mo · $50k–$80k (global)",
  },
  {
    id: "car-teacher",
    roleTitle: "History Teacher",
    domain: "Secondary & Civic Education",
    practicalTrainingFocus: "Lesson planning, source-based classroom pedagogy, and examination rubric design.",
    educationalPreparation:
      "Curriculum modules, primary-source teaching kits, and exam question generation.",
    legalOrAccreditationRequirements:
      "Classroom teaching in public or private schools legally requires national teacher licensing (e.g., Rwanda Basic Education Board / Ministry certification).",
    keyEmployers: ["Public & International Secondary Schools", "Teacher Training Colleges", "EdTech Curriculum Teams"],
    entrySalaryRange: "300,000 – 950,000 RWF/mo · $40k–$65k (global)",
  },
  {
    id: "car-researcher",
    roleTitle: "Historical Researcher",
    domain: "Evidence & Litigation/Policy",
    practicalTrainingFocus: "Evidence analysis, oral history verification, and structured academic reporting.",
    educationalPreparation:
      "Comparative archive analysis, citation formatting, and uncertainty flagging.",
    legalOrAccreditationRequirements:
      "No statutory license required for independent research; institutional roles require B.A./M.A. research credentials.",
    keyEmployers: ["Truth & Reconciliation Commissions", "NGOs", "Law Firms (Land/Treaty Research)", "Think Tanks"],
    entrySalaryRange: "480,000 – 1,200,000 RWF/mo · $45k–$75k (global)",
  },
  {
    id: "car-tour-guide",
    roleTitle: "Cultural Tourism Specialist / Tour Guide",
    domain: "Heritage Interpretation",
    practicalTrainingFocus: "Site storytelling, multilingual heritage interpretation, and visitor safety.",
    educationalPreparation:
      "Virtual tour script building, monument interpretation modules, and hospitality ethics.",
    legalOrAccreditationRequirements:
      "Commercial guiding at national parks, memorials, and heritage monuments typically requires national tourism board licensing (e.g., RDB registration).",
    keyEmployers: ["Heritage Tour Operators", "National Museums", "Eco-Cultural Lodges", "Municipal Tourism Boards"],
    entrySalaryRange: "350,000 – 1,000,000 RWF/mo · $35k–$58k (global)",
  },
  {
    id: "car-heritage-officer",
    roleTitle: "Heritage Conservation Officer",
    domain: "Site Protection & Policy",
    practicalTrainingFocus: "Monument condition surveys, UNESCO dossier drafting, and community conservation.",
    educationalPreparation:
      "Conservation priority audits and heritage impact assessment simulations.",
    legalOrAccreditationRequirements:
      "Public regulatory enforcement requires appointment by municipal or national cultural heritage authorities.",
    keyEmployers: ["Cultural Heritage Academies", "Municipal Planning Offices", "UNESCO / ICOMOS Projects"],
    entrySalaryRange: "580,000 – 1,350,000 RWF/mo · $48k–$76k (global)",
  },
  {
    id: "car-documentary",
    roleTitle: "Documentary Researcher",
    domain: "Historical Media & Film",
    practicalTrainingFocus: "Archival footage clearance, fact-checking scripts, and historical visual sourcing.",
    educationalPreparation:
      "Primary-source verification labs and media provenance workshops.",
    legalOrAccreditationRequirements:
      "No statutory license required; copyright clearance knowledge and portfolio credits determine hiring.",
    keyEmployers: ["Documentary Production Studios", "Public Broadcasters", "Digital Museum Channels"],
    entrySalaryRange: "450,000 – 1,100,000 RWF/mo · $44k–$70k (global)",
  },
  {
    id: "car-genealogy",
    roleTitle: "Genealogy Researcher",
    domain: "Family & Lineage History",
    practicalTrainingFocus: "Civil registry tracing, oral lineage cross-checking, and ethical privacy handling.",
    educationalPreparation:
      "Archival indexing, oral interviewing protocols, and lineage chart verification.",
    legalOrAccreditationRequirements:
      "Access to restricted civil registries is governed by national data-protection and vital-records statutes.",
    keyEmployers: ["Independent Consultancy", "Diaspora Heritage Services", "Community Memory Archives"],
    entrySalaryRange: "380,000 – 950,000 RWF/mo · $38k–$62k (global)",
  },
];

export const INITIAL_JOBS: JobListing[] = [
  {
    id: "job-1",
    title: "Junior Archival Digitization Specialist",
    employer: "Rwanda Cultural Heritage Academy",
    employerVerified: true,
    location: "Huye & Kigali",
    country: "Rwanda",
    workMode: "On-site",
    opportunityType: "Paid Role",
    compensation: "650,000 RWF / month",
    deadline: "2027-01-30",
    careerTrack: "Archivist",
    summary:
      "Catalog, stabilize, and digitize 20th-century administrative registers and oral history audio tapes following ISAD(G) metadata standards.",
    requirements: [
      "Bachelor's degree in History, Information Science, or Archival Studies",
      "Fluency in English and Kinyarwanda (French an asset)",
      "Demonstrated metadata cataloguing sample",
    ],
  },
  {
    id: "job-2",
    title: "Museum Curation & Exhibition Intern",
    employer: "Kandt House Museum of Natural & Cultural History",
    employerVerified: true,
    location: "Kigali",
    country: "Rwanda",
    workMode: "On-site",
    opportunityType: "Internship",
    compensation: "200,000 RWF / month stipend",
    deadline: "2027-02-15",
    careerTrack: "Museum Curator",
    summary:
      "Assist senior curators with bilingual exhibition wall-text drafting, object condition logging, and school-group heritage tours.",
    requirements: [
      "Final-year student or recent graduate in History, Heritage, or Museum Studies",
      "Completed Practical Training in Museum Exhibition Curation",
    ],
  },
  {
    id: "job-3",
    title: "East African Iron Age Fieldwork Research Fellow",
    employer: "British Institute in Eastern Africa (BIEA) Partner Program",
    employerVerified: true,
    location: "Nairobi & Regional Field Sites",
    country: "Kenya / Rwanda",
    workMode: "Hybrid",
    opportunityType: "Fellowship",
    compensation: "$1,400 / month research grant",
    deadline: "2027-03-01",
    careerTrack: "Archaeologist",
    summary:
      "Six-month early-career fellowship supporting stratigraphic survey, ceramic typology analysis, and community archaeology workshops.",
    requirements: [
      "Master's degree or equivalent documented field excavation training",
      "Submitted research proposal with verified regional bibliography",
    ],
  },
  {
    id: "job-4",
    title: "Heritage Tour Interpretation Specialist",
    employer: "Thousand Hills Cultural Expeditions",
    employerVerified: true,
    location: "Nyanza & Kigali",
    country: "Rwanda",
    workMode: "On-site",
    opportunityType: "Paid Role",
    compensation: "550,000 RWF / month + tour allowances",
    deadline: "2027-01-22",
    careerTrack: "Cultural Tourism Specialist",
    summary:
      "Lead historically rigorous cultural heritage tours across Nyanza, Huye, and Kigali historical landmarks for international delegations.",
    requirements: [
      "Registered national tour guide license or active accreditation pathway",
      "Fluency in English and French or Kinyarwanda",
      "Strong command of Great Lakes pre-colonial and modern history",
    ],
  },
  {
    id: "job-5",
    title: "Documentary Archival & Fact-Checking Researcher",
    employer: "Pan-African Historical Media Collective",
    employerVerified: true,
    location: "Remote (Africa & Europe)",
    country: "International",
    workMode: "Remote",
    opportunityType: "Paid Role",
    compensation: "$1,850 / month contract",
    deadline: "2027-02-10",
    careerTrack: "Documentary Researcher",
    summary:
      "Locate public-domain and licensed archival photographs, verify chronological claims in documentary scripts, and compile citation dossiers.",
    requirements: [
      "Portfolio demonstrating primary vs. secondary source verification",
      "Experience clearing archival rights with international repositories",
    ],
  },
  {
    id: "job-6",
    title: "Community Oral History Preservation Volunteer",
    employer: "Great Lakes Memory & Heritage Initiative",
    employerVerified: true,
    location: "Musanze & Rubavu",
    country: "Rwanda",
    workMode: "On-site",
    opportunityType: "Volunteer",
    compensation: "Travel & field meal reimbursement",
    deadline: "2027-02-28",
    careerTrack: "Historical Researcher",
    summary:
      "Support senior oral historians in transcribing elder artisan interviews, verifying consent forms, and indexing regional craft vocabularies.",
    requirements: [
      "Completion of Oral History Ethics training module",
      "Strong written Kinyarwanda and English",
    ],
  },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "plan-free",
    name: "Free Learner",
    priceRwf: "0 RWF",
    priceUsdEquiv: "$0 / month",
    billingNote: "Open public access",
    audience: "Curious learners & secondary students",
    features: [
      "Access to Level 1 foundational courses & World Timeline",
      "Public Digital Archive reader & citation preview",
      "Browse verified job & volunteer listings",
    ],
  },
  {
    id: "plan-basic",
    name: "Student Basic",
    priceRwf: "2,000 RWF",
    priceUsdEquiv: "~$1.50 / month",
    billingNote: "Monthly student tier",
    audience: "Undergraduate history & heritage students",
    features: [
      "All Level 1–2 Academy courses & graded examinations",
      "Chicago & APA citation export tools",
      "Interactive source-comparison lab & study notes",
    ],
  },
  {
    id: "plan-premium",
    name: "Student Premium",
    priceRwf: "5,000 RWF",
    priceUsdEquiv: "~$3.80 / month",
    billingNote: "Most popular for active trainees",
    audience: "Fieldwork trainees & job seekers",
    features: [
      "All Levels 1–5 + Practical Training Simulation grading",
      "Unlimited AI History Assistant & Interview Simulator",
      "Verified course completion certificates & CV Builder",
    ],
  },
  {
    id: "plan-pro",
    name: "Professional",
    priceRwf: "10,000 RWF",
    priceUsdEquiv: "~$7.60 / month",
    billingNote: "Practicing specialists",
    audience: "Historians, archivists, curators & tour guides",
    features: [
      "Priority job & fellowship alerts across global institutions",
      "Full archival translation & comparative historiography AI",
      "Verified specialist portfolio badge for employers",
    ],
  },
  {
    id: "plan-institution",
    name: "Institution",
    priceRwf: "Custom pricing",
    priceUsdEquiv: "Annual campus & museum license",
    billingNote: "Universities, museums & ministries",
    audience: "Departments, museums & heritage employers",
    features: [
      "Cohort seats for students, curators, and researchers",
      "Verified Employer Dashboard with applicant shortlisting",
      "Custom regional archive digitization & training workshops",
    ],
  },
];

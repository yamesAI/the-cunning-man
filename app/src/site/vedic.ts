// Vedic Remedies (VEDIC-001, owner direction 2026-12-21): a Jyotish module,
// kept separate from the site's Western traditional pages and labelled as
// its own tradition throughout. Remedial measures (upaya) for the nine
// grahas: mantra, dana (offerings/charity), vrata (fasting), ratna
// (gemstone) and rudraksha, plus the house-lord rule — to strengthen a
// house, strengthen its lord.
// Sources (classical, named on every page): Brihat Parashara Hora Shastra
// (BPHS, remedial chapters — graha mantras, japa counts, dana items),
// Phaladeepika, Jataka Parijata, the Navagraha Stotra (attrib. Vyasa),
// the Aditya Hridayam (Ramayana), the Rudraksha Jabala Upanishad, and the
// Garuda Purana ratna chapters. Japa counts below are the counts the
// BPHS tradition prescribes; they are cited as tradition, never as a
// promised result. No outcome, health or wealth guarantee is made anywhere.

export const VEDIC_PATH = "/vedic";
export const VEDIC_TITLE = "Vedic Astrology Remedies — Strengthen the Planets";
export const VEDIC_SUBTITLE =
  "The Jyotish art of upaya: mantras, offerings, fasting days, gemstones and rudraksha to strengthen a weak planet — and the house-lord rule for strengthening any house of the chart. From the classical texts, with sources named.";
export const VEDIC_DESCRIPTION =
  "Vedic astrology remedies (upayas) for all nine grahas: mantras, japa counts, dana, fasting, gemstones and rudraksha from Brihat Parashara Hora Shastra.";
export const VEDIC_DISCLAIMER =
  "Traditional practice, presented for study. A remedy is an act of devotion and discipline in the tradition; it is not a guarantee of any outcome, and it is not financial, medical or legal advice.";

export interface Graha {
  key: string;            // url slug
  name: string;           // English name
  sanskrit: string;       // graha name
  glyph: string;
  weekday: string;
  deity: string;
  searchMantra: string;   // the high-volume searched mantra phrase
  mantra: string;         // vedic mantra (transliteration)
  beej: string;           // beej mantra
  japa: string;           // traditional japa count (BPHS tradition)
  weakSigns: string[];    // how the tradition reads a weak graha
  offerings: string[];    // dana items
  fasting: string;        // vrata
  gemstone: string;
  gemCaution?: string;
  rudraksha: string;
  metal: string;
  colour: string;
  grain: string;
  practice: string[];     // lived practice bullets
  extra?: string;         // special note (hymn, deity worship)
  faq: { q: string; a: string }[];
}

export const GRAHAS: Graha[] = [
  {
    key: "saturn",
    name: "Saturn",
    sanskrit: "Shani",
    glyph: "♄",
    weekday: "Saturday",
    deity: "Shani Dev; Hanuman is worshipped for relief from Shani",
    searchMantra: "shani mantra",
    mantra: "Om Sham Shanaishcharaya Namah",
    beej: "Om Praam Preem Praum Sah Shanaischaraya Namah",
    japa: "23,000 repetitions in the BPHS tradition",
    weakSigns: [
      "Saturn debilitated in Aries, or combust, or in an enemy's sign in the birth chart (kundli)",
      "Sade Sati, or Saturn's dasha/antardasha, running hard: delays, heaviness, work that will not move",
      "The tradition's lived signs: chronic delay, isolation, knee and joint trouble in the texts' language, and fear of authority",
    ],
    offerings: ["Black sesame (til)", "Mustard oil for a lamp", "Black urad dal", "Iron", "Black or dark blue cloth", "Food and help given to the old, the poor and labourers — Shani's own people"],
    fasting: "Saturday vrata: one meal after sunset, or a full fast, kept for 7, 11 or more Saturdays",
    gemstone: "Blue Sapphire (Neelam)",
    gemCaution: "The tradition's strongest caution: Neelam is tested first — worn against the skin or kept under the pillow for a trial of nights — and never worn on a guess. Many wear iron, or Amethyst, instead. When in doubt, do the mantra and the dana and leave the stone alone.",
    rudraksha: "7 Mukhi (Saturn), per the Rudraksha Jabala Upanishad tradition",
    metal: "Iron (a ring of iron or horseshoe iron is the old Shani remedy)",
    colour: "Black, dark blue",
    grain: "Sesame and black urad",
    practice: [
      "Light a sesame or mustard-oil lamp under a Peepal tree on Saturday evening",
      "Serve those Shani rules: the elderly, servants, workers, the disabled — without display",
      "Keep Saturday simple: no alcohol, no meat in the strict vrata, no buying of leather or iron for pleasure",
    ],
    extra: "Hanuman worship on Saturday — the Hanuman Chalisa or Hanuman mantra — is the classic shelter in Shani's periods, and the heart of the Sade Sati remedies.",
    faq: [
      { q: "What is the Shani mantra?", a: "Om Sham Shanaishcharaya Namah — the Vedic mantra of Saturn. The beej (seed) form is Om Praam Preem Praum Sah Shanaischaraya Namah. The BPHS tradition prescribes 23,000 repetitions across the remedy period." },
      { q: "How do I strengthen Saturn in my chart?", a: "By the remedies on this page: the Shani mantra on Saturdays, sesame and mustard-oil offerings, Saturday fasting, service to the old and to workers, and — only with the trial the tradition demands — Blue Sapphire. Saturn is strengthened by patience and service more than by any object." },
      { q: "What should I donate on Saturday for Shani?", a: "Black sesame, black urad, mustard oil, iron and dark cloth, given quietly to the poor, the old or labourers. Dana (charity of the planet's own items) is one of the four classical remedy families." },
      { q: "Can I chant the Shani mantra at home every day?", a: "Yes — 108 repetitions (one mala) of Om Sham Shanaishcharaya Namah on Saturdays, or daily during Sade Sati or Shani dasha, is standard householder practice at home using a Rudraksha or black hakik mala." },
    ],
  },
  {
    key: "rahu",
    name: "Rahu",
    sanskrit: "Rahu",
    glyph: "☊",
    weekday: "Saturday (Rahu Kalam is daily; Saturday is Rahu's dana day)",
    deity: "Durga is worshipped for Rahu; Rahu is the north node, a shadow graha",
    searchMantra: "rahu mantra",
    mantra: "Om Rahave Namah",
    beej: "Om Bhraam Bhreem Bhraum Sah Rahave Namah",
    japa: "18,000 repetitions in the BPHS tradition",
    weakSigns: [
      "Rahu afflicted in the chart — with Saturn (the Shrapit combination of the texts), with the Moon, or in a dusthana (6th, 8th, 12th) under affliction",
      "Rahu dasha running with confusion: obsession, smoke-and-mirror deals, foreign entanglements that sour",
      "The tradition's lived signs: sudden rises and falls, anxiety without a name, and appetite that feeds on itself",
    ],
    offerings: ["Coconut", "Black sesame", "Blue flowers", "A woollen blanket given to the poor", "Lead (the texts' metal)", "Mustard and radish in the dana lists"],
    fasting: "Saturday vrata is kept for Rahu as for Shani; Durga worship on Saturday evenings",
    gemstone: "Hessonite (Gomed)",
    gemCaution: "Gomed acts fast in the tradition's account; it is worn for a defined Rahu purpose and period, not as permanent jewellery, and not during a good Jupiter period without advice.",
    rudraksha: "8 Mukhi (Rahu)",
    metal: "Lead in the texts; in practice, mixed metal (ashtadhatu) is used",
    colour: "Smoky, grey-blue",
    grain: "Black urad and sesame",
    practice: [
      "Chant the Rahu mantra at night — Rahu is a shadow graha and his remedies are evening work",
      "Feed birds and give a blanket in winter: Rahu's dana is warmth given to strangers",
      "Keep Rahu Kalam (the daily inauspicious segment) for routine only — no beginnings",
    ],
    extra: "Rahu and Ketu are the two nodes; their remedies are usually read together, and the pair share the Kaal Sarp combinations treated on the Navagraha page.",
    faq: [
      { q: "What is the Rahu mantra?", a: "Om Rahave Namah. The beej form is Om Bhraam Bhreem Bhraum Sah Rahave Namah, prescribed at 18,000 repetitions in the BPHS tradition." },
      { q: "What are the remedies for Rahu?", a: "The Rahu mantra (evenings), Durga worship, coconut and black-sesame dana on Saturdays, a blanket given to the poor, and Hessonite (Gomed) worn for a defined period and purpose." },
      { q: "Which day and time is best for Rahu remedies?", a: "Saturday evening after sunset is the classical time for Rahu dana (coconut, black sesame, blankets) and chanting Om Rahave Namah, alongside Durga worship and steady honesty during Rahu Mahadasha." },
    ],
  },
  {
    key: "sun",
    name: "Sun",
    sanskrit: "Surya",
    glyph: "☉",
    weekday: "Sunday",
    deity: "Surya, the Sun himself; the Aditya Hridayam is his hymn",
    searchMantra: "surya mantra",
    mantra: "Om Suryaya Namah",
    beej: "Om Hraam Hreem Hraum Sah Suryaya Namah",
    japa: "7,000 repetitions in the BPHS tradition",
    weakSigns: [
      "Sun debilitated in Libra, combust companions aside, or afflicted by Saturn, Rahu or Ketu in the kundli",
      "The tradition's lived signs: low vitality and confidence, trouble with father or authority, work unrecognised",
      "A weak Sun in the 10th or ruling the Ascendant is read first — see the house-lord rule",
    ],
    offerings: ["Wheat", "Jaggery", "Red flowers", "Copper", "Ghee", "Water offered at sunrise (arghya) — the oldest Surya remedy of all"],
    fasting: "Sunday vrata: one meal before sunset, salt avoided in the strict form, kept for 12 Sundays or more",
    gemstone: "Ruby (Manik)",
    gemCaution: "Ruby is a hot stone in the tradition: it is not worn when Mars or the Sun is already over-strong, and never together with Blue Sapphire or Hessonite (enemy stones).",
    rudraksha: "1 Mukhi and 12 Mukhi (Surya)",
    metal: "Copper, and gold",
    colour: "Red, orange, gold",
    grain: "Wheat",
    practice: [
      "Offer water to the rising Sun — arghya — facing east, letting it fall through the fingers: the remedy costs nothing and is the tradition's first word for the Sun",
      "Chant the Surya mantra at sunrise, 108 times with a tulsi or rudraksha mala",
      "Keep Sunday clean and early; the Sun is strengthened by rising with him",
    ],
    extra: "The Aditya Hridayam, from the Ramayana's Yuddha Kanda — Agastya's hymn to Surya taught to Rama before battle — is the classical long remedy for a weak Sun, recited at sunrise.",
    faq: [
      { q: "What is the Surya mantra?", a: "Om Suryaya Namah. The beej form is Om Hraam Hreem Hraum Sah Suryaya Namah, prescribed at 7,000 repetitions in the BPHS tradition. The Gayatri form addresses Savitar: Om Bhaskaraya Vidmahe Mahadyutikaraya Dhimahi Tanno Adityah Prachodayat." },
      { q: "Can we chant the Surya mantra at night?", a: "The tradition chants Surya's mantras at sunrise, with arghya (water offered to the rising Sun). The mantra is not forbidden at other hours, but sunrise is its time and the remedy's strength is in the hour." },
      { q: "How do I strengthen the Sun in my chart?", a: "Sunrise arghya, the Surya mantra on Sundays, wheat and jaggery dana, Sunday fasting, respect and service to the father and to teachers, and Ruby only where the chart asks for it." },
      { q: "How do you offer Surya Arghya at sunrise?", a: "Within an hour of local sunrise, face east and pour clean water slowly from a copper vessel while reciting Om Suryaya Namah or the Surya Gayatri — the simplest traditional Sun remedy in Jyotish." },
    ],
  },
  {
    key: "jupiter",
    name: "Jupiter",
    sanskrit: "Guru (Brihaspati)",
    glyph: "♃",
    weekday: "Thursday",
    deity: "Brihaspati, guru of the gods; Vishnu is worshipped on Thursdays",
    searchMantra: "guru mantra",
    mantra: "Om Gurave Namah (also Om Brihaspataye Namah)",
    beej: "Om Graam Greem Graum Sah Gurave Namah",
    japa: "19,000 repetitions in the BPHS tradition",
    weakSigns: [
      "Jupiter debilitated in Capricorn, combust, or afflicted in the kundli",
      "The tradition's lived signs: teachers and mentors absent or false, judgement doubted, children and students bringing worry, money without wisdom",
      "A weak Jupiter ruling the 9th or the Ascendant is read first — see the house-lord rule",
    ],
    offerings: ["Chana dal (Bengal gram)", "Turmeric", "Yellow flowers", "Bananas", "Yellow cloth", "Books and teaching given free — Guru's own dana"],
    fasting: "Thursday vrata: one meal, chana and banana in the traditional lists, kept for 16 Thursdays in the common vrata form",
    gemstone: "Yellow Sapphire (Pukhraj)",
    gemCaution: "Pukhraj is the most-worn of the graha stones and the most counterfeited: the tradition asks for a natural, untreated stone, worn first on a Thursday morning in Jupiter's hora.",
    rudraksha: "5 Mukhi (Jupiter — the common prayer rudraksha)",
    metal: "Gold",
    colour: "Yellow, gold",
    grain: "Chana dal",
    practice: [
      "Chant the Guru mantra on Thursday mornings; 108 with a tulsi mala",
      "Serve a teacher, priest or elder on Thursdays — Guru is strengthened by honouring gurus",
      "Keep a banana plant or peepal watered on Thursdays in the home tradition",
    ],
    extra: "Jupiter is the great benefic: his remedies are the gentlest in the book, and teaching something true for free is counted among them.",
    faq: [
      { q: "What is the mantra for Jupiter?", a: "Om Gurave Namah, or Om Brihaspataye Namah. The beej form is Om Graam Greem Graum Sah Gurave Namah, prescribed at 19,000 repetitions in the BPHS tradition." },
      { q: "What are the remedies for a weak Jupiter?", a: "The Guru mantra on Thursdays, chana-turmeric-banana dana, Thursday fasting, honouring teachers, and Yellow Sapphire (Pukhraj) where the chart asks for it." },
      { q: "What are the benefits of Pukhraj (Yellow Sapphire)?", a: "In the tradition Pukhraj strengthens Guru himself: wisdom, judgement, teachers, children and lawful prosperity. It is Jupiter's ratna in the BPHS and Garuda Purana lists — worn on the index finger in gold, first on a Thursday." },
      { q: "Which day should you start Jupiter (Guru) remedies?", a: "Begin on a bright-fortnight (Shukla Paksha) Thursday morning during Jupiter's hora, chanting 108 repetitions of Om Gurave Namah and donating yellow chana dal, turmeric, or bananas." },
    ],
  },
  {
    key: "ketu",
    name: "Ketu",
    sanskrit: "Ketu",
    glyph: "☋",
    weekday: "Tuesday (and Thursday in some lists)",
    deity: "Ganesh is worshipped for Ketu; Ketu is the south node, a shadow graha",
    searchMantra: "ketu mantra",
    mantra: "Om Ketave Namah",
    beej: "Om Sraam Sreem Sraum Sah Ketave Namah",
    japa: "17,000 repetitions in the BPHS tradition",
    weakSigns: [
      "Ketu afflicted — with Mars or Saturn, or burning a house's significations by conjunction",
      "Ketu dasha running strange: detachment that curdles, losses without lesson, the feeling of being haunted by the unfinished",
      "The tradition's lived signs: sudden separations, mysterious ailments in the texts' language, and a mind that will not settle",
    ],
    offerings: ["A flag or banner at a temple (Ketu is the banner-graha)", "Multi-coloured or chequered cloth", "Sesame", "A dog fed and kept well — Ketu's animal", "Blankets to the poor"],
    fasting: "Tuesday vrata in the Ganesh form is Ketu's common fast",
    gemstone: "Cat's Eye (Lehsunia)",
    gemCaution: "Cat's Eye is a fast, hot stone like Neelam: trial first, defined purpose, never worn casually or permanently on a guess.",
    rudraksha: "9 Mukhi (Ketu)",
    metal: "Mixed metal (ashtadhatu); lead in the old lists",
    colour: "Grey, smoky, multi-colour",
    grain: "Sesame and kulthi (horse gram) in the dana lists",
    practice: [
      "Ganesh mantra before Ketu's: Om Gam Ganapataye Namah — the remover of obstacles opens the node's remedies",
      "Feed and shelter a dog: the simplest Ketu dana and the one the tradition repeats most",
      "Chant the Ketu mantra in the evening, as with Rahu",
    ],
    extra: "Ketu is moksha's graha: his remedies aim less at gain than at release — finishing, forgiving, letting go cleanly.",
    faq: [
      { q: "What is the Ketu mantra?", a: "Om Ketave Namah. The beej form is Om Sraam Sreem Sraum Sah Ketave Namah, prescribed at 17,000 repetitions in the BPHS tradition." },
      { q: "What are the benefits of the Ketu mantra?", a: "In the tradition, Ketu's mantra steadies his dasha: it quiets sudden loss and detachment, and turns Ketu toward his own gift — insight and release. Ganesh is worshipped first." },
      { q: "Why is Lord Ganesha worshipped for Ketu remedies?", a: "In Jyotish tradition, Ganesha presides over Ketu: praying to Ganesha clears sudden obstacles and confusion while channelling Ketu's detachment into clarity. Feeding dogs and Ganesha worship are universally safer than wearing Cat's Eye on a guess." },
    ],
  },
  {
    key: "venus",
    name: "Venus",
    sanskrit: "Shukra",
    glyph: "♀",
    weekday: "Friday",
    deity: "Shukracharya, guru of the asuras; Lakshmi is worshipped on Fridays",
    searchMantra: "shukra mantra",
    mantra: "Om Shukraya Namah",
    beej: "Om Draam Dreem Draum Sah Shukraya Namah",
    japa: "16,000 repetitions in the BPHS tradition",
    weakSigns: [
      "Venus debilitated in Virgo, combust (Venus combust is common and read with care), or afflicted in the kundli",
      "The tradition's lived signs: love that disappoints, comfort without sweetness, money spent on pleasure that does not please, art blocked",
      "A weak Venus ruling the 7th or the Ascendant is read first — see the house-lord rule",
    ],
    offerings: ["White rice", "Sugar and mishri", "White flowers", "Silver", "Perfume and fine cloth given to a young woman or an artist", "Curd and white sweets"],
    fasting: "Friday vrata: one meal, white foods in the lists, kept for 16 Fridays in the common form; Lakshmi worship on Friday evenings",
    gemstone: "Diamond (Heera)",
    gemCaution: "Diamond is Venus's ratna and her price: the tradition's working substitutes are White Sapphire and Opal, named as uparatna (secondary stones) in the ratna texts. Venus's stone is worn in silver or platinum on the middle or ring finger, first on a Friday.",
    rudraksha: "6 Mukhi (Venus)",
    metal: "Silver",
    colour: "White, pastel, shining colours",
    grain: "Rice",
    practice: [
      "Chant the Shukra mantra on Friday mornings; the Lakshmi mantra (Om Shreem) is Friday's companion",
      "Keep Friday beautiful: clean clothes, flowers in the house, art and music practised, not only consumed",
      "Give perfume, sweets or cloth to women artists and teachers — Shukra's dana flows to his own people",
    ],
    extra: "Shukra is a guru too — of the asuras. His remedies carry a teaching strand: learn an art properly, under a teacher, and Venus is honoured in the learning.",
    faq: [
      { q: "What is the mantra for Venus?", a: "Om Shukraya Namah. The beej form is Om Draam Dreem Draum Sah Shukraya Namah, prescribed at 16,000 repetitions in the BPHS tradition." },
      { q: "How do I make Venus strong?", a: "The Shukra mantra on Fridays, white-rice and sugar dana, Friday fasting, Lakshmi worship, beauty and art practised with discipline, and Diamond or its uparatnas (White Sapphire, Opal) where the chart asks for it." },
      { q: "Which gemstone is for Venus?", a: "Diamond (Heera) is Venus's ratna in the classical lists; White Sapphire and Opal are its accepted uparatna substitutes. Worn in silver, first on a Friday morning in Venus's hora." },
      { q: "How can I strengthen Venus in Vedic astrology without a diamond?", a: "Chant Om Shukraya Namah (108 times on Friday mornings), donate white rice, sugar, or white cloth on Fridays, keep a Friday fast, and practise art, cleanliness, and respectful relationships." },
    ],
  },
  {
    key: "moon",
    name: "Moon",
    sanskrit: "Chandra",
    glyph: "☽",
    weekday: "Monday",
    deity: "Chandra; Shiva wears the crescent and is worshipped for the Moon",
    searchMantra: "chandra mantra",
    mantra: "Om Som Somaya Namah",
    beej: "Om Shraam Shreem Shraum Sah Chandraya Namah",
    japa: "11,000 repetitions in the BPHS tradition",
    weakSigns: [
      "Moon debilitated in Scorpio, waning and dark (near the Sun), or afflicted by Saturn, Rahu or Ketu in the kundli",
      "The tradition's lived signs: a restless mind, sleep that will not deepen, the mother's significations troubled, home unsettled",
      "A weak Moon ruling the Ascendant (Cancer rising) is read first — see the house-lord rule",
    ],
    offerings: ["Rice", "Milk", "White flowers", "Silver", "White cloth", "Water and food given to mothers and to guests"],
    fasting: "Monday vrata: one meal after moonrise in the lists, kept for 16 Mondays in the common form; Shiva worship on Mondays",
    gemstone: "Pearl (Moti)",
    gemCaution: "Pearl is the gentlest of the ratnas and the one exception to most cautions — but a Moon afflicted by Saturn is treated with the mantra and dana first, and the stone after.",
    rudraksha: "2 Mukhi (Moon)",
    metal: "Silver",
    colour: "White, silver, cream",
    grain: "Rice",
    practice: [
      "Chant the Chandra mantra on Monday evenings, by moonlight where you can",
      "Offer milk or water to Shiva on Mondays — the crescent on his brow is the Moon's own sign",
      "Keep Monday nights quiet: the Moon is strengthened by rest, water and regularity",
    ],
    extra: "The Moon is the mind (manas) in Jyotish: her remedies are the most domestic in the book — food, rest, the mother honoured, the home made calm.",
    faq: [
      { q: "What is the Chandra mantra?", a: "Om Som Somaya Namah. The beej form is Om Shraam Shreem Shraum Sah Chandraya Namah, prescribed at 11,000 repetitions in the BPHS tradition." },
      { q: "What are the remedies for a weak Moon?", a: "The Chandra mantra on Mondays, rice and milk dana, Monday fasting, Shiva worship, service to the mother, and Pearl (Moti) in silver where the chart asks for it." },
      { q: "Why is Lord Shiva worshipped for a weak Moon in Vedic astrology?", a: "Shiva wears the crescent Moon (Chandrashekhara) on his brow; offering water or milk to Shiva on Mondays alongside Om Som Somaya Namah is the classical Jyotish upaya for steadying a waning or afflicted Moon." },
    ],
  },
  {
    key: "mars",
    name: "Mars",
    sanskrit: "Mangala (Kuja)",
    glyph: "♂",
    weekday: "Tuesday",
    deity: "Mangala, son of the Earth; Hanuman is worshipped for Mars",
    searchMantra: "mangal mantra",
    mantra: "Om Mangalaya Namah",
    beej: "Om Kraam Kreem Kraum Sah Bhaumaya Namah",
    japa: "10,000 repetitions in the BPHS tradition",
    weakSigns: [
      "Mars debilitated in Cancer, combust, or afflicted in the kundli",
      "Mangal Dosha (Kuja Dosha): Mars in the 1st, 2nd, 4th, 7th, 8th or 12th from Ascendant, Moon or Venus in the marriage reading — with the texts' many cancellations read before any remedy",
      "The tradition's lived signs: anger that costs, cuts and fevers in the texts' language, brothers at odds, courage that arrives late",
    ],
    offerings: ["Red masoor lentils", "Jaggery", "Red flowers", "Copper", "Wheat and red cloth", "Food given to soldiers, workers and brothers — Mangala's people"],
    fasting: "Tuesday vrata: one meal, wheat and jaggery in the lists, kept for 21 Tuesdays in the common Mangal form; Hanuman worship on Tuesdays",
    gemstone: "Red Coral (Moonga)",
    gemCaution: "Moonga is a hot stone: it is not worn for an already-angry Mars, nor with Pearl (enemy pairing in the ratna lists), and the tradition wears it in copper or gold on the ring finger, first on a Tuesday.",
    rudraksha: "3 Mukhi (Mars)",
    metal: "Copper (and gold)",
    colour: "Red",
    grain: "Red masoor lentils, wheat",
    practice: [
      "Chant the Mangal mantra on Tuesday mornings; Hanuman's mantra is Tuesday's shelter, as on Saturdays",
      "Give blood, in the modern reading of the old lists: blood donation on a Tuesday is widely practised as Mangala dana",
      "Spend the fire well: hard training on Tuesdays turns Mars's remedy into a discipline, not a purchase",
    ],
    extra: "For Mangal Dosha the texts list cancellations (bhanga) first — Mars in his own sign, a strong Jupiter aspect, both partners Manglik, and more. Read the cancellation before the remedy; half of all charts carry some form of the dosha and most forms are cancelled.",
    faq: [
      { q: "What is the mantra for Mars?", a: "Om Mangalaya Namah. The beej form is Om Kraam Kreem Kraum Sah Bhaumaya Namah, prescribed at 10,000 repetitions in the BPHS tradition." },
      { q: "What are the remedies for Mangal Dosha?", a: "First check the cancellations the texts list — they dissolve most cases. Where the dosha stands: the Mangal mantra and Tuesday vrata, Hanuman worship, masoor and jaggery dana, Red Coral where advised, and the traditional Kumbh Vivah / charitable remedies in the fuller lists." },
      { q: "Can Mangal Dosha be removed?", a: "The tradition speaks of cancellation (bhanga), not removal: a dosha cancelled by the chart's own conditions — Mars in Aries or Scorpio, Jupiter's aspect, both partners Manglik, and others — is read as spent. An uncancelled dosha is treated with the remedies, not feared." },
      { q: "What should you donate on Tuesday for Mars (Mangal)?", a: "Red masoor lentils, jaggery (gur), red cloth, wheat, or copper donated on Tuesday mornings, paired with Hanuman worship and disciplined physical training." },
    ],
  },
  {
    key: "mercury",
    name: "Mercury",
    sanskrit: "Budha",
    glyph: "☿",
    weekday: "Wednesday",
    deity: "Budha; Vishnu is worshipped on Wednesdays",
    searchMantra: "budha mantra",
    mantra: "Om Budhaya Namah",
    beej: "Om Braam Breem Braum Sah Budhaya Namah",
    japa: "9,000 repetitions in the BPHS tradition",
    weakSigns: [
      "Mercury debilitated in Pisces, combust (Mercury is often combust and read with care), or afflicted in the kundli",
      "The tradition's lived signs: speech that tangles, accounts that will not balance, study scattered, skin and nerves in the texts' language",
      "A weak Mercury ruling the Ascendant (Gemini or Virgo rising) is read first — see the house-lord rule",
    ],
    offerings: ["Green moong dal", "Green cloth", "Books and learning materials given to students", "Tulsi", "Bronze in the old lists"],
    fasting: "Wednesday vrata: one meal, moong in the lists; Vishnu worship on Wednesdays",
    gemstone: "Emerald (Panna)",
    gemCaution: "Panna is worn in gold on the little finger, first on a Wednesday. The tradition does not pair it with Pearl or Red Coral (enemy stones), and a Mercury afflicted by Ketu is treated with mantra and study first.",
    rudraksha: "4 Mukhi (Mercury)",
    metal: "Bronze; gold for the ring",
    colour: "Green",
    grain: "Green moong",
    practice: [
      "Chant the Budha mantra on Wednesday mornings; Ganesh's mantra is Budha's companion for clearing speech",
      "Study something exact on Wednesdays — accounts, language, music theory: Mercury is strengthened by learning done properly",
      "Give books to a student: Budha's dana is learning handed on",
    ],
    extra: "Mercury is the student and the scribe: of all the grahas his remedy is the most ordinary — read, write, reckon, and keep your word in small things.",
    faq: [
      { q: "What is the Budha mantra?", a: "Om Budhaya Namah. The beej form is Om Braam Breem Braum Sah Budhaya Namah, prescribed at 9,000 repetitions in the BPHS tradition." },
      { q: "What are the remedies for a weak Mercury?", a: "The Budha mantra on Wednesdays, moong and green-cloth dana, books given to students, Wednesday fasting, disciplined study, and Emerald (Panna) where the chart asks for it." },
      { q: "What everyday habits strengthen Mercury (Budha) in Vedic astrology?", a: "Alongside chanting Om Budhaya Namah and donating green moong dal or books to students on Wednesdays, classical Jyotish emphasizes clear speech, honest accounting, caring for green plants, and disciplined daily study." },
    ],
  },
];

export function grahaFromPath(path: string): Graha | null {
  const m = /^\/vedic\/([a-z]+)$/.exec(path);
  if (!m) return null;
  return GRAHAS.find((g) => g.key === m[1]) ?? null;
}

export function grahaPath(key: string): string {
  return `${VEDIC_PATH}/${key}`;
}

export function grahaPageName(g: Graha): string {
  return `${g.name} Remedies — ${g.searchMantra[0].toUpperCase() + g.searchMantra.slice(1)}, Offerings & Gemstone`;
}

export function grahaPageDescription(g: Graha): string {
  const shortDay = g.weekday.split(" (")[0];
  const shortSanskrit = g.sanskrit.split(" (")[0];
  const shortGem = g.gemstone.split(" (")[0];
  return `Vedic remedies for ${g.name} (${shortSanskrit}): ${g.searchMantra}, beej mantra, ${shortDay} dana & fasting, and ${shortGem} — from Brihat Parashara Hora Shastra.`;
}

// ---- The house-lord rule -------------------------------------------------
// To strengthen a house, strengthen its lord: the graha who rules the sign
// on the house's cusp. Signs in order with their classical (Parashari)
// lords. Rahu/Ketu rule no sign in the Parashari scheme (Aquarius/Scorpio
// co-lordship is a later note, flagged on the houses page).

export const SIGNS: { name: string; lord: string }[] = [
  { name: "Aries", lord: "mars" },
  { name: "Taurus", lord: "venus" },
  { name: "Gemini", lord: "mercury" },
  { name: "Cancer", lord: "moon" },
  { name: "Leo", lord: "sun" },
  { name: "Virgo", lord: "mercury" },
  { name: "Libra", lord: "venus" },
  { name: "Scorpio", lord: "mars" },
  { name: "Sagittarius", lord: "jupiter" },
  { name: "Capricorn", lord: "saturn" },
  { name: "Aquarius", lord: "saturn" },
  { name: "Pisces", lord: "jupiter" },
];

export const HOUSES: { n: number; matters: string; example: string }[] = [
  { n: 1, matters: "Self, body, health, character — the Ascendant (Lagna)", example: "A weak Ascendant is treated through the Lagna lord, wherever he stands." },
  { n: 2, matters: "Money, savings, speech, family, food", example: "To strengthen the 2nd house you strengthen the 2nd lord: find the sign on the 2nd cusp, take its ruler, and do that graha's remedies." },
  { n: 3, matters: "Courage, siblings, skill, short journeys, writing", example: "A writer with a weak 3rd strengthens the 3rd lord — often Mercury, and the remedy is study and the Budha mantra." },
  { n: 4, matters: "Home, mother, land, vehicles, inner peace", example: "Trouble at home is read at the 4th lord and the Moon together." },
  { n: 5, matters: "Children, learning, mantra, speculation, past merit (purva punya)", example: "The 5th is the mantra house: its lord's mantra is doubly at home here." },
  { n: 6, matters: "Enemies, debt, disease, daily work", example: "The 6th lord strengthened carelessly can strengthen the trouble — the 6th is a dusthana; read the cautions on the houses page." },
  { n: 7, matters: "Marriage, partners, trade with the public", example: "Marriage questions go to the 7th lord and Venus together — lord first, karaka second." },
  { n: 8, matters: "Longevity, inheritance, the hidden, sudden change", example: "The 8th is a dusthana: its lord is supported by mantra and dana, rarely by a gemstone." },
  { n: 9, matters: "Father, guru, dharma, fortune, long journeys", example: "Fortune (bhagya) is the 9th lord's condition: honour the guru, strengthen the lord." },
  { n: 10, matters: "Career, rank, karma in the world, the midheaven (Karma bhava)", example: "A career that will not rise is read at the 10th lord first, the Sun second." },
  { n: 11, matters: "Gains, income, elder siblings, networks, fulfilled desires", example: "Gains are the 11th lord's gift: strengthen him and the 2nd lord together for money." },
  { n: 12, matters: "Loss, expenditure, foreign lands, moksha, the feet", example: "The 12th is a dusthana: its lord is honoured by dana and release, not by stones." },
];

/** Lord (graha key) of house `house` (1-12) for an Ascendant sign index (0=Aries). */
export function houseLord(ascSignIdx: number, house: number): string {
  const signIdx = (ascSignIdx + house - 1) % 12;
  return SIGNS[signIdx].lord;
}

/** Sign name on the cusp of house `house` for an Ascendant sign index. */
export function houseSign(ascSignIdx: number, house: number): string {
  return SIGNS[(ascSignIdx + house - 1) % 12].name;
}

export const VEDIC_SOURCES: { title: string; note: string }[] = [
  { title: "Brihat Parashara Hora Shastra (BPHS)", note: "The foundation text of Parashari Jyotish: graha mantras, traditional japa counts, dana items and remedial chapters used throughout this module." },
  { title: "Phaladeepika (Mantreswara)", note: "Planet strength and condition, and the reading of weak and afflicted grahas." },
  { title: "Jataka Parijata (Vaidyanatha)", note: "Remedial measures and the judgement of houses and their lords." },
  { title: "Navagraha Stotra (attributed to Vyasa)", note: "The nine-graha hymn printed on the Navagraha page." },
  { title: "Aditya Hridayam (Ramayana, Yuddha Kanda)", note: "Agastya's hymn to Surya — the Sun's classical long remedy." },
  { title: "Rudraksha Jabala Upanishad", note: "The rudraksha faces and their grahas." },
  { title: "Garuda Purana, ratna chapters", note: "Gemstone (ratna) lore: stones, substitutes (uparatna) and cautions." },
];

export const HUB_FAQ: { q: string; a: string }[] = [
  { q: "What are Vedic astrology remedies?", a: "Upayas — remedial measures from the classical Jyotish texts. They fall in four families: mantra (sacred sound, counted in japa), dana (charity of the planet's own items), vrata (fasting on the planet's weekday), and ratna (the planet's gemstone), with rudraksha alongside. A remedy does not change the chart; in the tradition it strengthens the graha — and the native's relationship with what the graha signifies." },
  { q: "How do I strengthen a weak planet in Vedic astrology?", a: "Find the planet's weekday and work on it: chant its mantra (the beej and Vedic forms are on its page), give its dana items to the people that planet signifies, keep its fast, and wear its gemstone only where the chart asks for it and the stone's cautions allow. The planet pages here give all four families per graha, with sources." },
  { q: "How do I strengthen a house in my chart?", a: "By strengthening its lord. The lord of a house is the graha who rules the sign on that house's cusp: to strengthen the 2nd house (money and speech), for example, find the 2nd lord and do his remedies. The houses page gives the full rule, a worked 2nd-house example, and the complete table of house lords for all twelve Ascendants." },
  { q: "Can we chant the Navagraha mantra every day?", a: "Yes — the Navagraha Stotra and the nine short mantras (Om Suryaya Namah through Om Ketave Namah) are daily prayers in the tradition, commonly 108 repetitions of the set, or 9 or 11 of each mantra in order, Sun first and Ketu last. The Navagraha page prints the full set." },
  { q: "Which remedy should I do first — mantra, charity, fasting or gemstone?", a: "Mantra first: it costs nothing, carries no caution, and is the remedy the texts name first. Dana and vrata follow. The gemstone is last — it is the strongest and the only remedy with real cautions (Neelam and Lehsunia above all), and it is worn for the graha who lords the Ascendant or a good house, not for a dusthana lord." },
  { q: "Can you do Vedic remedies without buying an expensive gemstone?", a: "Yes. Classical texts such as Brihat Parashara Hora Shastra place mantra (japa), dana (charity), and vrata (fasting) ahead of gemstones. Mantra and charitable offerings carry zero financial barrier and none of the chart-specific cautions attached to wearing stones like Neelam or Lehsunia." },
];

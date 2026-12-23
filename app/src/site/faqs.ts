// Single-source per-page AEO FAQ bank (Tiers 1–3) backed by live Google
// Autocomplete and Reddit practitioner question research (Dec 23, 2026).
// Rendered visibly via <PageFaq /> in SiteLayout, mirrored identically in
// staticContent.ts prerendered HTML, and attached as FAQPage JSON-LD in
// structuredData.ts where schema rules allow.
//
// Compliance guardrails preserved throughout:
// - Study & entertainment framing only (no financial, medical, or legal advice)
// - Western traditional astrology kept strictly separate from Vedic (Jyotish)
// - /launches FAQs avoid business/contract/financial/trading wording in JSON-LD
// - /synastry FAQs avoid relationship-advice/compatibility claims in JSON-LD
// - /runes FAQs avoid money/wealth claims in JSON-LD
// - /spells/money FAQs avoid prosperity/wealth/riches guarantees in JSON-LD
// - /about and /contact are intentionally omitted (strict visible-text allowlists)

export interface FaqItem {
  q: string;
  a: string;
}

export const PAGE_FAQS: Record<string, FaqItem[]> = {
  // ---- Tier 1: Core Interactive Tools -------------------------------------

  "/clock": [
    {
      q: "Are planetary hours always 60 minutes long?",
      a: "No. Planetary hours divide actual local daylight (sunrise to sunset) into twelve equal parts and nighttime (sunset to sunrise) into twelve equal parts. Daytime planetary hours run longer than 60 minutes in summer and shorter in winter, matching 60 minutes only near the equinoxes or the equator.",
    },
    {
      q: "Are planetary hours more important than planetary days?",
      a: "In classical planetary doctrine, the planetary day sets the background tone from sunrise to sunrise while the planetary hour governs the specific window to act. Aligning both—such as the first hour after sunrise on Friday for Venus—is traditionally read as the clearest testimony.",
    },
    {
      q: "How do planetary hours follow the Chaldean order?",
      a: "The seven classical planets cycle continuously from slowest to swiftest: Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon. The first hour after local sunrise always belongs to the ruler of that weekday (Sun on Sunday, Moon on Monday, Mars on Tuesday, Mercury on Wednesday, Jupiter on Thursday, Venus on Friday, Saturn on Saturday).",
    },
    {
      q: "Which house system does the Shield Clock compute?",
      a: "The Shield Clock computes Regiomontanus quadrant houses—the house system William Lilly used in Christian Astrology (1647)—alongside tropical geocentric longitudes, the seven classical planets, and Egyptian terms.",
    },
  ],

  "/natal": [
    {
      q: "What is the difference between a natal chart and a transit chart?",
      a: "A natal chart is a fixed snapshot of the sky at the exact moment and place of birth. A transit chart compares where the planets are moving in the sky right now against those fixed natal degrees to show which natal placements are currently activated.",
    },
    {
      q: "What do applying and separating mean in live transits?",
      a: "An applying transit is still tightening toward exact perfection (0° orb), indicating an influence building toward its peak. A separating transit has already passed exactness and is loosening out of orb, indicating an influence that is subsiding.",
    },
    {
      q: "Which planets and orbs does this traditional transit calculator use?",
      a: "It tracks the seven classical planets (Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn) across the five Ptolemaic aspects using traditional orbs: conjunction 8°, sextile 5°, square 6°, trine 7°, and opposition 8°.",
    },
    {
      q: "Where do the quoted natal transit testimonies come from?",
      a: "Every quoted testimony comes verbatim from verified public-domain classical sources—William Lilly (Christian Astrology, 1647), Claudius Ptolemy (Tetrabiblos), Guido Bonatti (146 Considerations), and William Ramesey (Astrologia Restaurata, 1653)—with source citations attached.",
    },
    {
      q: "Where is my saved natal chart stored?",
      a: "Your birth date, time, and coordinates stay exclusively in your browser's local storage (cunning-man:natal). Nothing is uploaded to a server, and you can clear your chart at any time.",
    },
  ],

  "/synastry": [
    {
      q: "Can you compare two natal charts without a birth time?",
      a: "Partially. Without a birth time you can still compare planetary sign placements and aspects between Sun, Mercury, Venus, Mars, Jupiter, and Saturn. Because the Ascendant changes every two hours and the Moon moves about 13° per day, Ascendant contacts and tight lunar orbs require accurate birth times.",
    },
    {
      q: "What is the difference between a synastry chart and a composite chart?",
      a: "A synastry chart compares two separate birth charts side by side to see how one nativity's planets aspect the other's by sympathy and reception. A composite chart is a modern midpoint technique merging two charts into one hypothetical figure. Traditional astrology relies on synastry so both nativities remain intact.",
    },
    {
      q: "Which synastry testimonies should you read first?",
      a: "Start with the lights (Sun–Moon and Moon–Moon contacts), then check whether the two Ascendants behold one another by aspect and whether their rulers have reception, followed by Venus–Mars and Mercury contacts, and finally Saturn and Jupiter for durability and generosity.",
    },
    {
      q: "Does a hard Saturn or Mars aspect mean a difficult synastry reading?",
      a: "No. In traditional doctrine, Saturn contacts frequently appear in enduring bonds because Saturn binds and stabilizes, while Mars squares point to pace differences rather than a final verdict. Always weigh the whole court of testimonies together.",
    },
    {
      q: "Can synastry be used for friendships and family, not only romance?",
      a: "Yes. The classical doctrine of sympathy applies to any two nativities: Moon and Mercury contacts highlight everyday ease and conversation in friendships, while Sun, Ascendant, and Jupiter contacts highlight shared direction and mutual support.",
    },
  ],

  "/launches": [
    {
      q: "What is electional astrology?",
      a: "Electional astrology is the classical branch of astrology used for study and entertainment to choose an auspicious moment to begin an undertaking, treating the starting moment as the natal figure of the event itself.",
    },
    {
      q: "What is the difference between electional astrology and horary astrology?",
      a: "Horary astrology casts a figure for the moment a specific question is asked in order to judge an outcome, whereas electional astrology scans future hours in advance to select a favourable chart before beginning.",
    },
    {
      q: "What makes a strong electional chart under traditional rules?",
      a: "Four classical conditions: a waxing, dignified Moon applying to a benefic (Jupiter or Venus) and never void of course or combust; a dignified, direct Ascendant ruler; benefics well placed near the angles; and Saturn or Mars kept away from the Ascendant unless the undertaking belongs to them.",
    },
    {
      q: "Why does the scanner mark certain hours as periods to avoid?",
      a: "Classical authorities such as Bonatti and Lilly warn against beginning new matters when the Moon is void of course, combust the Sun, in the via combusta (15° Libra to 15° Scorpio), or applying by hard aspect to Saturn or Mars without reception.",
    },
    {
      q: "Does picking a high-scoring electional hour guarantee an outcome?",
      a: "No. As Renaissance texts insist, electional timing is offered strictly for study and entertainment—like planting in season rather than frost, the moment never replaces preparation, skill, or sound judgement.",
    },
  ],

  "/sigil": [
    {
      q: "How does the Austin Osman Spare sigil method work?",
      a: "Write one clear, present-tense statement of intent, strike out all vowels (A, E, I, O, U), keep each remaining consonant only once, and bind those unique letters into a single abstract glyph that no longer reads as ordinary text.",
    },
    {
      q: "Why should a sigil statement use present tense without the word want?",
      a: "Chaos magic practice avoids future tense or phrasing like 'I want' because framing an intention as wanting reinforces the state of lacking it. Short, positive, present-tense statements keep the intention single-pointed.",
    },
    {
      q: "How do you charge a chaos magic sigil?",
      a: "Charging takes place in a state of gnosis—single-pointed focus when analytical chatter drops away, reached through stillness, breathwork, rhythmic movement, or intense concentration—while gazing at the finished glyph.",
    },
    {
      q: "Do you have to burn a sigil after charging it?",
      a: "No. Burning is common, but burying, dissolving in water, or simply hiding the drawing away serve the same purpose: letting go of conscious preoccupation ('lust of result') once the sigil has been charged.",
    },
    {
      q: "Can you pair a chaos sigil with a planetary hour?",
      a: "Yes. Pragmatic practitioners often draw or charge a sigil during a matching planetary hour—Venus for love or art, Jupiter for favour, Mercury for study and messages—using the live Shield Clock.",
    },
  ],

  "/runes": [
    {
      q: "How many runes are in the Elder Futhark?",
      a: "There are exactly twenty-four runes in the Elder Futhark, traditionally grouped into three families (ættir) of eight staves each, beginning with Fehu (ᚠ) and ending with Othala (ᛟ).",
    },
    {
      q: "What is the difference between Elder Futhark and Younger Futhark?",
      a: "The Elder Futhark (c. 2nd–8th centuries CE) was a 24-character phonetic script used for Proto-Norse and early Germanic languages. The Younger Futhark (16 runes) developed during the Viking Age to write Old Norse. Modern rune casting primarily uses the 24-stave Elder Futhark.",
    },
    {
      q: "How do you read the three-Norn rune spread?",
      a: "Read the three drawn staves from left to right: the first (Urd) reflects what has been and still governs the matter; the second (Verdandi) reflects the present force in play; the third (Skuld) shows where the road leads if nothing changes.",
    },
    {
      q: "Does this rune cast include reversed (merkstave) runes?",
      a: "No. Staves are drawn upright without replacement from all twenty-four runes, reading caution and tension from each stave's own traditional nature (such as Hagalaz, Nauthiz, or Isa) and its place in the spread.",
    },
    {
      q: "What are the historical sources behind Elder Futhark rune meanings?",
      a: "The earliest classical account of Germanic lot-casting with marked slips is Tacitus's Germania (98 CE), while each stave's symbolic name is preserved in the medieval Old Norwegian, Old Icelandic, and Anglo-Saxon Rune Poems.",
    },
  ],

  // ---- Tier 2: Spells, Vedic Subpages & Sky-Event Press Releases ----------

  "/spells/love": [
    {
      q: "When is the Venus hour today?",
      a: "Venus rules Friday and its first hour after local sunrise, plus recurring planetary hours every day of the week in the Chaldean sequence. This page computes the next fit Venus hours live for your exact location.",
    },
    {
      q: "Do I have to wait for Friday, or can I use a Venus hour on another day?",
      a: "Friday (Venus's day) during a Venus hour is the classical peak alignment, but traditional planetary-hour practice allows using any fit Venus hour on another weekday—especially when the Moon is waxing and not void of course.",
    },
    {
      q: "Why does traditional love timing avoid a void of course Moon?",
      a: "In Renaissance electional doctrine, matters begun under a void of course Moon tend to fizzle or come to nothing. Choosing a waxing Moon applying to a benefic keeps the classical timing sound.",
    },
    {
      q: "Which runes and candle colours traditionally correspond to Venus?",
      a: "Rose, green, or copper-toned candles are traditional for Venus, paired with Elder Futhark staves of union and warmth such as Gebo (mutual gift), Kenaz (warmth), or Wunjo (shared joy).",
    },
  ],

  "/spells/money": [
    {
      q: "When is the Jupiter hour today?",
      a: "Jupiter rules Thursday and its first hour after local sunrise, plus recurring Jupiter hours on every other weekday in the Chaldean sequence. This page computes your next fit Jupiter hours automatically for your location.",
    },
    {
      q: "How long does a Jupiter planetary hour last?",
      a: "The length varies with your latitude and the season: each daytime planetary hour equals one-twelfth of local sunrise-to-sunset daylight, and each nighttime hour equals one-twelfth of sunset-to-sunrise darkness.",
    },
    {
      q: "What candle colour, rune, and moon phase match a traditional Jupiter working?",
      a: "Traditional planetary lore pairs Jupiter with Thursday, a waxing Moon (never void of course), deep blue, purple, or green candles, and Elder Futhark staves such as Fehu, Jera, or Othala.",
    },
    {
      q: "Does a Jupiter hour working guarantee any outcome?",
      a: "No. Traditional workings on this site are presented strictly for historical study and entertainment—never financial advice—and classical practitioners always treated timing as a companion to ordinary disciplined effort.",
    },
  ],

  "/vedic/houses": [
    {
      q: "How do you strengthen a specific house (2nd, 7th, or 10th) in Vedic astrology?",
      a: "You strengthen a house through its lord: locate the zodiac sign occupying that house in your whole-sign chart, identify its classical Parashari ruler from the 12-Ascendant table above, and perform that graha's mantra, dana, and weekday practices.",
    },
    {
      q: "Why do two charts with the same weak 2nd house need different remedies?",
      a: "Because the sign on each house depends on the Ascendant (Lagna). For an Aries Ascendant the 2nd house is Taurus (lord Venus), whereas for a Leo Ascendant the 2nd house is Virgo (lord Mercury), so each requires a different planet's upaya.",
    },
    {
      q: "Should you wear a gemstone for the 6th, 8th, or 12th house lord?",
      a: "Traditionally no. The 6th, 8th, and 12th are dusthana houses; strengthening their lords with a gemstone can amplify difficulties. Classical Jyotish uses pacifying mantras and dana for dusthana lords instead.",
    },
    {
      q: "Do you remedy the house lord or the natural significator (karaka) first?",
      a: "Classical Jyotish weighs the house lord first and the natural karaka second—for example, the 7th lord first and Venus second for marriage, or the 10th lord first and Sun or Saturn second for career.",
    },
  ],

  "/vedic/navagraha": [
    {
      q: "Can you chant the Navagraha mantra every day?",
      a: "Yes. Reciting all nine short Vedic graha mantras—or Vyasa's Navagraha Stotra—daily in the morning facing east is a standard devotional practice in the classical tradition.",
    },
    {
      q: "How many times should you chant the Navagraha mantra?",
      a: "Common traditional counts are 1, 9, or 11 repetitions of each planet's mantra in sequence (Sun through Ketu), or one full mala (108 repetitions) of the nine-planet cycle.",
    },
    {
      q: "What is the traditional order of the nine Navagraha mantras?",
      a: "Classical recitations begin with Surya (Sun) and proceed in order through Chandra (Moon), Mangala (Mars), Budha (Mercury), Guru (Jupiter), Shukra (Venus), Shani (Saturn), Rahu, and Ketu.",
    },
    {
      q: "What is the difference between the Navagraha Stotra and individual beej mantras?",
      a: "The Navagraha Stotra (attributed to Vyasa) is a nine-verse devotional hymn praising all nine planets together for general harmony, whereas individual beej mantras target one specific graha with higher BPHS japa counts.",
    },
  ],

  "/vedic/sade-sati": [
    {
      q: "Is Sade Sati always bad?",
      a: "No. Classical texts judge Sade Sati by Saturn's functional role for your Ascendant (for Taurus and Libra Lagnas, Saturn is yogakaraka), your natal Moon's strength, and Ashtakavarga points. For many charts it brings discipline and lasting achievement rather than hardship.",
    },
    {
      q: "How long does Sade Sati last, and what are its three phases?",
      a: "Sade Sati lasts roughly seven and a half years—about two and a half years in each of three consecutive signs: the 12th sign from the natal Moon (rising phase), the Moon's own sign (peak phase), and the 2nd sign from the Moon (setting phase).",
    },
    {
      q: "Mustard oil or sesame oil for a Saturday Shani lamp?",
      a: "Both mustard oil (sarson) and black sesame oil (til) are traditional for a Saturday evening lamp offered to Shani Dev or lit under a Peepal tree. Steady Saturday discipline matters far more than choosing one over the other.",
    },
    {
      q: "Can you chant a Shani mantra without a guru?",
      a: "Yes—the simple nama-mantra (Om Sham Shanaishcharaya Namah), the Dasharatha Shani Stotram, and the Hanuman Chalisa are open devotional prayers recited without formal initiation (diksha). Stricter lineages reserve high-count beej sadhana for guided practice.",
    },
  ],

  "/press/mars-retrograde-2027": [
    {
      q: "When does Mars turn retrograde in 2027?",
      a: "Mars stations retrograde in Virgo on January 10, 2027—the only Mars retrograde period of 2027.",
    },
    {
      q: "How is Mars retrograde judged in traditional astrology?",
      a: "In William Lilly's accidental-dignity table (Christian Astrology, 1647), a retrograde planet loses 5 points of accidental strength, turning Mars's direct force inward toward revision, repairs, and delayed contests.",
    },
  ],

  "/press/christmas-eve-full-moon": [
    {
      q: "Why is a Full Moon in Cancer significant in traditional astrology?",
      a: "Cancer is the Moon's own domicile (+5 essential dignity in Lilly's table), making a Full Moon in Cancer unusually dignified and clear in classical lunar doctrine.",
    },
    {
      q: "How can I check the Moon's exact aspects for my location?",
      a: "Open the live Shield Clock (/clock) or Session Sky (/sky) to see the Moon's exact ecliptic degree, applying Ptolemaic aspects, and void-of-course times in your own timezone.",
    },
  ],

  "/press/solstice-full-moon-cancer": [
    {
      q: "When do the December 2026 Winter Solstice and Full Moon in Cancer occur?",
      a: "The Sun enters Capricorn at the Winter Solstice on December 21, 2026, followed immediately by the Full Moon in Cancer—the Moon's own domicile—on December 23–24, 2026.",
    },
    {
      q: "What does Capricorn ingress mean in Renaissance astrology?",
      a: "The Sun's entry into 0° Capricorn marks a cardinal turning point of the solar year, historically studied in mundane astrology alongside the lunation that follows it.",
    },
  ],

  "/press/sun-square-saturn-december": [
    {
      q: "What does Sun square Saturn signify in traditional astrology?",
      a: "In classical aspect doctrine, the square (90°) is an aspect of friction and examination; Sun square Saturn tests structure, obligations, and endurance before the calendar year turns.",
    },
  ],

  "/press/double-station-december": [
    {
      q: "What does a planetary station mean in traditional astrology?",
      a: "A station occurs when a planet slows to apparent stillness before turning direct or retrograde—traditionally intensifying that planet's testimony on the degree it occupies for several days.",
    },
  ],

  // ---- Tier 3: Reference Hubs, Child Study Pages & Site Info --------------

  "/sky": [
    {
      q: "What is Session Sky used for?",
      a: "Session Sky computes the traditional sky across any custom window up to 48 hours for any city and display timezone: essential dignities of all seven planets at window start, every sign ingress, every planetary hour, and every lunar phase, mansion, and Ptolemaic aspect.",
    },
    {
      q: "Can I view planetary hours in a different timezone from the chosen city?",
      a: "Yes. Planetary hours are always computed from actual local sunrise and sunset at the chosen coordinates, and Session Sky lets you display every timestamp in any IANA timezone you choose.",
    },
    {
      q: "How is Session Sky different from the live Shield Clock?",
      a: "The Shield Clock displays one live moment updated every second. Session Sky scans across a multi-hour window so you can read every planetary hour boundary, sign change, and lunar aspect change in sequence.",
    },
  ],

  "/dignities": [
    {
      q: "What are the five essential dignities in traditional astrology?",
      a: "In descending order from William Lilly's Christian Astrology (1647): domicile or own house (+5 points), exaltation (+4), triplicity (+3), term or bound (+2), and face or decan (+1).",
    },
    {
      q: "What is the difference between essential dignity and accidental dignity?",
      a: "Essential dignity measures a planet's inherent quality by zodiac sign and degree. Accidental dignity measures its practical ability to act in a specific chart through house placement, motion, speed, and aspects.",
    },
    {
      q: "What does it mean when a planet is peregrine?",
      a: "A planet holding zero essential dignity in its degree—no domicile, exaltation, triplicity, term, or face—is peregrine (−5 in Lilly's table), likened to a wanderer with no standing unless received by another planet.",
    },
    {
      q: "Why does this site use Egyptian terms?",
      a: "Egyptian terms (bounds) are the most widely attested classical term table across Hellenistic and medieval manuscripts, pairing cleanly with William Lilly's 1647 Book 1 planetary significations.",
    },
  ],

  "/dignities/saturn": [
    {
      q: "Where is Saturn dignified and debilitated in traditional astrology?",
      a: "Saturn rules Capricorn and Aquarius (domicile), is exalted in Libra (21°), and stands in detriment in Cancer and Leo and in fall in Aries.",
    },
    {
      q: "What does Saturn signify in William Lilly's Christian Astrology (1647)?",
      a: "Ruling Saturday and lead, Saturn signifies old age, husbandry, building, stone, boundaries, patience, melancholy, and enduring matters (Book 1, Chap. VIII, pp. 57–61).",
    },
  ],

  "/dignities/jupiter": [
    {
      q: "Where is Jupiter dignified and debilitated in traditional astrology?",
      a: "Jupiter rules Sagittarius and Pisces (domicile), is exalted in Cancer (15°), and stands in detriment in Gemini and Virgo and in fall in Capricorn.",
    },
    {
      q: "What does Jupiter signify in William Lilly's Christian Astrology (1647)?",
      a: "As the Greater Benefic ruling Thursday and tin, Jupiter signifies judges, scholars, clergy, law, generosity, temperance, and lawful increase (Book 1, Chap. IX).",
    },
  ],

  "/dignities/mars": [
    {
      q: "Where is Mars dignified and debilitated in traditional astrology?",
      a: "Mars rules Aries and Scorpio (domicile), is exalted in Capricorn (28°), and stands in detriment in Taurus and Libra and in fall in Cancer.",
    },
    {
      q: "What does Mars signify in William Lilly's Christian Astrology (1647)?",
      a: "Ruling Tuesday and iron, Mars signifies soldiers, surgeons, smiths, courage, heat, cutting, and decisive contest (Book 1, Chap. X).",
    },
  ],

  "/dignities/sun": [
    {
      q: "Where is the Sun dignified and debilitated in traditional astrology?",
      a: "The Sun rules Leo (domicile), is exalted in Aries (19°), and stands in detriment in Aquarius and in fall in Libra.",
    },
    {
      q: "What does the Sun signify in William Lilly's Christian Astrology (1647)?",
      a: "Ruling Sunday and gold, the Sun leads the diurnal sect and signifies kings, magistrates, honour, vitality, clarity, and public standing (Book 1, Chap. XI).",
    },
  ],

  "/dignities/venus": [
    {
      q: "Where is Venus dignified and debilitated in traditional astrology?",
      a: "Venus rules Taurus and Libra (domicile), is exalted in Pisces (27°), and stands in detriment in Aries and Scorpio and in fall in Virgo.",
    },
    {
      q: "What does Venus signify in William Lilly's Christian Astrology (1647)?",
      a: "As the Lesser Benefic ruling Friday and copper, Venus signifies love, music, painting, ornament, sociability, and harmony (Book 1, Chap. XII).",
    },
  ],

  "/dignities/mercury": [
    {
      q: "Where is Mercury dignified and debilitated in traditional astrology?",
      a: "Mercury uniquely holds both domicile and exaltation in Virgo (15°), also rules Gemini, and stands in detriment in Sagittarius and Pisces and in fall in Pisces.",
    },
    {
      q: "What does Mercury signify in William Lilly's Christian Astrology (1647)?",
      a: "Ruling Wednesday, Mercury signifies writing, merchants, mathematics, eloquence, messengers, and craft, adapting his nature to whichever planet he aspects (Book 1, Chap. XIII).",
    },
  ],

  "/dignities/moon": [
    {
      q: "Where is the Moon dignified and debilitated in traditional astrology?",
      a: "The Moon rules Cancer (domicile), is exalted in Taurus (3°), and stands in detriment in Capricorn and in fall in Scorpio.",
    },
    {
      q: "What does the Moon signify in William Lilly's Christian Astrology (1647)?",
      a: "Ruling Monday and silver, the Moon is the swiftest body and translator of light, signifying travel, water, mothers, the common people, and daily changes (Book 1, Chap. XIV).",
    },
  ],

  "/library": [
    {
      q: "Does The Cunning Man host full PDFs or copyrighted books?",
      a: "No. The Library is a metadata study catalog listing the four public-domain classical works cited by our natal testimony engine, linking directly to external archives such as Internet Archive and Sacred Texts.",
    },
    {
      q: "Which classical astrology book should a beginner read first?",
      a: "Most students of traditional astrology begin with William Lilly's Christian Astrology (1647, Books 1–2) for clear tables and worked examples, alongside Ptolemy's Tetrabiblos for foundational planetary and sign doctrine.",
    },
    {
      q: "What do the library facets (esoteric, exoteric, market-study) mean?",
      a: "Esoteric covers historical doctrine sources; exoteric covers plain-language public explanations; market-study covers scholarly historical timing notes (never signals or financial advice).",
    },
  ],

  "/library/christian-astrology": [
    {
      q: "Is William Lilly's Christian Astrology (1647) a religious book?",
      a: "No. Lilly chose the title in 1647 to defend astrology as a lawful natural art in Puritan England. It is the foundational English textbook on horary judgement, essential dignities, and natal charts.",
    },
    {
      q: "What do Books 1, 2, and 3 of Christian Astrology cover?",
      a: "Book 1 introduces chart erection, planetary significations, and the table of essential dignities; Book 2 teaches horary judgement through worked examples; Book 3 covers natal charts and primary directions.",
    },
  ],

  "/library/tetrabiblos": [
    {
      q: "When did Claudius Ptolemy write the Tetrabiblos?",
      a: "Ptolemy composed the Tetrabiblos (Quadripartite) in the 2nd century CE in Alexandria as a four-book companion to his astronomical treatise, the Almagest.",
    },
    {
      q: "Why is Tetrabiblos still central to traditional astrology?",
      a: "It systematized the tropical zodiac, planetary temperaments (hot, cold, wet, dry), chart sect, and the five Ptolemaic aspects (0°, 60°, 90°, 120°, 180°) used across Western traditional astrology.",
    },
  ],

  "/library/astrologia-restaurata": [
    {
      q: "What is William Ramesey's Astrologia Restaurata (1653)?",
      a: "A four-part seventeenth-century English treatise covering an introduction to astrology, electional timing (Book 2), mundane and weather astrology (Book 3), and a philosophical defence of the art.",
    },
    {
      q: "Why does the linked public-domain scan show 1654?",
      a: "The first edition was published in 1653, and the linked Wellcome Collection public-domain scan reproduces a 1654 reissue of the same text.",
    },
  ],

  "/library/liber-astronomiae": [
    {
      q: "Who was Guido Bonatti?",
      a: "Guido Bonatti was a thirteenth-century Italian astronomer and astrologer whose Liber Astronomiae synthesized Arabic and Latin medieval astrology into one of the most influential manuals of the Renaissance.",
    },
    {
      q: "What are Bonatti's 146 Considerations?",
      a: "A famous checklist of practical judgement rules translated into English by Henry Coley in 1676 as Anima Astrologiae, widely cited for horary and electional astrology.",
    },
  ],

  "/charts": [
    {
      q: "Where does the birth data on the Charts pages come from?",
      a: "Every public-figure study uses verified Astro-Databank records with Rodden ratings of AA (quoted birth certificate/record) or A (memory/news report), with source links and verification dates listed on each page.",
    },
    {
      q: "What does the Lilly score column mean on these charts?",
      a: "It totals William Lilly's classical essential-dignity points (+5 domicile, +4 exaltation, +3 triplicity, +2 term, +1 face; −5 detriment or peregrine, −4 fall). It describes planetary standing by historical rules, never a judgement of the person.",
    },
    {
      q: "Are the planetary positions computed live or hand-entered?",
      a: "Nothing is hand-entered: the same browser ephemeris that powers the Natal page computes every planet's tropical longitude, sect, essential dignities, and Ptolemaic aspects directly from the cited birth record.",
    },
  ],

  "/charts/charles-iii": [
    {
      q: "What is King Charles III's birth data and Rodden rating?",
      a: "November 14, 1948, 21:14 GMT in London, England (Astro-Databank, Rodden rating A), which casts a night chart.",
    },
    {
      q: "Which planets are most dignified in King Charles III's traditional chart?",
      a: "By William Lilly's table, Venus (Libra) and Jupiter (late Sagittarius, minutes from Capricorn) stand in their own domiciles, and the Moon is exalted in Taurus.",
    },
  ],

  "/charts/liza-minnelli": [
    {
      q: "What is Liza Minnelli's birth data and Rodden rating?",
      a: "March 12, 1946, 07:58 PST in Los Angeles, California (Astro-Databank, Rodden rating AA from quoted birth record), casting a day chart.",
    },
    {
      q: "What stands out in Liza Minnelli's essential dignities?",
      a: "Her Moon stands in her own domicile of Cancer. While Astro-Databank notes a 07:28 biography variant, this study uses the AA-rated 07:58 birth record.",
    },
  ],

  "/charts/billy-idol": [
    {
      q: "What is Billy Idol's birth data and Rodden rating?",
      a: "November 30, 1955, 05:00 GMT in Stanmore, England (Astro-Databank, Rodden rating A).",
    },
    {
      q: "Which planet holds domicile strength in Billy Idol's traditional chart?",
      a: "Mars stands in his own traditional nocturnal domicile of Scorpio, scoring strongly under William Lilly's essential-dignity rules.",
    },
  ],

  "/charts/queen-latifah": [
    {
      q: "What is Queen Latifah's birth data and Rodden rating?",
      a: "March 18, 1970, 08:11 EST in Newark, New Jersey (Astro-Databank, Rodden rating AA), casting a day chart with the Sun late in Pisces.",
    },
    {
      q: "What major aspect pattern appears in Queen Latifah's chart?",
      a: "Her Moon squares Mars, Saturn, and Jupiter while Jupiter opposes Mars and Saturn—a tight configuration modern astrologers call a T-square, computed directly by the site's engine.",
    },
  ],

  "/articles": [
    {
      q: "What four editorial beats does The Cunning Man cover?",
      a: "Astro Celebrity (published at /charts), Businesses (historical founding charts), Magic (primary-source planetary magic and sigils), and Occult history—all offered strictly for study and entertainment.",
    },
    {
      q: "How are chart studies verified before publication?",
      a: "Each study cites verified public-domain or Astro-Databank records with Rodden ratings and is checked programmatically against the site's astronomical engine.",
    },
  ],

  "/pricing": [
    {
      q: "Does The Cunning Man cost anything or have a paid tier?",
      a: "No. Every instrument on this site—clock, Session Sky, natal and transits, synastry, launch elections, chaos sigils, runes, spell timings, and Vedic remedies—is completely free with no account, paywall, or locked features.",
    },
    {
      q: "Where do paid personal readings live?",
      a: "Personal human-written readings and timed work are offered separately under Archaic Yames at archaic-yames.uk. Nothing purchased there is required to use any instrument on The Cunning Man.",
    },
  ],

  "/privacy": [
    {
      q: "Does The Cunning Man store or transmit my birth chart?",
      a: "No. Saved natal charts (cunning-man:natal) and locations (cunning-man:location) remain solely in your own browser's local storage and are never sent to our servers.",
    },
    {
      q: "Which external services does the browser contact when loading pages?",
      a: "OpenStreetMap Nominatim when you search a city name, Google Fonts for typography, Vercel for hosting and Vercel Web Analytics, and Microsoft Clarity (clarity.ms) for anonymized interaction analytics. No personal birth chart data is ever collected.",
    },
  ],

  "/void-of-course-moon": [
    {
      q: "What does it mean when the Moon is void of course?",
      a: "Under William Lilly's traditional rule, the Moon is void of course after completing her last major Ptolemaic aspect to any classical planet (Sun through Saturn) before changing zodiac signs. Electional astrologers avoid starting major new ventures during void windows.",
    },
    {
      q: "Are any zodiac signs less affected by a void of course Moon?",
      a: "Yes. William Lilly notes in Christian Astrology that the Moon still performs somewhat when void in Taurus, Cancer, Sagittarius, or Pisces—the domiciles and exaltations of Venus, Jupiter, and the Moon.",
    },
    {
      q: "Can I add upcoming void of course Moon times to Google Calendar or Apple Calendar?",
      a: "Yes. Click the Download 30-Day Void Moon Calendar (.ics) button on this page to export the next month of classical void windows directly into Google Calendar, Apple Calendar, or Outlook for free.",
    },
  ],

  "/horary": [
    {
      q: "What time and location should I use for a horary astrology chart?",
      a: "A horary chart is cast for the exact moment and location where the question is clearly formed and understood—not your birth time. By default this calculator uses the current moment and your selected city.",
    },
    {
      q: "What are William Lilly's Strictures Before Judgement?",
      a: "Strictures are classical caution flags from Lilly's Christian Astrology (1647)—including an Ascendant under 3° or over 27°, a Void-of-Course Moon, Moon in the Via Combusta (15° Libra–15° Scorpio), Saturn in the 1st or 7th house, or a non-radical planetary hour.",
    },
    {
      q: "Can a human traditional astrologer judge my horary question?",
      a: "Yes. While this free tool casts the chart and checks strictures automatically, hand-written human horary readings with a personal voice note (delivered within 48 hours) are available at Archaic Yames (archaic-yames.uk).",
    },
  ],

  "/profections": [
    {
      q: "How are Hellenistic annual profections calculated?",
      a: "Your 1st whole-sign house (your Rising Sign) is activated at age 0, 12, 24, 36, 48, and 60. Each birthday advances the profection by one whole-sign house: house number equals (age mod 12) + 1, and the traditional planet ruling that sign becomes your Lord of the Year.",
    },
    {
      q: "What is the Lord of the Year (Time Lord)?",
      a: "The Lord of the Year is the classical domicile ruler (Sun through Saturn) of your profected sign. Throughout that birthday year, natal placements and live sky transits involving that planet carry heightened weight.",
    },
  ],
};

/** Normalize pathname and return per-page FAQ items if defined. */
export function pageFaq(pathname: string): FaqItem[] | null {
  const p = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  return PAGE_FAQS[p] ?? null;
}

/**
 * Routes where attaching FAQPage JSON-LD via `hasPart` in structuredData.ts is
 * permitted without breaking strict Object.keys() assertions in check-schema.ts.
 * (Note: /, /vedic, and /vedic/<graha> already emit their own FAQPage schemas.)
 */
export const JSONLD_FAQ_ROUTES = new Set<string>([
  "/clock",
  "/void-of-course-moon",
  "/horary",
  "/profections",
  "/natal",
  "/synastry",
  "/launches",
  "/sigil",
  "/runes",
  "/spells/love",
  "/spells/money",
  "/vedic/houses",
  "/vedic/navagraha",
  "/vedic/sade-sati",
  "/pricing",
  "/privacy",
  "/press/mars-retrograde-2027",
  "/press/christmas-eve-full-moon",
  "/press/solstice-full-moon-cancer",
  "/press/sun-square-saturn-december",
  "/press/double-station-december",
]);

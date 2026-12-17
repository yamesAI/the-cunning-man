// Press releases — written for pickup: clear headline, dateline, quotes, links.

export interface PressItem {
  slug: string;
  title: string;
  date: string;      // display date
  dateline: string;
  excerpt: string;
  metaTitle?: string;       // shorter search <title> when the headline runs long
  metaDescription?: string; // shorter meta description when the excerpt runs long
  body: string[];    // paragraphs
  links?: { to: string; label: string }[]; // visible hub links under the body (R-CHARTS-001 §9)
}

export const PRESS: PressItem[] = [
  {
    slug: "sun-square-saturn-december",
    title: "The Old Year Stands Examination: The Sun Squares Saturn on December 29, Two Days Before the Year Turns",
    metaTitle: "The Sun Squares Saturn on December 29",
    metaDescription: "On Tuesday, December 29, the Sun in Capricorn perfects his square to Saturn in Aries — the last great aspect of 2026, read as an examination.",
    date: "December 14, 2026",
    dateline: "CANCUN",
    excerpt:
      "On the evening of Tuesday, December 29, Cancun time, the Sun \u2014 standing in Capricorn, Saturn\u2019s own house \u2014 perfects his square to Saturn in Aries, the last great aspect of 2026. The old books read it as an examination held before the new year is allowed to begin: what was built soundly is passed, and what was only promised is weighed.",
    body: [
      "The Cunning Man today published its reading of the last great sky of 2026: the square of the Sun and Saturn. At 6:30 p.m. on Tuesday, December 29, Cancun time (11:30 p.m. UTC), the Sun at 8\u00b0 of Capricorn perfects his square to Saturn at 8\u00b0 of Aries. The aspect has been building since the solstice, as the young Capricorn Sun climbed toward the exact quarter, and by the old doctrine its force is spent at the moment of perfection \u2014 which is why the site publishes the reading a full fortnight early. The days to use are the days before the 29th, while the examination is still being prepared and its questions can still be answered.",
      "Read by the classical rules, the figure is plain. The Sun is a guest in Saturn\u2019s earthy domicile, with no dignity of his own in Capricorn: in that house he works on Saturn\u2019s terms, by Saturn\u2019s rules, at Saturn\u2019s pace. Saturn himself, the greater malefic and the old lord of time, limits and ledgers, stands in Aries \u2014 the sign of his fall, where the taskmaster must work in the house of haste and the spark, and his lessons arrive as friction. A square, in Ptolemy\u2019s doctrine, is an aspect of contention: the two planets behold each other, but hardly, and neither yields. The old books could not have drawn the year\u2019s end better. Before the calendar is allowed to turn, the year\u2019s work is called into Saturn\u2019s room and asked what it is made of.",
      "Mercury is called in first. On Christmas Day afternoon, December 25, the planet of words, lists and accounts leaves Sagittarius for Capricorn and enters the examination room early; on the evening of Wednesday, December 30, at 6:55 p.m. Cancun time, he perfects his own square to Saturn, under a last-quarter Moon in Libra, the sign of the scales. The order is the counsel. First the deeds are weighed, on the 29th; then the words, on the 30th. Resolutions, vows and promises spoken in those two days are spoken in front of Saturn \u2014 the old astrologers would say that is exactly where a promise should be made, if it is meant to be kept, and exactly where an empty one should not.",
      "\u201cEveryone makes their promises on the first of January, in the noise, when the sky has already moved on,\u201d said the site\u2019s keeper. \u201cThe old books keep a better order. Saturn holds his examination on the 29th. Sit it honestly \u2014 what was built, what was only talked about, what the year actually cost and what it actually paid \u2014 and the first of January stops being a wishing day. It becomes a writing day. There is a difference, and Saturn is the difference.\u201d",
      "The sky then relents, in its own order. On New Year\u2019s Eve morning, December 31, at 7:05 a.m. Cancun time, the Sun perfects his trine to Mars in Virgo \u2014 earth beholding earth, the kindly aspect, work resumed with goodwill and a tool in the hand. And at midday on New Year\u2019s Day, Mercury stands in the very heart of the Sun in Capricorn, the condition the old books call cazimi: the clearest hour of the season for the planet of the written word. The site\u2019s counsel is to take the week in the order the sky gives it \u2014 reckon on the 29th, weigh the words on the 30th, and write the year\u2019s plan once, plainly, in the cazimi hour of the 1st. The free Launch Elections scanner names the strongest hours of that week for any beginning that must be begun, and the hours to avoid.",
      "One warning is posted for the year\u2019s first weekend. On Sunday, January 3, Venus \u2014 in Scorpio, the sign of her detriment \u2014 squares Jupiter, retrograde in Leo: the classical recipe for promising the table more than the house can hold. Enjoy the weekend. Count it first. The week after belongs to the Capricorn new Moon of January 7 and to Mars standing still in Virgo on January 10, both of which the site has already read in its earlier releases.",
      "Every instrument named here is free and runs in the visitor\u2019s browser: the Launch Elections scanner, the live Shield Clock, and the site\u2019s Dignities pages, which give Lilly\u2019s own account of Saturn, the Sun and Mercury from Christian Astrology (1647). The reading is offered for study and entertainment, in the traditional manner, and is not financial advice.",
      "The full sky, live, is at cunning-man.vercel.app \u2014 no account, no fee.",
    ],
    links: [
      { to: "/launches", label: "Launch Elections \u2014 elect the hour in the year\u2019s last week" },
      { to: "/dignities/saturn", label: "Saturn, as Lilly describes him" },
      { to: "/dignities/sun", label: "The Sun, as Lilly describes him" },
      { to: "/press/mars-retrograde-2027", label: "Next: Mars stands still, January 10, 2027" },
      { to: "/clock", label: "The Shield Astrological Clock, live" },
    ],
  },
  {
    slug: "mars-retrograde-2027",
    title: "The Red Planet Stands Still: Mars Turns Retrograde in Virgo on January 10, the Only Mars Retrograde of 2027",
    metaTitle: "Mars Turns Retrograde in Virgo, January 10, 2027",
    metaDescription: "On Sunday, January 10, 2027, Mars stops at 10° of Virgo and turns retrograde for eighty-one days — the only Mars retrograde of 2027.",
    date: "December 7, 2026",
    dateline: "CANCUN",
    excerpt:
      "On the morning of Sunday, January 10, 2027, Mars \u2014 the lesser malefic of the old astrology, planet of iron, fire and haste \u2014 stops in the sky at 10\u00b0 of Virgo and turns backward for eighty-one days. It is the only Mars retrograde of 2027, and it falls in Mercury\u2019s earthy sign of work, craft and accounts: the old books read it as a season for doing the work twice, and doing it properly.",
    body: [
      "The Cunning Man today published its reading of the first great sky of 2027: the retrograde of Mars. At 7:59 a.m. on Sunday, January 10, Cancun time (12:59 p.m. UTC), Mars stands still at 10\u00b0 Virgo and begins eighty-one days of backward motion, the only Mars retrograde of the year. He walks back through Virgo, crosses into Leo on February 21, and does not turn direct again until the morning of April 1, at 21\u00b0 Leo. A Mars retrograde comes only once every two years or so; this one is spent first in the workshop, then on the stage.",
      "In the classical books Mars is the lesser malefic: hot and dry, the planet of iron and the edge, of soldiers, surgeons, smiths and every work done by cutting, burning or force. Virgo is Mercury\u2019s earthy domicile and exaltation \u2014 the sign of the harvest, the ledger, the tool kept sharp and the account kept straight. Mars there is a forceful guest in a careful house, and a retrograde Mars turns his force backward and inward: work begun in haste is reopened, repairs outrank beginnings, old quarrels and old faults in the machinery come back to be dealt with. Read plainly, the season asks for the second pass \u2014 the re-cut, the re-count, the rehearsal \u2014 and punishes the charge.",
      "\u201cA station is the loudest moment in a planet\u2019s year, because for a few days he does not move at all \u2014 he just stands there, at full weight,\u201d said the site\u2019s keeper. \u201cMars standing still in Virgo is the smith laying down the hammer and looking at the work. Whatever you have been forcing since the autumn, he is going to make you look at it too. The wise ones use these weeks the way he does: nothing new forced, everything unfinished finished.\u201d",
      "The week itself opens kindly. Before dawn on Thursday, January 7, Venus leaves Scorpio \u2014 the sign of her detriment, opposite her own house \u2014 for Sagittarius, Jupiter\u2019s sign, and that afternoon the Moon is new in Capricorn, Saturn\u2019s earthy house of building. The site\u2019s counsel is to take the hint in order: settle the plan and the accounts in the Capricorn days, begin what must be begun before the station or hold it for spring, and let the retrograde itself carry the repairs, the training and the quiet re-making. The free Launch Elections scanner names the strongest hours either side of the station, and the hours to avoid.",
      "The station day has a public face. That Sunday evening, as the Golden Globe awards are handed out in California, the Moon \u2014 in Aquarius, beholding the station by no aspect, a bystander like the rest of us \u2014 perfects her opposition to Jupiter at 9:19 p.m. Cancun time and then runs void of course in the old sense, making no further aspect before she leaves the sign. The old books could not have drawn the evening better: splendour on the stage, and underneath it the sky\u2019s own instruction to begin nothing new. Enjoy the show. Sign nothing.",
      "Every instrument named here is free and runs in the visitor\u2019s browser: the Launch Elections scanner, the Session Sky, and the site\u2019s Dignities pages, which give Lilly\u2019s own account of Mars and of Mercury from Christian Astrology (1647). The reading is offered for study and entertainment, in the traditional manner, and is not financial advice.",
      "The full sky, live, is at cunning-man.vercel.app \u2014 no account, no fee.",
    ],
    links: [
      { to: "/launches", label: "Launch Elections \u2014 elect the hour, either side of the station" },
      { to: "/dignities/mars", label: "Mars, as Lilly describes him" },
      { to: "/dignities/mercury", label: "Mercury, lord of Virgo, as Lilly describes him" },
      { to: "/sky", label: "Session Sky \u2014 the station weekend, hour by hour" },
      { to: "/clock", label: "The Shield Astrological Clock, live" },
    ],
  },
  {
    slug: "christmas-eve-full-moon",
    title: "The Moon Comes Home for Christmas: Full Moon in Cancer, Her Own Sign, on Christmas Eve",
    metaTitle: "The Moon Comes Home for Christmas — Full Moon in Cancer",
    metaDescription: "On Wednesday, December 23, the Moon stands full at 2° of Cancer, the one sign she rules outright — come home herself on Christmas Eve.",
    date: "December 7, 2026",
    dateline: "CANCUN",
    excerpt:
      "On the evening of Wednesday, December 23, Cancun time \u2014 Christmas Eve across Europe \u2014 the Moon stands full at 2\u00b0 of Cancer, the one sign she rules outright, at her strongest of the year. The old astrologers could not have drawn a better emblem for the feast: the planet of home, of mothers and of the table, come home herself on the night the world tries to get home.",
    body: [
      "The Cunning Man today published its Christmas reading, the second half of the season\u2019s solstice pair. The full Moon perfects at 8:28 p.m. on Wednesday, December 23, Cancun time (1:28 a.m. UTC on December 24), with the Moon at 2\u00b0 of Cancer opposite the Sun at 2\u00b0 of Capricorn, two days after the winter solstice. In the Americas she perfects on the evening before Christmas Eve and rides full, in her own sign, through Christmas Eve and into Christmas Day; in Europe she stands full over Christmas Eve itself. It completes the pair the site read at the start of the month: the solstice built the frame \u2014 this Moon lights the house.",
      "Cancer is the Moon\u2019s domicile, the one sign of the twelve where she rules outright and answers to no one, and by the classical table it is also the exaltation of Jupiter. In the old books the Moon signifies the home and the household, the mother, the table and its keeping \u2014 the whole traffic of who is fed, who is sheltered, and who is waited for at the door. A full Moon in her own house, in a night chart where she is the light of the sect, beholding Venus by the watery trine of signs, is as strong and as kindly placed as she can be in the whole year.",
      "\u201cEvery other full moon of the year she is a guest in somebody else\u2019s house,\u201d said the site\u2019s keeper. \u201cThis one she spends at home \u2014 in her own sign, at full light, in the very days when everyone alive is trying to get home, or wishing they could. The old books would tell you to take the hint. Whatever your home is, and whoever your people are, be there. Be fed. Feed somebody. That is the whole of the law for this Moon.\u201d",
      "Her road after the fullness is plain reading for the holiday. In the small hours of December 24 she squares Saturn (5:39 a.m. Cancun time) and sextiles Mars an hour later \u2014 the morning of lists, roads and laden hands, work to be done and done early. Then, at 7:09 p.m. Cancun time on Christmas Eve, she perfects her trine to Venus, her last aspect in her own sign; after it she runs void of course in the old sense, making no further aspect before she leaves Cancer for Leo on Christmas Day afternoon. The counsel the site draws is the doctrine itself: finish the errands on the morning of the 24th, keep Christmas Eve evening for the table, and in the void stretch begin nothing new and sign nothing \u2014 those hours are for keeping, not for beginning. The site\u2019s free Session Sky draws the whole road, hour by hour, for any place on Earth.",
      "Every instrument named here is free and runs in the visitor\u2019s browser: the Session Sky, the live Shield Clock, and the site\u2019s Dignities pages, which give Lilly\u2019s own account of the Moon and of Venus from Christian Astrology (1647). The reading is offered for study and entertainment, in the traditional manner, and is not financial advice.",
      "The full sky, live, is at cunning-man.vercel.app \u2014 no account, no fee.",
    ],
    links: [
      { to: "/sky", label: "Session Sky \u2014 the Moon\u2019s road over Christmas, hour by hour" },
      { to: "/dignities/moon", label: "The Moon, as Lilly describes her" },
      { to: "/dignities/venus", label: "Venus, as Lilly describes her" },
      { to: "/press/solstice-full-moon-cancer", label: "The solstice reading \u2014 the frame this Moon completes" },
      { to: "/clock", label: "The Shield Astrological Clock, live" },
    ],
  },
  {
    slug: "solstice-full-moon-cancer",
    title: "The Longest Night, Then the Moon Comes Home: Sun Enters Capricorn December 21, Full Moon in Cancer December 23",
    metaTitle: "Solstice, Then a Full Moon in Cancer, December 23",
    metaDescription: "The Sun enters Capricorn on December 21, the longest night; two evenings later the Moon stands full in Cancer, her own domicile, at her strongest.",
    date: "November 30, 2026",
    dateline: "CANCUN",
    excerpt:
      "The year's turning comes in two acts this December. On the afternoon of December 21, Cancun time, the Sun enters Capricorn \u2014 Saturn's sign, the winter solstice, the longest night. Two evenings later the Moon, full in Cancer, her own domicile, rises at her strongest of the year. The old books read the pair as one story: build in the dark, then light the house.",
    body: [
      "The Cunning Man today published its reading of the season's second great sky: the solstice pair. At about 3:52 p.m. on Monday, December 21, Cancun time (9:52 p.m. UTC), the Sun leaves Sagittarius and enters Capricorn \u2014 the winter solstice in the northern hemisphere, the shortest day and the longest night of the year, and the moment from which the light, however slowly, begins to return. Capricorn is Saturn's domicile, his earthy, nocturnal house: the sign of the wall, the ledger, and the work that outlasts the winter.",
      "Two evenings later the second act arrives. The Moon enters Cancer on the afternoon of Wednesday, December 23, and stands full at about 8:20 p.m. Cancun time (December 24, 1:20 a.m. UTC), at about 2\u00b0 of Cancer, opposite the young Capricorn Sun. Cancer is the Moon's own domicile \u2014 the one sign where she rules outright, in her own house, at full light. By the classical dignities she is as strong that night as she can be anywhere in the zodiac, and she makes her fullness in a watery trine, by sign, to Venus in Scorpio.",
      "\u201cThe solstice tells you what the season is for, and this full Moon tells you where its warmth is kept,\u201d said the site's keeper. \u201cThe Sun goes into Saturn's house to do Saturn's work \u2014 plain, patient, built to last. Then the Moon comes home to her own house and lights it from inside. Do the building first. The gathering, the table, the people who are actually yours \u2014 that is the 23rd, and it is not a lesser thing. It is what the building is for.\u201d",
      "The practical counsel the site draws from the doctrine is plain: use the days around the solstice for decisions that must endure \u2014 structures, schedules, commitments made quietly and kept \u2014 and use the site's free Launch Elections scanner to choose the hour rather than the headline day, keeping clear of the Moon's void periods. Save beginnings that need welcome, goodwill, and a full house for the Moon's own evening of December 23, when she is full in her domicile.",
      "Every instrument named here is free and runs in the visitor's browser: the Launch Elections scanner, the live Shield Clock, and the site's Dignities pages, which give Lilly's own account of the Moon and Saturn from Christian Astrology (1647). The reading is offered for study and entertainment, in the traditional manner, and is not financial advice.",
      "The full sky, live, is at cunning-man.vercel.app \u2014 no account, no fee.",
    ],
    links: [
      { to: "/launches", label: "Launch Elections \u2014 elect the hour, not the headline day" },
      { to: "/dignities/moon", label: "The Moon, as Lilly describes her" },
      { to: "/dignities/saturn", label: "Saturn, as Lilly describes him" },
      { to: "/clock", label: "The Shield Astrological Clock, live" },
    ],
  },
  {
    slug: "double-station-december",
    title: "The Two Teachers Turn in One Weekend: Saturn Goes Direct as Jupiter Turns Retrograde, December 10\u201313",
    metaTitle: "Saturn Direct, Jupiter Retrograde: December 10–13",
    metaDescription: "Saturn goes direct in Aries on December 10 and Jupiter turns retrograde in Leo on the 12th: the two great teachers turn in a single weekend.",
    date: "November 29, 2026",
    dateline: "CANCUN",
    excerpt:
      "Twice a decade at most, the two great teachers of the old astrology change direction within days of each other. This December they do it in a single weekend \u2014 Saturn direct in Aries on the 10th, Jupiter retrograde in Leo on the 12th, Cancun time \u2014 and the classical books are plain about what such a weekend is for.",
    body: [
      "The Cunning Man today published its reading of the rarest sky of the season: a double station. Saturn, the greater malefic and the old taskmaster of the zodiac, ends his retrograde and turns direct at about 8\u00b0 of Aries late on December 10, Cancun time (December 11, UTC). Two evenings later, on December 12 (December 13, UTC), Jupiter, the greater benefic, stations retrograde at 27\u00b0 of Leo and begins four months of backward motion. The two slowest visible planets \u2014 the pair the tradition calls the teachers, one of limits and one of increase \u2014 change direction inside a single weekend.",
      "Read by the classical rules, the weekend has an order to it. Saturn in Aries is Saturn in his fall, the sign of haste and the spark; a direct Saturn there does not promise ease, he promises that work reviewed, repaired, or patiently rebuilt during his retrograde can now be carried forward \u2014 slowly, and only if it is sound. Jupiter turning retrograde in Leo, the Sun's own sign of the stage and the spotlight, turns the question of visibility inward: the old books treat a retrograde benefic as a gift withdrawn to be re-examined, and ventures launched for show at his station tend to be re-priced by spring.",
      "\u201cA station is the loudest moment in a planet's year, because for a few days he does not move at all \u2014 he just stands there, at full weight,\u201d said the site's keeper. \u201cWhen both teachers stand still in one weekend, you do not need a horoscope column to tell you what to do. Finish the Saturn work first. Let the Jupiter show wait until it knows what it is.\u201d",
      "The practical counsel the site draws from the doctrine is plain: sign, file, and set in order what has already been decided in the days after Saturn's station; use the site's free Launch Elections scanner to choose the hour rather than the headline day; and treat mid-December launches built on display alone as elections to avoid. The season's warmth is saved for later in the month, when the Moon comes home to Cancer \u2014 her own sign \u2014 for a Christmas Eve full moon on December 23, Cancun time.",
      "Every instrument named here is free and runs in the visitor's browser: the Launch Elections scanner, the live Shield Clock, and the site's Dignities pages, which give Lilly's own account of Saturn and Jupiter from Christian Astrology (1647). The reading is offered for study and entertainment, in the traditional manner, and is not financial advice.",
      "The full sky, live, is at cunning-man.vercel.app \u2014 no account, no fee.",
    ],
    links: [
      { to: "/launches", label: "Launch Elections \u2014 elect the hour, not the headline day" },
      { to: "/dignities/saturn", label: "Saturn, as Lilly describes him" },
      { to: "/dignities/jupiter", label: "Jupiter, as Lilly describes him" },
      { to: "/clock", label: "The Shield Astrological Clock, live" },
    ],
  },
  {
    slug: "launch",
    title: "The Cunning Man Opens: A Free Online Grimoire of Renaissance Astrology, Chaos Magic and the Runes",
    metaTitle: "The Cunning Man Opens: A Free Online Grimoire",
    metaDescription: "A new public collection of free working tools — a live astrological clock, synastry meter, launch elections, a chaos sigil engine and rune casts.",
    date: "September 1, 2026",
    dateline: "LONDON",
    excerpt:
      "A new public collection of free working tools — a live astrological clock, a synastry meter, launch elections, a chaos sigil engine, and Elder Futhark rune casts — opens to all comers, free of charge.",
    body: [
      "The Cunning Man, a new online grimoire of practical folk magic, opened its doors today. The site gathers the working instruments of the old cunning craft — Renaissance astrology, chaos magic, and the Elder Futhark runes — and puts them in the hands of any visitor, free of charge and without sign-up.",
      "The heart of the collection is a live astrological clock in the shield style of the Renaissance masters: the Ascendant and the seven classical planets drawn against the signs in real time, with planetary hours, lunar condition, and the half-grid of aspects, recomputed every second for any place on Earth.",
      "Around it stand the working tools: a synastry meter that weighs two birth charts for sympathy, an electional engine that names the strongest hour in the coming week to launch a venture, a chaos sigil engine after the method of Austin Osman Spare, and rune casts in the manner of the Norns.",
      "“The cunning man of the village never charged for the sight of the sky,” said the site's keeper. “He charged for the work of interpretation. The sky is free, so these instruments are free.”",
      "Every tool runs in the browser with its own astronomical engine — tropical, geocentric, Regiomontanus houses — and keeps its honest disclaimer: these arts are offered for study and entertainment, not as financial, medical, or legal advice.",
      "The full collection is open now at cunning-man.vercel.app — no account, no fee, no catch.",
    ],
    links: [
      { to: "/clock", label: "The Shield Astrological Clock, live" },
      { to: "/synastry", label: "Synastry Meter — weigh two charts for sympathy" },
      { to: "/launches", label: "Launch Elections — elect the hour to begin" },
      { to: "/sigil", label: "Sigil Engine — turn an intention into a sigil" },
      { to: "/runes", label: "Rune Cast — a lot from the Elder Futhark" },
      { to: "/natal", label: "Natal Chart & Live Transits — cast your birth chart" },
      { to: "/spells/love", label: "Love Spell Timing — a working in the hour of Venus" },
    ],
  },
  {
    slug: "trading-clock",
    // M-1 (owner 2026-11-13 06:56, t633s2696): study-only wording. Slug and
    // Article type kept. The owner reads this wording before any deploy.
    title: "Free Renaissance Astrological Clock Adds a Three-Day Electional Scanner for Study",
    metaTitle: "Astrological Clock Adds a Three-Day Electional Scanner",
    metaDescription: "A free Renaissance-style astrological clock now looks three days ahead for the strongest electional moment by the classical rules.",
    date: "September 1, 2026",
    dateline: "NEW YORK",
    excerpt:
      "A free Renaissance-style astrological clock now looks three days ahead for the strongest electional moment by the classical rules, and marks the hours when the old books say to begin nothing new.",
    body: [
      "The Cunning Man today announced its Astro Clock, a free browser instrument for students of traditional astrology. The clock draws the Ascendant and planets in real time and looks three days ahead for the single strongest electional moment.",
      "The scanner follows the classical doctrine of elections: the condition of the Moon, her next perfecting aspect, the angularity of Jupiter, Venus and Mercury, and the dignity of the Ascendant ruler. Periods when the Moon is void of course, combust, or in the via combusta are shown plainly as hours in which the old books say to begin nothing new.",
      "“Astrologers have always kept clocks,” the site's keeper said. “This is simply the oldest clock of all, drawn properly, with the hours marked where the old books say to stand aside.”",
      "The instrument is free and requires no account. It is offered for study and entertainment, and is not financial advice.",
      "The clock is live now at cunning-man.vercel.app/clock.",
      "Note added November 29, 2026: the clock's own scanner looks three days ahead. The site's full Launch Elections scanner looks seven days ahead and is live at cunning-man.vercel.app/launches.",
    ],
    links: [
      { to: "/launches", label: "Launch Elections — the full seven-day scanner" },
      { to: "/clock", label: "The Shield Astrological Clock" },
    ],
  },
  {
    slug: "synastry-meter",
    title: "Free Synastry Meter Weighs Two Birth Charts by the Old Doctrine of Sympathy",
    metaTitle: "Free Synastry Meter: Two Charts by the Old Doctrine",
    date: "September 1, 2026",
    dateline: "LONDON",
    excerpt:
      "Two birth moments in, one sympathy score out — a free synastry instrument scores relationships the Renaissance way, with every testimony shown.",
    body: [
      "The Cunning Man has released its Synastry Meter, a free tool that casts two natal charts and weighs one against the other by the classical doctrine of sympathy and antipathy.",
      "Where most compatibility gadgets report a silent number, the Synastry Meter shows its work: each testimony — Sun to Moon, Venus to Mars, Ascendant to the lights, and the heaviness of Saturn — is listed with its aspect, its orb, and its weight, before the needle settles on a score from 0 to 100.",
      "“Lovers have asked the stars about each other since there were stars and lovers,” said the keeper. “We only insist the arithmetic be visible.”",
      "The meter is free, instant, and requires no sign-up: cunning-man.vercel.app/synastry.",
    ],
    links: [
      { to: "/synastry", label: "Synastry Meter — cast the two charts" },
      { to: "/natal", label: "Natal Chart & Live Transits — each chart on its own" },
      { to: "/charts", label: "Charts — public figures read by the same rules" },
      { to: "/spells/love", label: "Love Spell Timing — a working in the hour of Venus" },
    ],
  },
  {
    slug: "sigil-engine",
    title: "Chaos Sigil Engine Automates the Austin Spare Method, Free in the Browser",
    metaTitle: "Chaos Sigil Engine: The Austin Spare Method, Free",
    metaDescription: "Write an intention, strike the vowels, keep each letter once — a free engine draws the resulting sigil on the letter wheel, step by step.",
    date: "September 1, 2026",
    dateline: "LONDON",
    excerpt:
      "Write an intention, strike the vowels, keep each letter once — a free engine draws the resulting sigil on the letter wheel and shows every step of the reduction.",
    body: [
      "The Cunning Man today added a Sigil Engine to its free collection, automating the letter-reduction method of Austin Osman Spare, the foundation of modern chaos magic.",
      "A visitor writes a statement of intent in the present tense; the engine strikes the vowels, removes repeated letters, and binds the survivors into a single glyph drawn across the wheel of the alphabet, with a marked beginning and end. The full reduction is displayed so the method can be learned, not merely consumed.",
      "Traditional charging instructions accompany each sigil: copy it by hand, gaze at it at the height of gnosis, then destroy or bury the drawing and put the matter out of mind.",
      "The engine is free at cunning-man.vercel.app/sigil, and pairs with the site's planetary-hour spell timing for love and money workings.",
    ],
    links: [
      { to: "/sigil", label: "Sigil Engine — make your own sigil" },
      { to: "/spells/love", label: "Love Spell Timing — the hour of Venus" },
      { to: "/spells/money", label: "Money Spell Timing — the hour of Jupiter" },
      { to: "/clock", label: "The Shield Astrological Clock, live" },
    ],
  },
  {
    slug: "rune-cast",
    title: "Free Rune Cast Brings the Elder Futhark to the Browser, Norns Spread Included",
    metaTitle: "Free Rune Cast: The Elder Futhark in the Browser",
    date: "September 1, 2026",
    dateline: "REYKJAVIK",
    excerpt:
      "A free rune instrument casts single lots and the three-Norn spread from the full Elder Futhark, each stave read for love and for money.",
    body: [
      "The Cunning Man has opened its Rune Cast, a free instrument drawing lots from the full twenty-four staves of the Elder Futhark without replacement — as a handful of runes drawn from a bag, not a shuffled deck.",
      "Visitors may draw a single rune for a swift answer or the three-Norn spread — what has been, what is, and what may come. Each stave is read plainly: its core meaning first, then its counsel in love and in money, in the manner of the old cunning-folk readers.",
      "“The runes were always a poor man's oracle — carved on sticks, cast on cloth,” said the keeper. “They cost nothing then. They cost nothing now.”",
      "The cast is free and instant at cunning-man.vercel.app/runes.",
    ],
    links: [
      { to: "/runes", label: "Rune Cast — draw your own lot" },
      { to: "/spells/love", label: "Love Spell Timing — runes in the hour of Venus" },
      { to: "/spells/money", label: "Money Spell Timing — runes in the hour of Jupiter" },
      { to: "/sigil", label: "Sigil Engine — bind the answer into a mark" },
    ],
  },
  // R-CHARTS-001 §9 (owner t695u): chart releases, appended so PRESS[0] stays "launch".
  // Wording is a draft for the owner to see before any deploy.
  {
    slug: "charts",
    title: "The Cunning Man Opens Charts: Study Pages Reading Public Figures by Lilly's Dignities",
    metaTitle: "Charts: Public Figures Read by Lilly's Dignities",
    metaDescription: "A new free section reads public figures' natal charts by Lilly's 1647 essential dignities, using Astro-Databank birth data with its Rodden rating.",
    date: "November 15, 2026",
    dateline: "LONDON",
    excerpt:
      "A new free section reads the natal charts of public figures by William Lilly's 1647 essential dignities, using Astro-Databank birth data with its Rodden rating, for study and entertainment.",
    body: [
      "The Cunning Man today opened Charts, a free section of study pages that read the natal charts of public figures by the essential dignities William Lilly set out in Christian Astrology (1647).",
      "Every page takes its birth date, time and place from the figure's Astro-Databank record and shows the Rodden rating beside it; only records rated AA, A or B are used. The positions are computed in the browser by the same engine as the site's natal page, and each planet is described in Lilly's terms: house, exaltation, triplicity, term and face, or detriment, fall and peregrine.",
      "The first four pages read the charts of King Charles III, Liza Minnelli, Billy Idol and Queen Latifah. The pages describe the chart only. They say nothing about anyone's private life and make no predictions.",
      "Visitors can cast their own chart on the natal page and compare it with Lilly's tables on the Dignities page.",
    ],
    links: [
      { to: "/charts", label: "Charts" },
      { to: "/natal", label: "Cast your own chart" },
      { to: "/dignities", label: "Dignities and Correspondences" },
    ],
  },
  {
    slug: "chart-charles-iii",
    title: "A Study of King Charles III's Chart by Lilly's Rules",
    metaTitle: "King Charles III's Chart by Lilly's Rules",
    date: "November 15, 2026",
    dateline: "LONDON",
    excerpt:
      "A study page reads the King's natal chart, a night chart with Venus and Jupiter in their own houses, from Astro-Databank data rated A.",
    body: [
      "The Cunning Man has published a study page reading the natal chart of King Charles III by William Lilly's essential dignities.",
      "The page uses the Astro-Databank record (rated A, from a news report): 14 November 1948, 21:14 GMT, London. By Lilly's rules it is a night chart. Venus stands in her own house of Libra and Jupiter in his own house of Sagittarius, in its last minutes before Capricorn; the Moon is in her exaltation in Taurus.",
      "The page reads the chart only and links each planet to its page in the site's Dignities section.",
    ],
    links: [
      { to: "/charts/charles-iii", label: "Study page: King Charles III" },
      { to: "/natal", label: "Cast your own chart" },
      { to: "/dignities/venus", label: "Venus" },
      { to: "/dignities/jupiter", label: "Jupiter" },
      { to: "/dignities/moon", label: "Moon" },
    ],
  },
  {
    slug: "chart-liza-minnelli",
    title: "Liza Minnelli's Chart, Read by the Old Rules, as Her Life Story Heads to the Screen",
    metaTitle: "Liza Minnelli's Chart, Read by the Old Rules",
    date: "November 15, 2026",
    dateline: "LONDON",
    excerpt:
      "A study page reads her day chart, with the Moon in her own house of Cancer, from Astro-Databank data rated AA.",
    body: [
      "Liza Minnelli has announced that her autobiography will be adapted for the screen. The Cunning Man has published a study page reading her natal chart by William Lilly's essential dignities.",
      "The page uses the Astro-Databank record (rated AA, quoted birth certificate or record): 12 March 1946, 07:58 PST, Los Angeles. By Lilly's rules it is a day chart, and the Moon stands in her own house of Cancer. The record also notes a 07:28 variant; the page uses the rated time.",
      "The page reads the chart only and links each planet to its page in the site's Dignities section.",
    ],
    links: [
      { to: "/charts/liza-minnelli", label: "Study page: Liza Minnelli" },
      { to: "/natal", label: "Cast your own chart" },
      { to: "/dignities/moon", label: "Moon" },
    ],
  },
  {
    slug: "chart-billy-idol",
    title: "Hall of Fame Night: A Study of Billy Idol's Natal Chart by Lilly's Dignities",
    metaTitle: "Billy Idol's Natal Chart by Lilly's Dignities",
    date: "November 15, 2026",
    dateline: "LOS ANGELES",
    excerpt:
      "A study page reads his chart, with Mars in his own house of Scorpio and a sect that turns on the minutes around sunset, from Astro-Databank data rated A.",
    body: [
      "Billy Idol is among the new Rock & Roll Hall of Fame inductees honoured at the 14 November 2026 ceremony in Los Angeles. The Cunning Man has published a study page reading his natal chart by William Lilly's essential dignities.",
      "The page uses the Astro-Databank record (rated A, from memory): 30 November 1955, 16:00 GMT, Stanmore, England. Mars stands in his own house of Scorpio. At that time the Sun is just below the western horizon, so the engine reads a night chart, and the page says plainly that the sect turns on a few minutes of a remembered time.",
      "The page reads the chart only and links each planet to its page in the site's Dignities section.",
    ],
    links: [
      { to: "/charts/billy-idol", label: "Study page: Billy Idol" },
      { to: "/natal", label: "Cast your own chart" },
      { to: "/dignities/mars", label: "Mars" },
      { to: "/dignities/sun", label: "Sun" },
    ],
  },
  {
    slug: "chart-queen-latifah",
    title: "Hall of Fame Night: A Study of Queen Latifah's Natal Chart by Lilly's Dignities",
    metaTitle: "Queen Latifah's Natal Chart by Lilly's Dignities",
    date: "November 15, 2026",
    dateline: "LOS ANGELES",
    excerpt:
      "A study page reads her day chart, with the Sun late in Pisces, from Astro-Databank data rated AA.",
    body: [
      "Queen Latifah is among the new Rock & Roll Hall of Fame inductees honoured at the 14 November 2026 ceremony in Los Angeles. The Cunning Man has published a study page reading her natal chart by William Lilly's essential dignities.",
      "The page uses the Astro-Databank record (rated AA, quoted birth certificate or record): 18 March 1970, 08:02 EST, Newark, New Jersey. By Lilly's rules it is a day chart, with the Sun late in Pisces.",
      "The page reads the chart only and links each planet to its page in the site's Dignities section.",
    ],
    links: [
      { to: "/charts/queen-latifah", label: "Study page: Queen Latifah" },
      { to: "/natal", label: "Cast your own chart" },
      { to: "/dignities/sun", label: "Sun" },
    ],
  },
];

// Project content. Image keys map to img/<key>.webp; sizes come from META (img/meta.json, inlined at build).
export const PROJECTS = [
  {
    id: 'gela', hero: 'gela-cover', tags: ['Identity', 'Packaging'], name: 'Gela', am: 'ገላ', kind: 'Brand identity, lettering, packaging', year: '2026',
    cover: 'gela-shelf',
    gold: 'Every bottle wears the tibeb hem, the woven border women wear on a netela.',
    line: 'A body care brand built on Ethiopian rituals, made in Addis Ababa.',
    meta: [['Year', '2026'], ['Type', 'Self-initiated, fictional brand'], ['Role', 'Identity, Amharic lettering, packaging, social'], ['Scope', '15 products, a gift box, 15 posts, 6 stories']],
    wax: 'Two strong flat colours, a netela white arch and a woven border on every pack.',
    under: 'Gela means body. The brand is for women in Addis who grew up with frankincense, honey, coffee and butter as body care, and want those rituals on their shelf looking as good as the imports.',
    chapters: [
      { h: 'The name, drawn', p: 'ገላ is lettered by hand to sit next to Stardom: one heavy stem, one hairline, sharp cuts and no curls. The arch mark carries the first letter alone for stamps, lids and icons.', g: [['full', 'gela-cover'], ['pair', 'gela-logo', 'gela-lettering']] },
      { h: 'Colour and type', p: 'Tibeb green and berbere red do the work. Netela white carries the type, kohl grounds it, and mint and blush are only for photo backdrops.', g: [['pair', 'gela-colour', 'gela-type']] },
      { h: 'The tibeb hem', p: 'Drawn on a weaving grid like the border of a netela: a chain of stepped diamonds with cut crosses between them. Every label wraps the hem round the foot of its container, so each product wears a dress.', g: [['full', 'gela-tibeb']] },
      { h: 'Fifteen rituals', p: 'Oils, butters, scrubs, a lip balm and a hair line. Each one keeps the same arch and hem, and changes only its ground colour and its Amharic name.', g: [['trio', 'gela-glow', 'gela-ground', 'gela-sweet'], ['trio', 'gela-still', 'gela-rain', 'gela-roots'], ['pair', 'gela-slate', 'gela-hot']] },
      { h: 'Boxed and on the shelf', p: 'Boxes carry the hem across every panel. The gift box, The Ceremony, is the only one in kohl.', g: [['offset', 'gela-shelf'], ['pair', 'gela-ceremony', 'gela-boxglow']] },
      { h: 'Launch', p: 'Nine launch posts and three stories, then a second wave for the line extension. The voice mixes Amharic and English the way Addis does.', g: [['trio', 'gela-ig1', 'gela-ig2', 'gela-ig3']] }
    ]
  },
  {
    id: 'abol', hero: 'abol-store', tags: ['Identity'], name: 'Abol Coffee House', am: 'አቦል', kind: 'Naming and brand identity', year: '2026',
    cover: 'abol-store',
    gold: 'Three dots, one for each round of the coffee ceremony, each smaller than the last.',
    line: 'A coffee house brand built on the three rounds of the Ethiopian coffee ceremony.',
    meta: [['Year', '2026'], ['Type', 'Self-initiated, fictional café'], ['Role', 'Naming, identity, signage, print'], ['Scope', 'Logo kit, guidelines, 8 applications']],
    wax: 'Three red dots and a wordmark with an unusual B.',
    under: 'Coffee in Ethiopia is poured in three rounds: abol, tona and baraka, each lighter than the last. The dots are the rounds. The B is ፩, the Ge\u2019ez numeral for one, because abol is the first round and the strongest.',
    chapters: [
      { h: 'The idea', p: 'Every Ethiopian guest already knows the three rounds, so the café gets a mark it can explain in one sentence.', g: [['full', 'abol-cover'], ['pair', 'abol-idea', 'abol-name']] },
      { h: 'Nine rounds of concepts', p: 'Letter marks, seals, a jebena, hand-drawn scenes. Two ideas survived every round: the three dots for the ceremony, and the Ge\u2019ez one inside the name.', g: [['full', 'abol-process']] },
      { h: 'The mark and its colours', p: 'The dots step down by 0.62 each time, the same ratio as the first sketch. Abol red belongs to the dots, roast and gabi carry most layouts, leaf marks baraka.', g: [['pair', 'abol-logo', 'abol-colour'], ['full', 'abol-system']] },
      { h: 'In the street', p: 'The fascia carries the horizontal logo and the Amharic name in Gabi.', g: [['full', 'abol-store'], ['pair', 'abol-aframe', 'abol-bigcup']] },
      { h: 'On the counter', p: 'Paper cups, coffee bags, a loyalty card that stamps three dots, and a trifold menu with one panel per round.', g: [['pair', 'abol-cups', 'abol-bag'], ['pair', 'abol-card', 'abol-menu'], ['full', 'abol-social']] }
    ]
  },
  {
    id: 'abol-packaging', hero: 'pack-box4', tags: ['Packaging'], name: 'Abol packaging', am: 'ቶና', kind: 'Packaging system', year: '2026',
    cover: 'pack-box1',
    gold: 'The logo is the roast scale: the filled dot tells you which round you are holding.',
    line: 'Retail coffee, takeaway, a ceremony gift box and pantry tins for Abol Coffee House.',
    meta: [['Year', '2026'], ['Type', 'Self-initiated, follows Abol identity'], ['Role', 'Packaging design, dielines, print spec'], ['Scope', '4 families, 13 pieces']],
    wax: 'Red, black and green pouches with a row of dots.',
    under: 'Abol is the dark first round, tona the medium, baraka the light. On every bag one of the three dots is filled, so the shelf reads as a roast scale with no strength numbers to learn.',
    chapters: [
      { h: 'The logo becomes the scale', p: 'Five things, in the order people look: who made it, how strong it is, which coffee, where it comes from, what you get.', g: [['pair', 'pack-scale', 'pack-order'], ['full', 'pack-fronts']] },
      { h: 'Three roasts', p: 'Stand-up pouches, 250 g, one colour per round.', g: [['trio', 'pack-abol', 'pack-tona', 'pack-baraka']] },
      { h: 'Takeaway', p: 'A sleeve cut to its real arc, stickers that seal the first pour, a cup carrier and a food pouch in baraka green for the third round.', g: [['pair', 'pack-sleeve', 'pack-stickers'], ['pair', 'pack-holder', 'pack-fpouch']] },
      { h: 'The ceremony, to carry home', p: 'A gable box with three cups, coffee and a pouring card. Open it and you are taught to pour.', g: [['full', 'pack-box4'], ['pair', 'pack-box2', 'pack-boxin']] },
      { h: 'Pantry tins', p: 'Buna spice, shai and kolo, one for each round, wrapped on a 75 mm tin.', g: [['full', 'pack-tins']] }
    ]
  },
  {
    id: 'addis-posters', hero: 'po-all', tags: ['Print', 'Motion'], name: 'Addis posters', am: 'ፖስተር', kind: 'Poster series and motion', year: '2026',
    cover: 'po-wax',
    gold: 'Four nights in Addis, each poster built on something only this country keeps, like a thirteenth month.',
    line: 'Four A2 posters for four nights in Addis Ababa, each with a looping version for social.',
    meta: [['Year', '2026'], ['Type', 'Self-initiated, fictional events'], ['Role', 'Art direction, 3D, type, motion'], ['Scope', '4 A2 posters, 4 loops, 8 social formats']],
    wax: 'A sunflower, a guitar string, a clock and a candle.',
    under: 'Each poster hangs on an idea from Ethiopian life: a calendar with thirteen months, the four qenet modes, a clock that starts at dawn, and the wax and gold of qene poetry.',
    posters: [
      { k: 'po-13', v: '13_months', s: 'po-13s', h: '13 Months', p: 'A short film festival at Kebena Cinema. Thirteen films, one for each month, including Pagume, the five-day month at the end of the year.' },
      { k: 'po-modes', v: 'four_modes', s: 'po-modess', h: 'Four Modes', p: 'An Ethio-jazz night with the Entoto Five at Lantern Room, Piassa. One set per qenet: tizita, bati, ambassel and anchihoye. The glowing note is ambassel.' },
      { k: 'po-clocks', v: 'two_clocks', s: 'po-clockss', h: 'Two Clocks', p: 'A build night by Addis Build Club. Ethiopian time counts from dawn, so 12:30 on the poster is 6:30 PM on your phone. Both clocks, in pixel type.' },
      { k: 'po-wax', v: 'wax_and_gold', s: 'po-waxs', h: 'Wax and Gold', p: 'An evening of qene poetry at Mezgebe Hall, Sidist Kilo. In qene every line has two layers, the wax you hear and the gold it hides, so the candle burns through to gold.' }
    ]
  },
  {
    id: 'peel-lab', hero: 'peel-hero', tags: ['Web'], name: 'PEEL Lab', am: 'ቅጠል', kind: 'Website redesign, English and Japanese', year: '2026',
    cover: 'peel-hero',
    gold: 'Show the material first, prove who uses it, and end every page with a way to get a sample.',
    line: 'A bilingual redesign concept for an Osaka company that turns pineapple leaves into leather.',
    meta: [['Year', '2026'], ['Type', 'Redesign concept, prepared for founder Jim Huang'], ['Role', 'Research, structure, UI design, copy'], ['Scope', '5 pages in English and Japanese, 3 mobile screens']],
    wax: 'From leaves to leather.',
    under: 'Brands and hotels already use Pineapple HYDE, but the old one-page site showed no product, had no way to ask for a sample, and offered Japanese only as two PDFs. The redesign keeps five sections and gives each one a single job.',
    chapters: [
      { h: 'Home', p: 'The material leads, then client logos, the harvest to product story, products in use, dated impact figures and sourced news.', g: [['tall', 'peel-home', 'peel-impact']] },
      { h: 'Products and news', p: 'Filter chips and seven named products in place of camera file names. News gets a date, a type and the outlet that published it.', g: [['pair', 'peel-products', 'peel-news']] },
      { h: 'A form that asks what sales needs', p: 'Inquiry type and product fields, a 24-hour reply promise, and a button that prepares the email in the buyer\u2019s own app.', g: [['full', 'peel-contact']] },
      { h: 'Two languages, one structure', p: 'Every page mirrored in Japanese. Japanese has no italic, so the accent word becomes a bold Noto Sans JP line.', g: [['pair', 'peel-hero', 'peel-ja'], ['pair', 'peel-encontact', 'peel-jacontact']] },
      { h: 'On a phone', p: 'Both actions sit full width under the headline and the form stacks into one column.', g: [['phones', 'peel-mhome', 'peel-mprod', 'peel-mcon']] }
    ]
  },
  {
    id: 'internova', hero: 'in-cover', tags: ['Identity', 'Web'], name: 'Internova Labs', am: 'ስቱዲዮ', kind: 'Studio identity and guidelines', year: '2026',
    cover: 'in-web',
    gold: 'A solid square for what we build, an open frame for the business it serves, and an overlap where we meet.',
    line: 'The identity for Internova Labs, the small web studio I run with a friend.',
    meta: [['Year', '2026'], ['Type', 'Own studio'], ['Role', 'Identity, guidelines, web, social'], ['Scope', '17 guideline boards, website, social system']],
    wax: 'A rust square inside an open frame.',
    under: 'The square is what we build, the frame is the business it serves, and the overlap is where we work together. The gap between them always equals the frame\u2019s line weight.',
    chapters: [
      { h: 'The mark', p: 'Built from two squares and one rule. The wordmark is DM Sans Medium, tracked slightly tight; Instrument Serif italic gets one word per headline.', g: [['full', 'in-cover'], ['pair', 'in-logo', 'in-variants']] },
      { h: 'Colour, type and graphics', p: 'Cream, ink and rust, with moss and stone for support. The square motif crops images; a hairline window frames every piece of work.', g: [['pair', 'in-colour', 'in-type'], ['full', 'in-elements']] },
      { h: 'In use', p: 'Cards, stationery, a proposal cover and the studio\u2019s own homepage.', g: [['pair', 'in-cards', 'in-stationery'], ['full', 'in-web']] },
      { h: 'Social', p: 'Fictional redesign studies posted on LinkedIn, each in three slides: the study, before and after, what changed.', g: [['trio', 'in-loam', 'in-vale', 'in-rivet'], ['full', 'in-social']] }
    ]
  }
];


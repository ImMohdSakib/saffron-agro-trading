const w = (f) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=800`;

// Shared rice grain photos (Wikimedia) — replace with your own product shots later
const riceImg = {
  white: w('Basmati Rice India, raw.jpg'),
  golden: w('Perboiled Basmati rice.jpg'),
  mixed: w('Khyma and Basmati rice.jpg'),
  grain: w('Grano de arroz basmati integral, 2020-06-12, DD 01-11 FS.jpg'),
  long: w('Long grain rice.jpg'),
  raw: w('Raw Basmati Rice.jpg'),
  bowl: w('Basmati rice in pot.jpg'),
  texture: w('Basmati rice textureCNE 02.jpg'),
};

const p = (name, type, process, text, imgKey = 'white') => ({
  name,
  type,       // Basmati | Non-Basmati
  process,    // Raw | Steam | White Sella | Creamy Sella | Golden Sella | Parboiled
  text,
  img: riceImg[imgKey] || riceImg.white,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
});

export const varieties = [
  // ——— 1121 ———
  p('1121 Steam', 'Basmati', 'Steam', 'Extra-long grain steam basmati with soft, fluffy texture and excellent elongation. Preferred by restaurants and Gulf markets.', 'white'),
  p('1121 Creamy Sella', 'Basmati', 'Creamy Sella', 'Parboiled 1121 with creamy-white appearance, firm separate grains and low breakage. Ideal for large-batch cooking.', 'white'),
  p('1121 Golden Sella', 'Basmati', 'Golden Sella', 'Intensely steamed 1121 with light golden colour and the firmest grain. Holds shape through long cooking.', 'golden'),
  p('1121 Raw', 'Basmati', 'Raw', 'Classic raw 1121 basmati — longest grains, strongest natural aroma, softest texture when cooked.', 'raw'),

  // ——— 1509 ———
  p('1509 Steam', 'Basmati', 'Steam', 'Early-maturing long slender grain. Soft and aromatic after light steaming. Popular for value-focused premium trade.', 'white'),
  p('1509 Creamy Sella', 'Basmati', 'Creamy Sella', 'Creamy-white parboiled 1509. Firm grains, good length and consistent quality for catering and wholesale.', 'white'),
  p('1509 Golden Sella', 'Basmati', 'Golden Sella', 'Golden parboiled 1509. Very low breakage and strong shape retention. Widely demanded in export markets.', 'golden'),
  p('1509 Raw', 'Basmati', 'Raw', 'Raw 1509 basmati with long grains and pleasant aroma. A balanced choice between quality and value.', 'raw'),

  // ——— 1401 ———
  p('1401 Steam', 'Basmati', 'Steam', 'Pusa 1401 steam rice — uniform long grains, mild aroma and reliable cooking performance.', 'white'),
  p('1401 Creamy Sella', 'Basmati', 'Creamy Sella', 'Creamy sella 1401. Firm texture, creamy colour and steady demand from food-service buyers.', 'white'),
  p('1401 Golden Sella', 'Basmati', 'Golden Sella', 'Golden sella 1401 with firm grains and light golden hue. Suited to bulk and institutional supply.', 'golden'),
  p('1401 Raw', 'Basmati', 'Raw', 'Raw 1401 basmati — traditional long grain with soft texture and mild fragrance.', 'raw'),

  // ——— 1718 & Traditional ———
  p('1718 Steam', 'Basmati', 'Steam', 'Improved Pusa 1718 steam variety. Long grains, good disease resistance and clean cooking result.', 'white'),
  p('1718 Creamy Sella', 'Basmati', 'Creamy Sella', 'Creamy sella 1718 for buyers who want modern variety performance with parboiled firmness.', 'white'),
  p('Traditional Basmati Raw', 'Basmati', 'Raw', 'Classic traditional basmati valued for natural aroma and delicate soft texture. Speciality and fine-dining grade.', 'grain'),
  p('Traditional Basmati Sella', 'Basmati', 'White Sella', 'Parboiled traditional basmati. Retains aroma character with firmer, separate grains.', 'white'),

  // ——— PR / Non-basmati long grain ———
  p('PR 14 White Sella', 'Non-Basmati', 'White Sella', 'Long-grain non-basmati white sella. Firm, separate grains ideal for bulk institutional and export orders.', 'white'),
  p('PR 14 Steam', 'Non-Basmati', 'Steam', 'PR 14 steam rice — economical long grain with good cooking separation. Common in wholesale trade.', 'mixed'),
  p('PR 14 Golden Sella', 'Non-Basmati', 'Golden Sella', 'Golden sella PR 14. Strong grain integrity and light colour for high-volume catering.', 'golden'),
  p('PR 11 White Sella', 'Non-Basmati', 'White Sella', 'PR 11 white sella long grain. Reliable bulk option with firm texture after cooking.', 'white'),
  p('PR 11 Steam', 'Non-Basmati', 'Steam', 'Steam-processed PR 11. Soft yet separate grains at an accessible price point.', 'mixed'),

  // ——— Other popular ———
  p('Sugandha Steam', 'Non-Basmati', 'Steam', 'Fragrant long-grain non-basmati. Offers mild aroma closer to basmati at a more accessible level.', 'white'),
  p('Sugandha Sella', 'Non-Basmati', 'White Sella', 'Parboiled Sugandha. Firm grains with residual fragrance. Good for hotels and daily meals.', 'white'),
  p('Sharbati Steam', 'Non-Basmati', 'Steam', 'Slender long grain with mild aroma. Volume and presentation both count for catering buyers.', 'long'),
  p('Sharbati Sella', 'Non-Basmati', 'White Sella', 'Parboiled Sharbati. Consistent length and low stickiness for large-batch cooking.', 'white'),
  p('IR 64 Parboiled', 'Non-Basmati', 'Parboiled', 'Widely traded parboiled long grain that stays separate and holds up in large-batch cooking.', 'golden'),
  p('Sona Masoori Raw', 'Non-Basmati', 'Raw', 'Light medium-grain rice favoured in South Indian households and diaspora markets.', 'texture'),
  p('Sona Masoori Steam', 'Non-Basmati', 'Steam', 'Steam Sona Masoori — softer cooking medium grain for everyday meals and idli/pongal use.', 'white'),
  p('Swarna Parboiled', 'Non-Basmati', 'Parboiled', 'Short-to-medium grain staple, typically supplied as parboiled rice for public and bulk consumption.', 'mixed'),
  p('100% Broken Rice', 'Non-Basmati', 'Broken', 'Broken grains for food processing, flour and industrial uses, subject to current trade rules.', 'grain'),
];

export const bags = [
  ['Non-woven bag', '1, 5, 10 kg', 'Printed fabric bag with a premium retail look.'],
  ['BOPP laminated bag', '5, 10, 25 kg', 'Glossy, moisture-resistant and ideal for bright branding.'],
  ['PP woven bag', '25, 50 kg', 'Strong and economical for wholesale and container loading.'],
  ['Jute bag', '5, 25, 50 kg', 'Natural, breathable and traditional.'],
  ['Cotton bag', '1, 5, 10 kg', 'A soft reusable pack for gift and speciality ranges.'],
  ['Pouch pack', '1, 2, 5 kg', 'Sealed shelf-ready pouch for supermarkets.'],
  ['Jumbo bag', '1000 kg', 'Bulk bag for industrial and large-volume handling.'],
  ['Private label bag', 'As agreed', 'Your brand, artwork and language on the bag.'],
];

export const countries = [
  ['Saudi Arabia', 'Middle East'],
  ['UAE (Dubai)', 'Middle East'],
  ['United Kingdom', 'Europe'],
  ['United States', 'North America'],
  ['Malaysia', 'Asia'],
  ['Indonesia', 'Asia'],
  ['South Africa', 'Africa'],
  ['Tanzania', 'Africa'],
  ['Zimbabwe', 'Africa'],
];

// Placeholder rice / farming videos — replace with your own uploads later
export const videos = [
  {
    id: 'rice-fields',
    title: 'Paddy fields & harvest',
    desc: 'Indian rice cultivation and harvest scenes. Replace with your company video.',
    yt: 'https://www.youtube.com/embed/3X0k0bQ0n5A', // placeholder — user will replace
  },
  {
    id: 'rice-milling',
    title: 'Rice milling & processing',
    desc: 'From paddy to polished grain. Swap this embed with your facility footage.',
    yt: 'https://www.youtube.com/embed/JGwWNGJdvx8',
  },
  {
    id: 'basmati-quality',
    title: 'Basmati quality & grading',
    desc: 'Grain length, sorting and quality checks. Replace when your video is ready.',
    yt: 'https://www.youtube.com/embed/kJQP7kiw5Fk',
  },
  {
    id: 'export-loading',
    title: 'Packing & container loading',
    desc: 'Bags, marking and container stuffing for export. Your footage goes here later.',
    yt: 'https://www.youtube.com/embed/9bZkp7q19f0',
  },
];

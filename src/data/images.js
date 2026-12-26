const file = {
  hero: 'Leafy tree in green paddy fields.jpg',
  farm: 'Thanikkudam - Paddy farms.jpg',
  harvest: 'Farmers harvesting paddy.jpg',
  kerala: 'Paddy fields in Kerala, India.JPG',
  plough: 'Ploughing paddy field with oxen, Umaria district, MP, India.jpg',
  crop: 'Oryza sativa in Kadavoor.jpg',
  basmati: 'Basmati Rice India, raw.jpg',
  other: 'Khyma and Basmati rice.jpg',
  grain: 'Grano de arroz basmati integral, 2020-06-12, DD 01-11 FS.jpg',
};
export const img = Object.fromEntries(
  Object.entries(file).map(([k, f]) => [
    k,
    `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=1600`,
  ])
);
export const credits = Object.values(file).map((f) => [
  f,
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replaceAll(' ', '_'))}`,
]);

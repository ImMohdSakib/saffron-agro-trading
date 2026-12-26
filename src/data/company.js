const env = import.meta.env;

export const company = {
  email: env.VITE_EMAIL || 'tahirrao975873@gmail.com',
  phone: env.VITE_PHONE || '+91 90000 00000',
  whatsapp: env.VITE_WHATSAPP || '919758734337',
  address:
    env.VITE_ADDRESS ||
    'Ground Floor, 0 Abdul Sattar Building, Kunda Kalan, Saharanpur, Uttar Pradesh 247341',
  iec: 'AKEPT6560A',
  pan: 'AKEPT6560A',
  nature: 'Proprietorship',
  iecDate: '19/11/2021',
  signatory: 'Mohammad Tahir',
  firm: 'SAFFRON AGRO TRADING CO',
};

export const products = [
  {
    slug: 'premium-basmati',
    name: 'Premium Basmati Range',
    text: '1121, 1509, 1401, 1718 and traditional basmati in raw, steam, creamy sella and golden sella grades.',
  },
  {
    slug: 'long-grain-non-basmati',
    name: 'Long-Grain Non-Basmati',
    text: 'PR 14, PR 11, Sugandha, Sharbati and IR 64 in steam, white sella and golden sella for bulk trade.',
  },
];

export const staticPages = {
  about: [
    'About Us',
    'Saffron Agro Trading Co is focused on rice trading and wholesale supply from Saharanpur, Uttar Pradesh.',
    [
      ['Vision', 'To build lasting business relationships through dependable rice trading and quality-focused supply solutions.'],
      ['Mission', 'To serve business customers through professional communication, product-focused sourcing and reliable wholesale trading relationships.'],
      ['Our approach', 'We start with your requirements, then discuss products, specifications and terms.'],
      ['Registered office', 'Ground Floor, 0 Abdul Sattar Building, Kunda Kalan, Saharanpur, Uttar Pradesh 247341'],
    ],
  ],
  quality: [
    'Quality Assurance',
    'Quality begins with the grain. Agree these points before you order.',
    [
      ['Grain length and consistency', 'State the length and uniformity you expect.'],
      ['Broken percentage', 'Set the maximum acceptable share of broken grains.'],
      ['Moisture', 'Specify the moisture limit for your storage and use.'],
      ['Grading and inspection', 'Confirm grade, sampling and inspection needs.'],
      ['Documentation', 'Ask which documents are available for your order.'],
    ],
  ],
  sourcing: [
    'Sourcing & Supply',
    'How a bulk enquiry moves forward.',
    [
      ['1. Enquiry', 'You send your requirements.'],
      ['2. Review', 'We review them.'],
      ['3. Specifications', 'We discuss product details.'],
      ['4. Quotation', 'A quotation is shared.'],
      ['5. Terms', 'Business terms are finalised.'],
      ['6. Supply', 'Supply arrangements are coordinated.'],
    ],
  ],
  packaging: [
    'Packaging Solutions',
    'Tell us your packaging needs. Availability and sizes are confirmed per enquiry.',
    [
      ['Retail packs', 'Ask about consumer-size packaging.'],
      ['Wholesale bags', 'Ask about bags for trade supply.'],
      ['Bulk packaging', 'Discuss large-volume requirements.'],
      ['Custom and private label', 'Ask whether your design or brand can be accommodated.'],
    ],
  ],
  partnerships: [
    'Business Partnerships',
    'Grow your business with a trusted rice trading partner.',
    [
      ['Trade buyers', 'Wholesalers, distributors, retail chains and supermarkets.'],
      ['Food service', 'Hotels, restaurants and food businesses.'],
      ['Institutions', 'Institutional buyers, and importers or exporters where applicable.'],
    ],
  ],
  privacy: [
    'Privacy Policy',
    'Draft for legal review.',
    [
      ['What we collect', 'The details you enter in the enquiry form.'],
      ['Use', 'To respond to your enquiry and keep related records.'],
      ['Your choices', 'Contact us to ask for correction or deletion.'],
    ],
  ],
  terms: [
    'Terms & Conditions',
    'Draft for legal review.',
    [
      ['Information', 'Website content is general and is not an offer to sell.'],
      ['Orders', 'Specifications, prices and supply terms apply only when agreed in writing.'],
    ],
  ],
};

export const site = {
  name: 'Hebron Investments Ltd',
  shortName: 'Hebron',
  tagline: 'Turning dreams into reality',
  founded: 2002,
  phone: '+256 772 422 359',
  phoneHref: 'tel:+256772422359',
  whatsapp: '256772422359',
  email: 'info@hebron.ug',
  address: {
    lines: ['Plot 433 Jinja Road', 'Kazinga, Bweyogerere', 'Kira Division, Wakiso District'],
    postal: 'P.O. Box 40053, Kampala, Uganda',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Plot+433+Jinja+Road+Kazinga+Bweyogerere+Uganda',
  },
  registrations: [
    { body: 'Registrar of Companies', ref: 'No. 53835 · 10 June 2002' },
    { body: 'PPDA provider registration', ref: 'PRV/WRKS/24010802/JAN/24' },
    { body: 'UNABCEC membership', ref: 'UNAB/14/09/BC/419' },
  ],
  turnover: [
    { year: 2021, ugx: 25_136_628_972 },
    { year: 2022, ugx: 28_153_024_449 },
    { year: 2023, ugx: 32_375_978_116 },
  ],
};

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: '/projects/', label: 'Projects' },
  { href: '/capacity/', label: 'Plant & capacity' },
  { href: '/contact/', label: 'Contact' },
];

export const clients = [
  'The Judiciary of Uganda',
  'Office of the DPP',
  'Kampala Capital City Authority',
  'FAO',
  'UNOPS',
  'Save the Children',
  'Norwegian Refugee Council',
  'Hima Cement',
  'Church of Uganda',
  'Greenhill Academy',
  'PEAS Uganda',
  'Busitema University',
];

export const whatsappLink = (text = '') =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const ugxBn = (n: number) => `UGX ${(n / 1e9).toFixed(1)}bn`;

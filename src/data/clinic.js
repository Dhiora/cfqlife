// ─────────────────────────────────────────────────────────────
//  CLINIC DETAILS — fill these in. Anything still in [brackets]
//  is a placeholder and is shown on the site as-is.
// ─────────────────────────────────────────────────────────────

export const clinic = {
  name: 'CFQ Life',
  fullName: 'CFQ Life — Center for Quality Life',
  tagline: 'Center for Quality Life',
  city: 'Hyderabad',
  // Neighbourhood, used in page titles and search results ("… in Banjara Hills")
  area: 'Banjara Hills',
  state: 'Telangana',
  postalCode: '500034',

  // The website's real address (no trailing slash). Used for search engines,
  // link previews and the sitemap — must match the live domain exactly.
  website: 'https://cfqlife.com',

  address: [
    'Quinn House, Quinn Apartment',
    'Road No. 2, Sagar Society, Sri Nagar Colony',
    'Aurora Colony, Banjara Hills',
    'Hyderabad, Telangana 500034',
  ],

  // Shown on the site
  phone: '+91 86889 32150',
  // Used for click-to-call
  phoneHref: 'tel:+918688932150',

  // WhatsApp number, digits only with country code, e.g. '919876543210'.
  // When set, booking & contact forms send the request to WhatsApp and a
  // floating WhatsApp button appears. Leave '' to disable.
  whatsapp: '917207717116',
  whatsappDisplay: '+91 72077 17116', // WhatsApp Business
  // Message pre-filled when someone taps the WhatsApp button
  whatsappGreeting: 'Hi CFQ Life, I would like to know more about your therapies.',

  email: 'info@cfqlife.com',

  hours: [
    { days: 'Monday – Saturday', time: '9:00 AM – 6:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],

  // Map shown on the Home and Contact pages (pinned to the clinic's coordinates)
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Centre+for+Quality+Life,+Banjara+Hills,+Hyderabad&ll=17.4279481,78.4333083&z=17&hl=en&output=embed',
  // "Get directions" link — opens the clinic's Google Business Profile
  mapLink: 'https://maps.google.com/?cid=12601842054387140472',

  // Google Business Profile (from https://maps.app.goo.gl/se9KQA4iSaJCbfHu8)
  googleProfileName: 'Centre for Quality Life',
  geo: { latitude: 17.4279481, longitude: 78.4333083 },

  team: [
    {
      name: '[Team member name]',
      role: '[Role, e.g. Founder]',
      credentials: '[Qualifications / experience]',
      image: '/images/team/team-1.jpg',
    },
    {
      name: '[Team member name]',
      role: '[Role, e.g. Therapy Lead]',
      credentials: '[Qualifications / experience]',
      image: '/images/team/team-2.jpg',
    },
    {
      name: '[Team member name]',
      role: '[Therapy Lead / Nurse]',
      credentials: '[Qualifications]',
      image: '/images/team/team-3.jpg',
    },
  ],
}

export const isPlaceholder = (value) =>
  !value || String(value).trim().startsWith('[')

// Therapies offered at CFQ Life.
// `duration: null` shows as "Ask our team".
// Images: put a photo at public/images/therapies/<slug>.jpg

export const categories = [
  {
    id: 'oxygen-ozone',
    label: 'Oxygen, Ozone & Hydrogen',
    description: 'Pressurised oxygen, medical ozone and molecular hydrogen therapies.',
  },
  {
    id: 'iv-injections',
    label: 'IV & Injections',
    description: 'IV vitamin C and glutathione, and vitamin B12 and D injections.',
  },
  {
    id: 'recovery-wellness',
    label: 'Recovery & Wellness',
    description: 'Cold, heat and traditional massage therapies.',
  },
]

export const therapies = [
  {
    slug: 'hyperbaric-oxygen-therapy',
    name: 'Hyperbaric Oxygen Therapy',
    shortName: 'HBOT',
    category: 'oxygen-ozone',
    icon: 'air',
    duration: '90 min',
    summary:
      'Rest inside a pressurised chamber while breathing concentrated oxygen, increasing the oxygen carried in your blood.',
    overview: [
      'During Hyperbaric Oxygen Therapy (HBOT) you rest inside a chamber that is gently pressurised above normal atmospheric pressure while breathing concentrated oxygen. Under pressure, more oxygen dissolves into the blood plasma and reaches the body’s tissues.',
      'Before your first HBOT session, our team reviews your health history to check the therapy is suitable for you and agrees the number and frequency of sessions with you. We also offer paediatric sessions, with a parent present.',
    ],
    expect: [
      'Change into comfortable cotton clothing and remove electronics, metal and flammable items.',
      'Settle into the chamber. Pressure rises slowly and you may feel fullness in your ears, like when a plane lands.',
      'Relax, rest or listen to music while breathing oxygen for the session.',
      'Pressure is lowered gradually at the end and you can return to normal activity straight away.',
    ],
    suitedFor: [
      'General wellness and recovery programmes',
      'Recovery after physical exertion',
      'Children with autism (paediatric sessions)',
    ],
    notSuitedFor: [
      'Untreated collapsed lung (pneumothorax)',
      'Recent ear or sinus surgery, or a severe cold or congestion',
      'Certain medicines, including some chemotherapy drugs',
      'Severe claustrophobia',
      'Pregnancy — check with your own doctor first',
    ],
    options: [
      { name: 'HBOT — General Wellness', duration: '90 min' },
      { name: 'HBOT — Paediatric (Autism support)', duration: '90 min' },
    ],
  },
  {
    slug: 'molecular-hydrogen-h2-inhalation',
    name: 'Molecular Hydrogen / H2 Inhalation',
    shortName: 'H2 Inhalation',
    category: 'oxygen-ozone',
    icon: 'air',
    duration: '30–60 min',
    summary:
      'Breathe a gentle stream of molecular hydrogen (H2) gas through a nasal cannula or mask as part of a wellness session.',
    overview: [
      'Molecular hydrogen inhalation delivers hydrogen gas (H2) through a nasal cannula or soft mask while you sit comfortably and breathe normally. Sessions are quiet and supervised, and the flow rate and length are chosen for each person.',
      'Before your first session, our team reviews your health history to check the therapy is suitable for you. H2 inhalation can also be paired with certain IV sessions when that is part of your plan.',
    ],
    expect: [
      'Settle into a recliner or chair in a quiet treatment area.',
      'A nasal cannula or soft mask is fitted and hydrogen flow is started at a comfortable rate.',
      'Rest, read or listen to music while you breathe normally for 30 or 60 minutes.',
      'Most people return to normal activity straight afterwards.',
    ],
    suitedFor: [
      'General wellness and recovery programmes',
      'Anyone looking for a calm, non-invasive gas therapy session',
      'People combining H2 with IV nutrient support where recommended',
    ],
    notSuitedFor: [
      'Acute respiratory infection or severe breathing difficulty',
      'Inability to sit comfortably for the session length',
      'Any condition your doctor advises against for gas inhalation therapies',
      'Pregnancy — check with your own doctor first',
    ],
    options: [
      { name: 'H2 Inhalation', duration: '30 min' },
      { name: 'H2 Inhalation', duration: '60 min' },
      { name: 'H2 + Vitamin C', duration: null },
    ],
  },
  {
    slug: 'cryotherapy',
    name: 'Cryotherapy',
    shortName: 'Cryotherapy',
    category: 'recovery-wellness',
    icon: 'ac_unit',
    duration: '3 min',
    summary:
      'A short, supervised exposure to very cold, dry air inside a cryo chamber, used as part of a recovery routine.',
    overview: [
      'Whole Body Cryotherapy exposes the body to very cold, dry air for a few minutes inside a cryo chamber. The brief cold triggers the body’s natural response to cold, and many people use it as part of their recovery and wellness routine.',
      'A team member stays with you for the whole session and it can be stopped at any time.',
    ],
    expect: [
      'Change into dry clothing, with gloves, socks and footwear provided to protect hands and feet.',
      'Step into the chamber for a short exposure, typically two to three minutes.',
      'A team member stays with you and talks you through the session.',
      'Warm up naturally afterwards — most people feel refreshed and alert.',
    ],
    suitedFor: [
      'Recovery after exercise or training',
      'Athletes and active people',
      'Anyone wanting a quick, invigorating wellness session',
    ],
    notSuitedFor: [
      'Uncontrolled high blood pressure or heart conditions',
      'Raynaud’s syndrome or cold allergy',
      'Recent heart attack or stroke',
      'Pregnancy',
      'Open wounds or acute infection',
    ],
    options: [{ name: 'Cryotherapy', duration: '3 min' }],
  },
  {
    slug: 'far-infrared-therapy',
    name: 'Far Infrared Therapy',
    shortName: 'Far Infrared',
    category: 'recovery-wellness',
    icon: 'light_mode',
    duration: '15 min',
    summary:
      'Infrared light warms the body directly, giving a deep, comfortable heat at a lower air temperature than a sauna.',
    overview: [
      'Far infrared therapy uses infrared light to warm the body directly, rather than heating the surrounding air as a traditional sauna does. This gives a deep, comfortable warmth at a lower air temperature.',
      'Many people find far infrared sessions deeply relaxing and use them to unwind and support recovery.',
    ],
    expect: [
      'Change and settle into the far infrared unit.',
      'Warmth builds gradually and you will begin to sweat after a few minutes.',
      'Drink water before and after your session.',
      'Rest and cool down briefly before leaving.',
    ],
    suitedFor: [
      'Relaxation and stress relief',
      'Muscle stiffness and recovery',
      'Regular wellness routines',
    ],
    notSuitedFor: [
      'Pregnancy',
      'Fever or acute illness',
      'Heart conditions or low blood pressure — check with your own doctor first',
      'Heat sensitivity',
      'Implanted electronic devices',
    ],
    options: [{ name: 'Far Infrared session', duration: '15 min' }],
  },
  {
    slug: 'ozone-sauna-therapy',
    name: 'Ozone & Sauna Therapy',
    shortName: 'Ozone Sauna',
    category: 'oxygen-ozone',
    icon: 'hot_tub',
    duration: '15 min',
    summary:
      'Sit in a warm cabinet with your head outside while steam opens the pores and ozone contacts the skin.',
    overview: [
      'In an ozone sauna you sit inside a cabinet with your head outside. Warm steam opens the pores while a controlled oxygen–ozone mixture fills the cabinet and comes into contact with the skin.',
      'Because your head stays outside the cabinet, you do not breathe in the ozone.',
    ],
    expect: [
      'Change and sit comfortably in the cabinet; a towel seals around your neck.',
      'Heat and steam build gently, and ozone is introduced into the cabinet.',
      'A team member checks on you throughout.',
      'Shower, rehydrate and rest afterwards.',
    ],
    suitedFor: [
      'Relaxation and general wellness',
      'Skin care routines',
      'People who enjoy heat-based therapies',
    ],
    notSuitedFor: [
      'G6PD deficiency',
      'Heart conditions or low blood pressure',
      'Fever or acute illness',
      'Heat sensitivity',
      'Pregnancy',
    ],
    options: [
      { name: 'Ozone Sauna', duration: '15 min' },
    ],
  },
  {
    slug: 'ozone-bagging',
    name: 'Ozone Bagging',
    shortName: 'Ozone Bagging',
    category: 'oxygen-ozone',
    icon: 'bubble_chart',
    duration: '30 min',
    summary:
      'The scalp, a hand or a leg is enclosed in a sealed single-use bag filled with a medical oxygen–ozone mixture.',
    overview: [
      'In ozone bagging, the area being treated — the scalp, a hand or a leg — is enclosed in a sealed, single-use bag. The bag is filled with a precise mixture of medical-grade oxygen and ozone from a medical ozone generator, which stays in contact with the skin for the session.',
      'Ozone is never inhaled. The concentration is chosen for each person.',
    ],
    expect: [
      'Our team checks for anything that would make ozone unsuitable for you.',
      'The skin is lightly moistened and the area is sealed in a single-use bag.',
      'The bag is filled with the oxygen–ozone mixture and you rest for about 30 minutes.',
      'Most people return to normal activities immediately afterwards.',
    ],
    suitedFor: [
      'General wellness programmes',
      'Skin and scalp care',
      'Circulation support for arms and legs',
    ],
    notSuitedFor: [
      'G6PD deficiency',
      'Uncontrolled overactive thyroid',
      'Bleeding disorders',
      'Recent heart attack',
      'Pregnancy',
    ],
    options: [
      { name: 'Scalp Bagging', duration: '30 min', note: 'Includes single-use bag' },
      { name: 'Hand Bagging', duration: '30 min', note: 'Includes single-use bag' },
      { name: 'Leg Bagging', duration: '30 min', note: 'Includes single-use bag' },
    ],
  },
  {
    slug: 'ozone-cupping',
    name: 'Ozone Cupping',
    shortName: 'Ozone Cupping',
    category: 'oxygen-ozone',
    icon: 'radio_button_checked',
    duration: '15 min',
    summary:
      'Special cupping attachments deliver a medical oxygen–ozone mixture to small areas of the face or jaw.',
    overview: [
      'Ozone cupping uses special cup attachments placed on the skin. The oxygen–ozone mixture flows through the cup and is held against a small, targeted area, such as the face or jaw, then drawn safely away.',
      'Ozone is never inhaled. A gentler, shorter version is available for children.',
    ],
    expect: [
      'Our team checks for anything that would make ozone unsuitable for you.',
      'Cup attachments are placed on the area being treated.',
      'You may feel light suction and a cool sensation for 15 to 30 minutes.',
      'Most people return to normal activities immediately afterwards.',
    ],
    suitedFor: [
      'Facial skin care',
      'Jaw area support',
      'Children (shorter kids’ sessions, with a parent present)',
    ],
    notSuitedFor: [
      'G6PD deficiency',
      'Uncontrolled overactive thyroid',
      'Bleeding disorders',
      'Recent heart attack',
      'Pregnancy',
    ],
    options: [
      { name: 'Face O3 Cupping', duration: '15 min' },
      { name: 'Face O3 Cupping — Kids', duration: '15 min' },
      { name: 'O3 Jaw Cupping', duration: '15 min' },
    ],
  },
  {
    slug: 'ozone-funneling',
    name: 'Ozone Funneling',
    shortName: 'Ozone Funneling',
    category: 'oxygen-ozone',
    icon: 'filter_alt',
    duration: '15 min',
    summary:
      'A short session where a medical oxygen–ozone mixture is delivered to a small area through a funnel attachment.',
    overview: [
      'In ozone funneling, a funnel attachment directs a gentle flow of the medical oxygen–ozone mixture to a small area, such as around the ear. Sessions are short and the flow is kept low and comfortable.',
      'Ozone is never inhaled. The method and concentration are chosen for each person.',
    ],
    expect: [
      'Our team checks for anything that would make ozone unsuitable for you.',
      'The funnel attachment is positioned over the area being treated.',
      'You rest for about 15 minutes while the mixture flows gently.',
      'Most people return to normal activities immediately afterwards.',
    ],
    suitedFor: [
      'General wellness programmes',
      'A short session alongside other ozone therapies',
    ],
    notSuitedFor: [
      'G6PD deficiency',
      'Uncontrolled overactive thyroid',
      'Bleeding disorders',
      'Recent heart attack',
      'Pregnancy',
    ],
    options: [{ name: 'O3 Funneling', duration: '15 min' }],
  },
  {
    slug: 'iv-vitamin-c',
    name: 'IV Vitamin C',
    shortName: 'IV Vitamin C',
    category: 'iv-injections',
    icon: 'water_drop',
    duration: '60 min',
    summary:
      'High-dose vitamin C delivered directly into the bloodstream by drip, with the dose chosen for each person.',
    overview: [
      'IV Vitamin C delivers vitamin C directly into the bloodstream through a drip, bypassing the digestive system. This allows higher levels than are possible by mouth. The dose is chosen for each person.',
      'High-dose Vitamin C needs a G6PD blood test before your first infusion.',
    ],
    expect: [
      'Health history review and a G6PD blood test before your first infusion.',
      'Settle into a recliner in the infusion lounge.',
      'A nurse places a small IV line; the drip runs for about 60 minutes.',
      'Most people return to their day straight afterwards.',
    ],
    suitedFor: [
      'Nutrient support and general wellness',
      'Immune support',
      'Fatigue and recovery support',
    ],
    notSuitedFor: [
      'G6PD deficiency',
      'Kidney disease or a history of kidney stones',
      'Heart failure or fluid restriction',
      'Allergy to any ingredient',
    ],
    options: [
      { name: 'Vitamin C 12.5 g', duration: '60 min' },
      { name: 'Vitamin C 25 g', duration: '60 min' },
      { name: 'Vitamin C 12.5 g + B12', duration: '60 min' },
      { name: 'Vitamin C 25 g + D3', duration: '60 min' },
    ],
  },
  {
    slug: 'ozonated-iv-saline',
    name: 'Ozonated IV Saline',
    shortName: 'Ozonated Saline',
    category: 'iv-injections',
    // Uses the IV Vitamin C photo (public/images/therapies/iv-vitamin-c.jpg)
    imageSlug: 'iv-vitamin-c',
    icon: 'water_drop',
    duration: '45–60 min',
    summary:
      'Sterile saline enriched with a medical oxygen–ozone mixture, given slowly by IV drip.',
    overview: [
      'In ozonated IV saline therapy, sterile normal saline is enriched with a precise mixture of medical-grade oxygen and ozone from a medical ozone generator. The ozonated saline is then given slowly through an intravenous drip.',
      'Ozone is never inhaled. Our team reviews your health history first, including a G6PD blood test, and agrees the dose and number of sessions with you.',
    ],
    expect: [
      'Health history review and a G6PD blood test before your first session.',
      'Settle into a recliner in the infusion lounge.',
      'A nurse places a small IV line and the ozonated saline drips in slowly over 45 to 60 minutes.',
      'Most people return to their day straight afterwards.',
    ],
    suitedFor: [
      'General wellness programmes',
      'People already using other ozone therapies',
      'Recovery support',
    ],
    notSuitedFor: [
      'G6PD deficiency',
      'Uncontrolled overactive thyroid',
      'Bleeding disorders or blood-thinning medication',
      'Recent heart attack',
      'Pregnancy',
    ],
    options: [{ name: 'Ozonated IV saline drip', duration: '45–60 min' }],
  },
  {
    slug: 'iv-glutathione',
    name: 'IV Glutathione',
    shortName: 'IV Glutathione',
    category: 'iv-injections',
    icon: 'science',
    duration: '30 min',
    summary:
      'Glutathione, an antioxidant the body makes naturally, given directly into the bloodstream by IV.',
    overview: [
      'Glutathione is an antioxidant made naturally by the body. With IV Glutathione it is given directly into the bloodstream, so it does not depend on absorption through the digestive system.',
      'Our team reviews your health history before your first session and agrees the number of sessions with you.',
    ],
    expect: [
      'Health history review before your first session.',
      'Settle into a recliner in the infusion lounge.',
      'A nurse places a small IV line; the session takes about 30 minutes.',
      'Most people return to their day straight afterwards.',
    ],
    suitedFor: [
      'Antioxidant support and general wellness',
      'Skin care routines',
      'Recovery support',
    ],
    notSuitedFor: [
      'Allergy to glutathione or any ingredient',
      'Pregnancy or breastfeeding — check with your own doctor first',
      'Asthma — check with your own doctor first',
    ],
    options: [{ name: 'Glutathione IV', duration: '30 min' }],
  },
  {
    slug: 'vitamin-b12-injection',
    name: 'IM Vitamin B12 Injection',
    shortName: 'Vitamin B12',
    category: 'iv-injections',
    icon: 'vaccines',
    duration: null,
    summary:
      'A quick intramuscular injection of vitamin B12, which the body needs for energy and healthy nerves and blood.',
    overview: [
      'Vitamin B12 helps the body make red blood cells and keep nerves healthy. An intramuscular (IM) injection delivers it straight into a muscle, usually the upper arm, so it does not depend on absorption from food.',
      'It takes only a few minutes and can be combined with other therapies on the same visit.',
    ],
    expect: [
      'Health history review, and blood tests where needed.',
      'The injection site, usually the upper arm, is cleaned.',
      'A quick injection into the muscle — you may feel a brief sting.',
      'Return to your day straight away.',
    ],
    suitedFor: [
      'Low vitamin B12 levels',
      'Vegetarian or vegan diets',
      'Fatigue and energy support',
    ],
    notSuitedFor: [
      'Allergy to vitamin B12 (cobalamin) or cobalt',
      'Leber’s disease',
    ],
    options: [{ name: 'Vitamin B12 injection (IM)', duration: null }],
  },
  {
    slug: 'vitamin-d-injection',
    name: 'IM Vitamin D Injection',
    shortName: 'Vitamin D',
    category: 'iv-injections',
    icon: 'wb_sunny',
    duration: null,
    summary:
      'A quick intramuscular injection of vitamin D3, which supports healthy bones, muscles and immunity.',
    overview: [
      'Vitamin D supports healthy bones, muscles and immunity, and many people have low levels. An intramuscular (IM) injection of vitamin D3 delivers a dose straight into a muscle.',
      'We usually check your vitamin D level first so the dose suits you.',
    ],
    expect: [
      'Health history review and a vitamin D blood test where needed.',
      'The injection site is cleaned.',
      'A quick injection into the muscle — you may feel a brief sting.',
      'Return to your day straight away.',
    ],
    suitedFor: [
      'Low vitamin D levels',
      'Limited sun exposure',
      'Bone and muscle health support',
    ],
    notSuitedFor: [
      'High calcium levels',
      'Kidney stones or kidney disease',
      'Sarcoidosis',
      'Allergy to any ingredient',
    ],
    options: [{ name: 'Vitamin D3 injection (IM)', duration: null }],
  },
  {
    slug: 'kansa-therapy',
    name: 'Kansa Therapy',
    shortName: 'Kansa',
    category: 'recovery-wellness',
    icon: 'spa',
    duration: null,
    summary:
      'A traditional Ayurvedic massage using a kansa (bronze) wand or bowl and warm oil or ghee, usually on the feet.',
    overview: [
      'Kansa therapy is a traditional Ayurvedic massage. The therapist uses a wand or bowl made of kansa — a bronze alloy — with warm oil or ghee, working in gentle, rhythmic strokes, most often on the soles of the feet.',
      'Many people find it deeply calming and use it to relax and unwind.',
    ],
    expect: [
      'Sit or lie back comfortably.',
      'Warm oil or ghee is applied to the feet.',
      'The therapist massages with the kansa wand or bowl in slow, rhythmic strokes.',
      'Rest for a few minutes before you leave.',
    ],
    suitedFor: [
      'Relaxation and stress relief',
      'Tired feet and legs',
      'Better rest and wind-down routines',
    ],
    notSuitedFor: [
      'Open wounds, cuts or skin infection on the feet',
      'Fever or acute illness',
      'Allergy to the oil used — tell us before your session',
    ],
    options: [{ name: 'Kansa session', duration: null }],
  },
]

// A therapy can reuse another therapy's photo by setting `imageSlug`.
export const therapyImage = (slug) =>
  `/images/therapies/${getTherapy(slug)?.imageSlug ?? slug}.jpg`

export const getTherapy = (slug) => therapies.find((t) => t.slug === slug)

export const therapiesByCategory = (categoryId) =>
  therapies.filter((t) => t.category === categoryId)

export const categoryLabel = (categoryId) =>
  categories.find((c) => c.id === categoryId)?.label ?? ''

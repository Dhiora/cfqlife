// Blog articles. Add new posts to the top of this list.
// Cover images: public/images/blog/<slug>.jpg

export const posts = [
  {
    slug: 'first-hbot-session-what-to-expect',
    title: 'Your first HBOT session: what to expect',
    excerpt:
      'From booking to the gentle pressure changes in the chamber, here is a step-by-step guide to your first hyperbaric oxygen session.',
    category: 'Hyperbaric Oxygen',
    readTime: '4 min read',
    therapy: 'hyperbaric-oxygen-therapy',
    sections: [
      {
        body: [
          'If you are new to Hyperbaric Oxygen Therapy (HBOT), it is natural to wonder what the chamber will feel like. The good news is that for most people a session is calm and comfortable — many rest, read or listen to music.',
        ],
      },
      {
        heading: 'Before your first session',
        body: [
          'Before your first session, our team reviews your health history and medicines and checks for anything that would make HBOT unsuitable, such as a recent ear operation, a severe cold or certain lung conditions.',
          'On the day, wear loose cotton clothing and avoid perfumes, lotions and hair products. Phones, watches and other electronics stay outside the chamber.',
        ],
      },
      {
        heading: 'Inside the chamber',
        body: [
          'Once you are settled, the chamber is pressurised slowly. You may feel fullness in your ears, similar to a plane landing. Swallowing, yawning or gently pinching your nose and blowing helps equalise the pressure — our team will show you how.',
          'When the target pressure is reached you simply relax and breathe oxygen for the rest of the session. At the end, pressure is reduced gradually.',
        ],
      },
      {
        heading: 'Afterwards',
        body: [
          'Most people go straight back to their normal day. Some feel relaxed or a little tired. Our team will agree the number and frequency of sessions with you and review your progress along the way.',
        ],
      },
    ],
  },
  {
    slug: 'iv-therapy-questions-to-ask',
    title: 'Is IV therapy right for you? Five questions to ask first',
    excerpt:
      'IV vitamin therapy is popular, but it is still a medical procedure. These are the questions worth asking before your first drip.',
    category: 'IV Therapy',
    readTime: '5 min read',
    therapy: 'iv-vitamin-c',
    sections: [
      {
        body: [
          'Intravenous (IV) therapy delivers vitamins and antioxidants straight into the bloodstream. Because it bypasses the digestive system, it should always be planned carefully with trained staff. Here are five questions to ask before you start.',
        ],
      },
      {
        heading: '1. Will my health be reviewed first?',
        body: [
          'At CFQ Life the answer is always yes. Our team checks your medicines, health conditions and allergies before choosing a formula. If you have kidney or heart problems, check with your own doctor first.',
        ],
      },
      {
        heading: '2. Do I need any blood tests?',
        body: [
          'For high-dose Vitamin C, a G6PD test is essential, because people with G6PD deficiency should not receive it. Other tests may be suggested depending on your history.',
        ],
      },
      {
        heading: '3. Which formula, and why?',
        body: [
          'We offer IV Vitamin C and IV Glutathione. Ask what each one is for, which dose is suggested and why it was chosen for you.',
        ],
      },
      {
        heading: '4. How long does it take?',
        body: [
          'Glutathione takes about 30 minutes and Vitamin C about 60 minutes. Vitamin B12 and D3 can also be given as quick intramuscular injections.',
        ],
      },
      {
        heading: '5. How many sessions, and how will we review them?',
        body: [
          'Some people have a single infusion; others follow a short course. A good plan includes a point at which you review how you are doing with our team.',
        ],
      },
    ],
  },
  {
    slug: 'ozone-therapy-methods-explained',
    title: 'Ozone therapy methods explained',
    excerpt:
      'Bagging, cupping, funneling and ozone sauna — a simple guide to the different ways medical ozone is used at our clinic.',
    category: 'Ozone Therapy',
    readTime: '4 min read',
    therapy: 'ozone-bagging',
    sections: [
      {
        body: [
          'Medical ozone therapy uses a precise mixture of medical-grade oxygen and ozone. There are several ways to use it, and the right one depends on your goals and health. Ozone is never inhaled.',
        ],
      },
      {
        heading: 'Bagging',
        body: [
          'The scalp, a hand or a leg is enclosed in a single-use bag filled with the oxygen–ozone mixture, which contacts the skin for about 30 minutes.',
        ],
      },
      {
        heading: 'Face and jaw cupping',
        body: [
          'Special cupping attachments deliver ozone to small areas of the face or jaw. Sessions are short — 15 to 30 minutes — and there is a gentler version for children.',
        ],
      },
      {
        heading: 'Funneling',
        body: [
          'A funnel attachment directs a gentle flow of the mixture to a small area, such as around the ear. Sessions take about 15 minutes.',
        ],
      },
      {
        heading: 'Ozone sauna',
        body: [
          'You sit in a warm cabinet with your head outside while steam and ozone surround the body. Sessions last around 30 minutes.',
          'Whatever the method, your first step is a health review to confirm ozone is suitable for you — for example, it is not used in people with G6PD deficiency.',
        ],
      },
    ],
  },
]

export const blogImage = (slug) => `/images/blog/${slug}.jpg`

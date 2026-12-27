export type Lang = 'en' | 'ru'

export interface TimelineItem {
  index: string
  title: string
  subtitle: string
  description: string
  tags: string[]
}

export interface ProjectItem {
  id: 'groovetags' | 'light-of-israel' | 'yofi3d' | 'safari-online'
  index: string
  title: string
  tagline: string
  url: string
  displayUrl: string
  inDevelopment?: boolean
  accent: string
  accentSoft: string
  shortDescription: string
  focus: string[]
  tags: string[]
  caseStudy: {
    overview: string
    problem: string
    approach: string
    highlights: string[]
    role: string
    statusLabel: string
  }
}

export interface ThinkingItem {
  id: string
  index: string
  title: string
  summary: string
  editorial: string
  principle: string
  tags: string[]
}

export interface SiteCopy {
  meta: {
    title: string
    description: string
  }
  nav: {
    about: string
    philosophy: string
    projects: string
    thinking: string
    contact: string
    cta: string
    menuOpen: string
    menuClose: string
  }
  loader: {
    tagline: string
    status: string
  }
  hero: {
    eyebrow: string
    name: string
    headlineLine1: string
    headlineLine2: string
    subtitle: string
    supporting: string
    orbitKeywords: [string, string, string, string, string]
    bottomTags: string[]
    ctaPrimary: string
    ctaSecondary: string
    scrollHint: string
    globeHint: string
    globeOrigin: string
  }
  about: {
    eyebrow: string
    headline: string
    paragraphs: string[]
    pillarLabel: string
    portraitBadge: string
    portraitNote: string
    timelineTitle: string
    timeline: TimelineItem[]
  }
  philosophy: {
    eyebrow: string
    attribution: string
    lines: string[]
    hebrewLines: string[]
    reflection: string
  }
  projects: {
    eyebrow: string
    headline: string
    subtitle: string
    projectPrefix: string
    roleLabel: string
    visitLabel: string
    previewDomainLabel: string
    caseStudyLabel: string
    closeLabel: string
    focusLabel: string
    overviewLabel: string
    problemLabel: string
    approachLabel: string
    highlightsLabel: string
    items: ProjectItem[]
  }
  thinking: {
    eyebrow: string
    headline: string
    subtitle: string
    principleLabel: string
    items: ThinkingItem[]
  }
  contact: {
    eyebrow: string
    headline: string
    text: string
    contactBtn: string
    whatsappBtn: string
    linkedinBtn: string
    githubBtn: string
    locationLabel: string
    emailNote: string
    drawer: {
      title: string
      subtitle: string
      nameLabel: string
      namePlaceholder: string
      topicLabel: string
      topics: string[]
      messageLabel: string
      messagePlaceholder: string
      draftLabel: string
      openWhatsappBtn: string
      copyBtn: string
      copiedBtn: string
      openLinkedinBtn: string
      disclaimer: string
    }
  }
  closing: {
    eyebrow: string
    headline: string
    subline: string
    backToTop: string
  }
  footer: {
    rights: string
    location: string
    positioning: string
  }
}

export const VERIFIED_LINKS = {
  whatsapp: 'https://wa.me/972534729484',
  phoneDisplay: '+972 53-472-9484',
  linkedin: 'https://www.linkedin.com/in/tsurev-dan-analyst',
  github: 'https://github.com/TsurevD',
  groovetags: 'https://gtags.link/',
  lightOfIsrael: 'https://lightofisrael.world',
  yofi3d: 'https://tsurevd.github.io/yofi3d-site/',
  safariOnline: 'https://safari.online',
} as const

export const SITE_COPY: Record<Lang, SiteCopy> = {
  en: {
    meta: {
      title: 'Dan Tsurev — Product Builder, Data & Projects',
      description:
        'Dan Tsurev — aspiring entrepreneur and product builder in Tel Aviv working across data analytics, marketing tools, interactive 3D, and AI.',
    },
    nav: {
      about: 'About',
      philosophy: 'Philosophy',
      projects: 'Projects',
      thinking: 'Notes',
      contact: 'Contact',
      cta: 'Get in touch',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    loader: {
      tagline: 'Tel Aviv · Data · Products · AI',
      status: 'Loading portfolio',
    },
    hero: {
      eyebrow: 'Tel Aviv, Israel',
      name: 'Dan Tsurev',
      headlineLine1: "I don't just follow ideas.",
      headlineLine2: 'I build them.',
      subtitle: 'Aspiring entrepreneur, product builder, and data analyst.',
      supporting:
        'Based in Israel. I started in web and marketing analytics, and today I design and build practical projects—from link attribution and interactive 3D worlds to custom 3D-printed objects.',
      orbitKeywords: ['BUSINESS', 'IDEAS', 'AI', 'DATA', 'GROWTH'],
      bottomTags: ['SQL & PYTHON', 'PRODUCT ANALYTICS', 'WEB & 3D', 'MARKETING TECH', 'AI WORKFLOWS'],
      ctaPrimary: 'See my projects',
      ctaSecondary: 'Say hello',
      scrollHint: 'Scroll',
      globeHint: 'Drag globe to spin',
      globeOrigin: 'TLV 32.08°N 34.78°E',
    },
    about: {
      eyebrow: '01 — About',
      headline: 'Turning raw ideas into working things.',
      paragraphs: [
        "I'm a beginning entrepreneur in Israel with a background in data and marketing analytics. Since 2020 I've worked with SQL, Python, cohort/RFM analysis, and BI dashboards to answer practical business questions.",
        'Over time, analyzing products made me want to build my own. I like taking an idea from a blank page to something a person can actually open, scan, click, or hold in their hands.',
        "I'm still early on the founder path—learning in public, testing small bets, and building useful tools without pretending to have all the answers.",
      ],
      pillarLabel: 'Data Analytics · Marketing Tech · Web & 3D Products · 3D Printing · AI',
      portraitBadge: 'Tel Aviv, Israel',
      portraitNote: 'Data analyst by training, product builder by habit.',
      timelineTitle: 'What I work with',
      timeline: [
        {
          index: '01',
          title: 'Marketing & Attribution',
          subtitle: 'Where I started',
          description:
            'Email campaign analysis, UTM structure, QR/NFC touchpoints, and understanding how people actually find and use a product.',
          tags: ['UTM & Attribution', 'Campaign Analytics', 'Growth'],
        },
        {
          index: '02',
          title: 'Data & Analytics',
          subtitle: 'Core craft since 2020',
          description:
            'SQL, Python (pandas), cohort retention, RFM segmentation, and clear dashboards in Looker, Power BI, and Tableau.',
          tags: ['SQL', 'Python', 'Looker · Power BI · Tableau'],
        },
        {
          index: '03',
          title: 'Web, 3D & Physical Products',
          subtitle: 'Hands-on building',
          description:
            'Writing TypeScript, React, and Three.js apps, wiring backends, and combining 3D printing with NFC to create tangible products.',
          tags: ['TypeScript', 'React · Three.js', '3D Printing'],
        },
        {
          index: '04',
          title: 'AI & Automation',
          subtitle: 'Practical speed',
          description:
            'Using modern AI tools, computer vision, and workflow automation to prototype and ship faster as a solo builder.',
          tags: ['AI Workflows', 'Automation', 'Prototyping'],
        },
        {
          index: '05',
          title: 'First Independent Projects',
          subtitle: 'Learning by shipping',
          description:
            'Taking the first steps as a beginning founder in Israel—launching Light of Israel and Yofi3D while developing GrooveTags and Safari.online.',
          tags: ['Tel Aviv', 'Early Stage', 'Real Builds'],
        },
      ],
    },
    philosophy: {
      eyebrow: '02 — Philosophy',
      attribution: 'Hillel the Elder · Pirkei Avot 1:14',
      lines: [
        'If I am not for myself, who will be for me?',
        'And if I am only for myself, what am I?',
        'And if not now, when?',
      ],
      hebrewLines: [
        'אם אין אני לי, מי לי?',
        'וכשאני לעצמי, מה אני?',
        'ואם לא עכשיו, אימתי?',
      ],
      reflection:
        'Take initiative yourself. Build things that help other people. Start today instead of waiting for perfect conditions.',
    },
    projects: {
      eyebrow: '03 — Projects',
      headline: 'What I build and develop.',
      subtitle:
        'Live initiatives and active products in development—across social impact, custom 3D manufacturing, marketing tracking, and interactive 3D worlds.',
      projectPrefix: 'Project',
      roleLabel: 'Role',
      visitLabel: 'Open site',
      previewDomainLabel: 'Domain',
      caseStudyLabel: 'Details',
      closeLabel: 'Close',
      focusLabel: 'Focus',
      overviewLabel: 'What it is',
      problemLabel: 'Why I am building it',
      approachLabel: 'How it works',
      highlightsLabel: 'What is inside',
      items: [
        {
          id: 'light-of-israel',
          index: '01',
          title: 'Light of Israel',
          tagline: 'Social initiative uniting Jews worldwide & connecting to Jewish traditions',
          url: VERIFIED_LINKS.lightOfIsrael,
          displayUrl: 'lightofisrael.world',
          accent: '#397BFF',
          accentSoft: 'rgba(57, 123, 255, 0.15)',
          shortDescription:
            'A social initiative uniting Jews from around the world and bringing people closer to Jewish traditions through shared light, personal stories, and an interactive photo mosaic.',
          focus: ['Global Jewish unity', 'Jewish traditions', 'Social initiative', 'Interactive mosaic'],
          tags: ['Israel', 'Global Jewish Community', 'Traditions', 'Photo Mosaic', 'Social Initiative'],
          caseStudy: {
            overview:
              'Light of Israel is a social initiative created to unite Jews across the globe and reconnect people with Jewish heritage and traditions inside one living visual mosaic.',
            problem:
              'Jewish communities live across dozens of countries and time zones, and many people want an accessible, warm way to feel connected to Israel, their roots, and living Jewish traditions.',
            approach:
              'Built an interactive digital mosaic and story platform around the symbol of light—inviting Jews worldwide to share personal moments, honour traditions, and visibly stand together.',
            highlights: [
              'Unites participants from Israel and the global Jewish diaspora in one shared canvas',
              'Highlights Jewish traditions, heritage, and personal family stories',
              'Interactive photo mosaic where every light becomes part of a collective picture',
              'Accessible web experience across mobile and desktop',
            ],
            role: 'Creator',
            statusLabel: 'Live · Social Initiative',
          },
        },
        {
          id: 'yofi3d',
          index: '02',
          title: 'Yofi3D',
          tagline: 'Custom 3D-printed objects and NFC stands',
          url: VERIFIED_LINKS.yofi3d,
          displayUrl: 'tsurevd.github.io/yofi3d-site',
          accent: '#7BA4FF',
          accentSoft: 'rgba(123, 164, 255, 0.14)',
          shortDescription:
            'A hands-on 3D printing project turning digital models into personalized physical products and custom NFC stands.',
          focus: ['3D printing', 'Product customization', 'Physical goods'],
          tags: ['3D Printing', 'Bambu Lab', 'Customizer', 'NFC Stands'],
          caseStudy: {
            overview:
              'Yofi3D connects an interactive browser storefront with real multi-color 3D printing to produce personalized objects and NFC business stands.',
            problem:
              'Ordering a custom 3D-printed item usually takes endless back-and-forth messages because buyers cannot preview colors, text, or layout beforehand.',
            approach:
              'I created a web storefront with an interactive customizer so people can preview personalized designs online before they go onto the print bed.',
            highlights: [
              'Live web catalog and interactive customizer preview',
              'Designed for real multi-color FDM production workflows',
              'Combines 3D-printed parts with embedded NFC tags',
              'End-to-end practice in designing and shipping physical items',
            ],
            role: 'Maker & Developer',
            statusLabel: 'Live',
          },
        },
        {
          id: 'groovetags',
          index: '03',
          title: 'GrooveTags',
          tagline: 'Smart links, dynamic QR codes, and NFC tracking',
          url: VERIFIED_LINKS.groovetags,
          displayUrl: 'gtags.link',
          inDevelopment: true,
          accent: '#245BFF',
          accentSoft: 'rgba(36, 91, 255, 0.16)',
          shortDescription:
            'Currently in active development: a marketing platform combining short links, dynamic QR codes, NFC tags, UTM parameters, deep linking, and click attribution.',
          focus: ['Marketing analytics', 'Tracking infrastructure', 'Deep linking'],
          tags: ['In Development', 'Smart Links', 'QR', 'NFC', 'UTM', 'Attribution'],
          caseStudy: {
            overview:
              'GrooveTags (currently in development) connects physical touchpoints—packaging, posters, and NFC stands—with clean digital campaign tracking.',
            problem:
              'Teams usually manage short links in one service, QR codes in another, and spreadsheets for UTMs—losing track of which offline placement actually drove visits.',
            approach:
              'Building a unified platform for short smart links, dynamic QR codes, and NFC actions with structured UTM tags, device/geo routing, and click reporting.',
            highlights: [
              'Unified short-link, dynamic QR code, and NFC tag management',
              'Structured UTM builder and redirect routing rules',
              'Mobile deep linking support across physical and digital channels',
              'Click, source, geography, and device analytics architecture',
            ],
            role: 'Creator & Developer',
            statusLabel: 'In Development',
          },
        },
        {
          id: 'safari-online',
          index: '04',
          title: 'Safari.online',
          tagline: 'Interactive 3D savanna that brings kids’ colored drawings to life',
          url: VERIFIED_LINKS.safariOnline,
          displayUrl: 'safari.online',
          inDevelopment: true,
          accent: '#4F8BFF',
          accentSoft: 'rgba(79, 139, 255, 0.16)',
          shortDescription:
            'Currently in development: an interactive 3D family web experience where a child colors an animal on paper or screen, scans it, and watches their drawing come alive inside a 3D savanna.',
          focus: ['Interactive 3D (Three.js)', 'Paper-to-3D scanner', 'Family & kids edutainment'],
          tags: ['In Development', 'Three.js', 'WebGL', 'Computer Vision', 'Web Audio API', 'Family'],
          caseStudy: {
            overview:
              'Safari.online turns children’s hand-colored animal sheets into living 3D characters roaming an interactive African savanna in the browser, on tablets, or on a big TV screen.',
            problem:
              'Kids love coloring on real paper, while most screen games are passive. Connecting hands-on drawing with an immediate living 3D world turns creativity into shared family play.',
            approach:
              'Developing a browser-based Three.js world with 16 animated savanna species, corner-marker paper scanning to project custom textures onto 3D models, procedural Web Audio savanna soundscapes, and QR second-screen mode.',
            highlights: [
              'Scan a printed & colored A4 animal sheet or color directly on screen to spawn it in 3D',
              '16 animated savanna animals walking, grazing, drinking by the river, and chasing treats',
              'Procedural African music and ambient nature audio generated live via Web Audio API',
              'Second-screen QR flow for projecting the shared savanna onto a living-room TV or iPad',
            ],
            role: 'Creator & Developer',
            statusLabel: 'In Development',
          },
        },
      ],
    },
    thinking: {
      eyebrow: '04 — Field Notes',
      headline: 'How I approach work and projects.',
      subtitle: 'Short, practical notes from working with data, marketing, and early product builds.',
      principleLabel: 'Rule of thumb',
      items: [
        {
          id: 'practical-problems',
          index: '01',
          title: 'Start with real friction',
          summary: 'Look for tasks people repeat manually every week.',
          editorial:
            'The best project ideas rarely sound grand at first. They come from noticing small, annoying gaps—broken UTM links, messy spreadsheets, or slow custom orders—and building a cleaner way.',
          principle: 'Fix a concrete headache before chasing a big vision.',
          tags: ['Problem Finding', 'Utility'],
        },
        {
          id: 'marketing-growth',
          index: '02',
          title: 'Distribution is half the build',
          summary: 'A tool only matters if people can find and understand it.',
          editorial:
            'Working in marketing taught me early that clean code is not enough. Clear copy, trackable links, and knowing where your first users hang out matter just as much as the product itself.',
          principle: 'Think about how people will discover it before launch day.',
          tags: ['Marketing', 'Attribution'],
        },
        {
          id: 'data-driven-decisions',
          index: '03',
          title: 'Data that changes a decision',
          summary: 'Dashboards are useless if nobody acts on them.',
          editorial:
            'Good analytics cuts through noise. Cohorts, RFM segments, and simple funnel numbers tell you whether people actually come back—or if you need to rethink the idea.',
          principle: 'Track metrics that tell you what to fix next.',
          tags: ['SQL & Python', 'Cohorts'],
        },
        {
          id: 'ai-automation',
          index: '04',
          title: 'AI as a workbench, not a buzzword',
          summary: 'Use AI where it saves hours, keep human judgment on the output.',
          editorial:
            'AI tools let one builder test prototypes, generate visual assets, and automate repetitive glue work in days instead of months. Taste and verification still belong to a human.',
          principle: 'Automate the routine; verify everything visitors see.',
          tags: ['AI Tools', 'Automation'],
        },
        {
          id: 'product-development',
          index: '05',
          title: 'Ship small and iterate',
          summary: 'A working v1 beats a polished slide deck.',
          editorial:
            'Whether it is a web app, a 3D world, or a printed NFC stand, putting a real version into someone’s hands teaches more in ten minutes than weeks of planning alone.',
          principle: 'Put a working version in front of people, watch, and improve.',
          tags: ['Prototyping', 'Shipping'],
        },
        {
          id: 'israel-context',
          index: '06',
          title: 'Learning in Israel',
          summary: 'Direct feedback, fast pace, and high standards.',
          editorial:
            'Living and building in Israel pushes you to be direct, resourceful, and comfortable testing ideas quickly. As a beginning founder, there is no better place to learn by doing.',
          principle: 'Stay curious, ask directly, and keep moving.',
          tags: ['Tel Aviv', 'Growth'],
        },
      ],
    },
    contact: {
      eyebrow: '05 — Contact',
      headline: 'Have an idea or role in mind? Let’s talk.',
      text: "I'm always glad to connect with builders, analysts, and teams—whether it's about a product idea, data & analytics work, or a practical collaboration.",
      contactBtn: 'Write a message',
      whatsappBtn: 'WhatsApp · +972 53-472-9484',
      linkedinBtn: 'LinkedIn',
      githubBtn: 'GitHub',
      locationLabel: 'Tel Aviv, Israel',
      emailNote: 'Fastest reply on WhatsApp (+972 53-472-9484) or LinkedIn.',
      drawer: {
        title: 'Write a quick note',
        subtitle:
          'Draft your message below and send it in one click straight to my WhatsApp (+972 53-472-9484) or LinkedIn.',
        nameLabel: 'Your name',
        namePlaceholder: 'Alex Cohen',
        topicLabel: 'What is on your mind?',
        topics: [
          'Project or product idea',
          'Light of Israel initiative',
          'GrooveTags / Safari.online / Yofi3D',
          'Data / Marketing Analytics',
          'Just saying hi',
        ],
        messageLabel: 'Message',
        messagePlaceholder: 'A few lines about what you are working on…',
        draftLabel: 'Preview',
        openWhatsappBtn: 'Send on WhatsApp',
        copyBtn: 'Copy text',
        copiedBtn: 'Copied',
        openLinkedinBtn: 'Open LinkedIn',
        disclaimer: 'Stays locally in your browser until you send it on WhatsApp or LinkedIn.',
      },
    },
    closing: {
      eyebrow: 'Pirkei Avot 1:14',
      headline: 'If not now, when?',
      subline: 'Build something useful.',
      backToTop: 'Top',
    },
    footer: {
      rights: '© 2026 Dan Tsurev',
      location: 'Tel Aviv, Israel',
      positioning: 'Data · Marketing · Digital & Physical Products',
    },
  },
  ru: {
    meta: {
      title: 'Дан Цурев — Продукты, данные и проекты',
      description:
        'Дан Цурев — начинающий предприниматель, аналитик данных и создатель цифровых продуктов из Тель-Авива. Light of Israel, Yofi3D, GrooveTags, Safari.online.',
    },
    nav: {
      about: 'Обо мне',
      philosophy: 'Принцип',
      projects: 'Проекты',
      thinking: 'Заметки',
      contact: 'Контакт',
      cta: 'Написать',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },
    loader: {
      tagline: 'Тель-Авив · Данные · Продукты · ИИ',
      status: 'Загрузка портфолио',
    },
    hero: {
      eyebrow: 'Тель-Авив, Израиль',
      name: 'Дан Цурев',
      headlineLine1: 'Не просто собираю идеи.',
      headlineLine2: 'Делаю из них продукты.',
      subtitle: 'Начинающий предприниматель, аналитик данных и создатель продуктов.',
      supporting:
        'Живу в Израиле. Начинал с веб- и маркетинговой аналитики, а сейчас шаг за шагом создаю собственные прикладные проекты — от социальных инициатив и интерактивных 3D-миров до сервиса умных ссылок и 3D-печати.',
      orbitKeywords: ['БИЗНЕС', 'ИДЕИ', 'ИИ', 'ДАННЫЕ', 'РОСТ'],
      bottomTags: ['SQL И PYTHON', 'АНАЛИТИКА', 'ВЕБ И 3D', 'МАРКЕТИНГ', 'ИИ НА ПРАКТИКЕ'],
      ctaPrimary: 'Смотреть проекты',
      ctaSecondary: 'Связаться',
      scrollHint: 'Вниз',
      globeHint: 'Крутите глобус мышью',
      globeOrigin: 'TLV 32.08°N 34.78°E',
    },
    about: {
      eyebrow: '01 — Обо мне',
      headline: 'От цифр и гипотез — к живым рабочим вещам.',
      paragraphs: [
        'Я начинающий предприниматель в Израиле с базой в аналитике данных и маркетинге. С 2020 года работаю с SQL, Python, когортным и RFM-анализом и BI-дашбордами — помогаю отвечать на конкретные вопросы бизнеса.',
        'Со временем мне стало мало просто анализировать чужие продукты — захотелось собирать свои. Мне нравится путь от пустого файла до понятного проекта, которым реально пользуются люди.',
        'Я в самом начале своего пути в собственных проектах: много учусь на практике, проверяю небольшие идеи и делаю полезные вещи без лишнего пафоса.',
      ],
      pillarLabel: 'Аналитика данных · Маркетинг · Веб и 3D-проекты · 3D-печать · ИИ',
      portraitBadge: 'Тель-Авив, Израиль',
      portraitNote: 'Аналитик по опыту, мейкер по привычке.',
      timelineTitle: 'На чём строю работу',
      timeline: [
        {
          index: '01',
          title: 'Маркетинг и атрибуция',
          subtitle: 'С чего начинал',
          description:
            'Анализ рассылок и кампаний, порядок в UTM-метках, связка офлайн-точек (QR и NFC) с понятной веб-аналитикой.',
          tags: ['UTM и атрибуция', 'Маркетинг', 'Аналитика кампаний'],
        },
        {
          index: '02',
          title: 'Данные и BI',
          subtitle: 'Основная профессия с 2020',
          description:
            'SQL, Python (pandas), когорты удержания, RFM-сегментация и рабочие отчёты в Looker, Power BI и Tableau.',
          tags: ['SQL', 'Python', 'Looker · Power BI · Tableau'],
        },
        {
          index: '03',
          title: 'Веб, интерактивное 3D и печать',
          subtitle: 'Руками в коде и железе',
          description:
            'Пишу веб-приложения на TypeScript, React и Three.js, а параллельно соединяю многоцветную 3D-печать с NFC-метками.',
          tags: ['TypeScript', 'React · Three.js', '3D-печать'],
        },
        {
          index: '04',
          title: 'ИИ и автоматизация',
          subtitle: 'Практический инструмент',
          description:
            'Использую современные AI-инструменты, компьютерное зрение и автоматизацию, чтобы в одиночку собирать прототипы в разы быстрее.',
          tags: ['ИИ на практике', 'Автоматизация', 'Прототипы'],
        },
        {
          index: '05',
          title: 'Первые свои проекты',
          subtitle: 'Обучение через практику',
          description:
            'Делаю первые шаги как начинающий основатель в Израиле: развиваю запущенные Light of Israel и Yofi3D и готовлю к релизу GrooveTags и Safari.online.',
          tags: ['Тель-Авив', 'Первые запуски', 'Практика'],
        },
      ],
    },
    philosophy: {
      eyebrow: '02 — Близкая мысль',
      attribution: 'Гиллель Старший · Пиркей Авот 1:14',
      lines: [
        'Если не я для себя, то кто для меня?',
        'Но если я только для себя — зачем я?',
        'И если не сейчас, то когда?',
      ],
      hebrewLines: [
        'אם אין אני לי, מי לי?',
        'וכשאני לעצמי, מה אני?',
        'ואם לא עכשיו, אימתי?',
      ],
      reflection:
        'Брать инициативу на себя, делать вещи, которые приносят пользу другим, и не откладывать старт до «идеального момента».',
    },
    projects: {
      eyebrow: '03 — Проекты',
      headline: 'Что я запускаю и разрабатываю.',
      subtitle:
        'Живые запущенные инициативы и продукты в активной разработке: от международного социального проекта и 3D-печати до маркетингового трекинга и детского интерактивного 3D-мира.',
      projectPrefix: 'Проект',
      roleLabel: 'Роль',
      visitLabel: 'Открыть сайт',
      previewDomainLabel: 'Домен',
      caseStudyLabel: 'Подробнее',
      closeLabel: 'Закрыть',
      focusLabel: 'Направление',
      overviewLabel: 'Суть проекта',
      problemLabel: 'Зачем создаю',
      approachLabel: 'Как устроено',
      highlightsLabel: 'Что внутри',
      items: [
        {
          id: 'light-of-israel',
          index: '01',
          title: 'Light of Israel',
          tagline: 'Социальная инициатива: объединение евреев мира и приобщение к традициям',
          url: VERIFIED_LINKS.lightOfIsrael,
          displayUrl: 'lightofisrael.world',
          accent: '#397BFF',
          accentSoft: 'rgba(57, 123, 255, 0.15)',
          shortDescription:
            'Социальная инициатива, объединяющая евреев со всего мира и привлекающая людей к еврейским традициям через общий свет, личные истории и интерактивную фотомозаику.',
          focus: ['Единство евреев мира', 'Еврейские традиции', 'Социальная инициатива', 'Фотомозаика'],
          tags: ['Израиль', 'Евреи мира', 'Традиции', 'Социальная инициатива', 'Фотомозаика'],
          caseStudy: {
            overview:
              'Light of Israel — социальная инициатива, созданная для объединения евреев из разных стран мира и живого приобщения к еврейским традициям, корням и культуре.',
            problem:
              'Еврейские общины и семьи живут в десятках стран, и многим не хватает тёплого современного цифрового пространства, которое помогает чувствовать связь с Израилем, своим народом и традициями.',
            approach:
              'Через символ общего света, живые истории и интерактивную фотомозаику проект соединяет участников из Израиля и диаспоры в единое визуальное полотно и знакомит с традициями.',
            highlights: [
              'Объединяет евреев из Израиля и разных уголков мира на одной живой карте-мозаике',
              'Помогает ближе познакомиться с еврейскими традициями, праздниками и наследием',
              'Интерактивная фотомозаика, где свет и история каждого участника становятся частью целого',
              'Удобный современный веб-формат для телефонов и компьютеров',
            ],
            role: 'Автор социальной инициативы',
            statusLabel: 'Работает · Социальная инициатива',
          },
        },
        {
          id: 'yofi3d',
          index: '02',
          title: 'Yofi3D',
          tagline: 'Персонализированная 3D-печать и NFC-стенды',
          url: VERIFIED_LINKS.yofi3d,
          displayUrl: 'tsurevd.github.io/yofi3d-site',
          accent: '#7BA4FF',
          accentSoft: 'rgba(123, 164, 255, 0.14)',
          shortDescription:
            'Прикладной проект по 3D-печати: онлайн-кастомайзер и изготовление персонализированных изделий и NFC-подставок.',
          focus: ['3D-печать', 'Кастомизация', 'Физические изделия'],
          tags: ['3D-печать', 'Bambu Lab', 'Кастомайзер', 'NFC-стенды'],
          caseStudy: {
            overview:
              'Yofi3D соединяет интерактивную веб-витрину с реальной многоцветной 3D-печатью кастомных предметов и NFC-подставок для бизнеса.',
            problem:
              'Заказ индивидуального 3D-изделия обычно превращается в долгую переписку, потому что клиент заранее не видит, как будут выглядеть цвета, надпись и форма.',
            approach:
              'Собрал сайт-витрину с интерактивным конструктором, чтобы человек мог сам настроить внешний вид изделия в браузере перед отправкой в печать.',
            highlights: [
              'Живая витрина и онлайн-кастомайзер прямо в браузере',
              'Заточено под реальную многоцветную печать',
              'Интеграция NFC-меток внутрь печатных подставок и брелоков',
              'Практика полного цикла: от 3D-модели и кода до готовой вещи в руках',
            ],
            role: 'Мейкер и разработчик',
            statusLabel: 'Витрина онлайн',
          },
        },
        {
          id: 'groovetags',
          index: '03',
          title: 'GrooveTags',
          tagline: 'Умные ссылки, динамические QR-коды и NFC с аналитикой',
          url: VERIFIED_LINKS.groovetags,
          displayUrl: 'gtags.link',
          inDevelopment: true,
          accent: '#245BFF',
          accentSoft: 'rgba(36, 91, 255, 0.16)',
          shortDescription:
            'Сейчас в разработке: маркетинговая платформа, объединяющая короткие ссылки, динамические QR-коды, NFC-метки, конструктор UTM, deep linking и атрибуцию кликов.',
          focus: ['Маркетинговая аналитика', 'Трекинг ссылок', 'Deep linking'],
          tags: ['В разработке', 'Smart Links', 'QR-коды', 'NFC', 'UTM', 'Атрибуция'],
          caseStudy: {
            overview:
              'GrooveTags (сейчас в разработке) связывает физические носители — упаковку, постеры, тейбл-тенты и NFC-подставки — с точной веб-аналитикой.',
            problem:
              'Обычно короткие ссылки делают в одном сервисе, QR-коды генерируют в другом, а UTM ведут в таблице — в итоге непонятно, какая офлайн-точка реально приводит людей.',
            approach:
              'Разрабатываю единую платформу для управления умными ссылками, динамическими QR и NFC-сценариями с правилами маршрутизации и отчётами по источникам, гео и устройствам.',
            highlights: [
              'Единое управление короткими ссылками, QR-кодами и NFC',
              'Встроенная разметка UTM и гибкая маршрутизация трафика',
              'Deep linking для открытия мобильных приложений и веб-страниц',
              'Архитектура аналитики кликов, источников, географии и устройств',
            ],
            role: 'Автор и разработчик',
            statusLabel: 'В разработке',
          },
        },
        {
          id: 'safari-online',
          index: '04',
          title: 'Safari.online',
          tagline: 'Интерактивный 3D-мир саванны, где оживают детские раскраски',
          url: VERIFIED_LINKS.safariOnline,
          displayUrl: 'safari.online',
          inDevelopment: true,
          accent: '#4F8BFF',
          accentSoft: 'rgba(79, 139, 255, 0.16)',
          shortDescription:
            'Сейчас в разработке: семейный интерактивный 3D-проект. Ребёнок раскрашивает шаблон животного на бумаге или экране, сканирует лист — и его рисунок оживает в 3D-саванне.',
          focus: ['Интерактивное 3D (Three.js)', 'Оживление бумажных рисунков', 'Семейный проект'],
          tags: ['В разработке', 'Three.js', 'WebGL', 'CV-сканер листа', 'Web Audio API', 'Для детей'],
          caseStudy: {
            overview:
              'Safari.online превращает раскрашенные детьми бумажные шаблоны животных в живых 3D-обитателей африканской саванны в браузере, на iPad или большом экране телевизора.',
            problem:
              'Детям важно рисовать руками на настоящей бумаге, а большинство игр на экране пассивны. Связка бумажной раскраски с живым 3D-миром превращает творчество в общую семейную игру.',
            approach:
              'Разрабатываю веб-мир на Three.js: 16 анимированных видов животных саванны, распознавание раскрашенного листа A4 по угловым меткам с переносом текстуры на 3D-модель, процедурный звук саванны через Web Audio API и вывод на ТВ по QR-коду.',
            highlights: [
              'Сканирование бумажной раскраски A4 камерой или раскрашивание прямо на экране',
              '16 животных саванны с живым поведением: гуляют, пьют у реки и бегут за угощением',
              'Процедурная африканская музыка и звуки природы в реальном времени на Web Audio API',
              'Режим второго экрана по QR-коду для вывода общей саванны на телевизор или планшет',
            ],
            role: 'Автор и разработчик',
            statusLabel: 'В разработке',
          },
        },
      ],
    },
    thinking: {
      eyebrow: '04 — Заметки',
      headline: 'Как я подхожу к задачам и продуктам.',
      subtitle: 'Короткие практические выводы из работы с данными, маркетингом и первыми своими проектами.',
      principleLabel: 'Коротко',
      items: [
        {
          id: 'practical-problems',
          index: '01',
          title: 'Искать реальное неудобство',
          summary: 'Хорошие идеи прячутся в рутине, к которой все привыкли.',
          editorial:
            'Самые толковые задачи редко звучат громко. Обычно это мелкая конкретная боль: путаница в UTM-ссылках, ручные таблицы или долгие согласования индивидуального заказа. Упрощаешь это — получается нужный инструмент.',
          principle: 'Сначала решить конкретную мелкую боль, потом масштабировать.',
          tags: ['Поиск задач', 'Польза'],
        },
        {
          id: 'marketing-growth',
          index: '02',
          title: 'Продукт без дистрибуции нем',
          summary: 'Мало собрать сервис — нужно, чтобы его поняли и нашли.',
          editorial:
            'Опыт в маркетинге быстро учит: чистый код сам себя не объяснит. Ясный текст, измеримые ссылки и понимание того, откуда придут первые десять человек, важны не меньше разработки.',
          principle: 'Думать о том, как люди узнают о продукте, ещё до релиза.',
          tags: ['Маркетинг', 'Атрибуция'],
        },
        {
          id: 'data-driven-decisions',
          index: '03',
          title: 'Аналитика ради действия',
          summary: 'Отчёт бесполезен, если после него ничего не меняется.',
          editorial:
            'Цифры нужны, чтобы отсекать лишнее. Когорты удержания, RFM-сегменты и простая воронка честно показывают, возвращаются ли люди в продукт или гипотезу пора менять.',
          principle: 'Смотреть на метрики, которые подсказывают следующий шаг.',
          tags: ['SQL и Python', 'Когорты'],
        },
        {
          id: 'ai-automation',
          index: '04',
          title: 'ИИ как рабочий станок',
          summary: 'Использовать там, где он экономит часы, но проверять глазами.',
          editorial:
            'ИИ позволяет одному человеку за выходные собрать прототип, подготовить визуал и автоматизировать рутину. Но вкус, здравый смысл и проверка результата всё равно остаются за человеком.',
          principle: 'Автоматизировать рутину, проверять результат вручную.',
          tags: ['ИИ на практике', 'Автоматизация'],
        },
        {
          id: 'product-development',
          index: '05',
          title: 'Выпускать малыми шагами',
          summary: 'Живая первая версия полезнее идеальной презентации.',
          editorial:
            'Будь то веб-сервис, 3D-мир для детей или печатная NFC-подставка — когда даёшь реальную вещь человеку в руки, за десять минут узнаёшь больше, чем за месяц теоретических споров.',
          principle: 'Собрать рабочую версию, показать людям, докрутить.',
          tags: ['Прототипы', 'Итерации'],
        },
        {
          id: 'israel-context',
          index: '06',
          title: 'Учиться на практике в Израиле',
          summary: 'Прямая обратная связь и привычка действовать быстро.',
          editorial:
            'Среда вокруг учит не бояться пробовать, говорить прямо и быстро проверять идеи на деле. Для начинающего предпринимателя это лучшая школа.',
          principle: 'Спрашивать прямо, делать быстро, учиться постоянно.',
          tags: ['Тель-Авив', 'Опыт'],
        },
      ],
    },
    contact: {
      eyebrow: '05 — Контакты',
      headline: 'Есть идея, задача или повод познакомиться? Напишите.',
      text: 'Всегда рад пообщаться с ребятами из продукта, аналитики и разработки — обсудить идею, совместный проект или задачи на стыке данных и маркетинга.',
      contactBtn: 'Написать сообщение',
      whatsappBtn: 'WhatsApp · +972 53-472-9484',
      linkedinBtn: 'LinkedIn',
      githubBtn: 'GitHub',
      locationLabel: 'Тель-Авив, Израиль',
      emailNote: 'Быстрее всего отвечаю в WhatsApp (+972 53-472-9484) или LinkedIn.',
      drawer: {
        title: 'Написать мне',
        subtitle:
          'Набросайте короткое сообщение ниже и отправьте его в один клик сразу мне в WhatsApp (+972 53-472-9484) или в LinkedIn.',
        nameLabel: 'Как вас зовут',
        namePlaceholder: 'Алекс',
        topicLabel: 'По какому поводу',
        topics: [
          'Идея или совместный проект',
          'Инициатива Light of Israel',
          'GrooveTags / Safari.online / Yofi3D',
          'Аналитика данных и маркетинг',
          'Просто познакомиться',
        ],
        messageLabel: 'Сообщение',
        messagePlaceholder: 'Пара строк о вашей задаче или идее…',
        draftLabel: 'Текст сообщения',
        openWhatsappBtn: 'Отправить в WhatsApp',
        copyBtn: 'Скопировать текст',
        copiedBtn: 'Скопировано',
        openLinkedinBtn: 'Перейти в LinkedIn',
        disclaimer: 'Черновик никуда не отправляется до нажатия кнопки WhatsApp или LinkedIn.',
      },
    },
    closing: {
      eyebrow: 'Пиркей Авот 1:14',
      headline: 'Если не сейчас, то когда?',
      subline: 'Делать осмысленные вещи.',
      backToTop: 'Наверх',
    },
    footer: {
      rights: '© 2026 Дан Цурев',
      location: 'Тель-Авив, Израиль',
      positioning: 'Данные · Маркетинг · Цифровые и физические продукты',
    },
  },
}

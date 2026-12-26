export type Lang = 'en' | 'ru'

export interface TimelineItem {
  index: string
  title: string
  subtitle: string
  description: string
  tags: string[]
}

export interface ProjectItem {
  id: 'groovetags' | 'light-of-israel' | 'yofi3d'
  index: string
  title: string
  tagline: string
  url: string
  displayUrl: string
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
    studio: string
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
    keywords: string[]
    ctaPrimary: string
    ctaSecondary: string
    scrollHint: string
    portraitCaption: string
    portraitLocation: string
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
    caseStudyLabel: string
    closeLabel: string
    focusLabel: string
    overviewLabel: string
    problemLabel: string
    approachLabel: string
    highlightsLabel: string
    items: ProjectItem[]
  }
  studio: {
    eyebrow: string
    title: string
    subtitle: string
    statusLocked: string
    authNote: string
    ownerModeTab: string
    apiKeyTab: string
    connectTitle: string
    connectSubtitle: string
    ownerPassphraseLabel: string
    ownerPassphrasePlaceholder: string
    ownerUnlockBtn: string
    ownerUnavailable: string
    keyIdLabel: string
    keyIdPlaceholder: string
    keySecretLabel: string
    connectKeyBtn: string
    connecting: string
    disconnectBtn: string
    connectedAsOwner: string
    connectedAsKey: string
    encryptionMissingWarning: string
    creditsTitle: string
    creditsExplanation: string
    manageBalanceLink: string
    usageCompleted: string
    usageEstimatedUsd: string
    refreshUsage: string
    modeImage: string
    modeVideo: string
    modelLabel: string
    promptLabel: string
    promptPlaceholder: string
    aspectRatioLabel: string
    durationLabel: string
    resolutionLabel: string
    estimateBtn: string
    estimating: string
    estimatedCostLabel: string
    generateBtn: string
    submitting: string
    cancelBtn: string
    historyTitle: string
    historyEmpty: string
    clearHistory: string
    downloadBtn: string
    openFullBtn: string
    statusLabels: {
      queued: string
      in_progress: string
      completed: string
      failed: string
      nsfw: string
    }
    sdkDisclosure: string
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
  higgsfieldConsole: 'https://open.higgsfield.ai',
  higgsfieldDocs: 'https://docs.higgsfield.ai',
} as const

export const SITE_COPY: Record<Lang, SiteCopy> = {
  en: {
    meta: {
      title: 'Dan Tsurev — Product Builder, Data & Projects',
      description:
        'Dan Tsurev — aspiring entrepreneur and product builder in Tel Aviv working across data analytics, marketing tools, 3D printing, and AI.',
    },
    nav: {
      about: 'About',
      philosophy: 'Philosophy',
      projects: 'Projects',
      studio: 'AI Lab',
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
        'Based in Israel. I started in web and marketing analytics, and today I design and ship practical products—from link attribution tools to custom 3D-printed objects.',
      keywords: ['DATA', 'PRODUCTS', 'MARKETING', 'AI', 'CODE', '3D'],
      ctaPrimary: 'See what I built',
      ctaSecondary: 'Say hello',
      scrollHint: 'Scroll',
      portraitCaption: 'Dan Tsurev',
      portraitLocation: 'Tel Aviv · 32.08°N, 34.78°E',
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
      pillarLabel: 'Data Analytics · Marketing Tech · Web Products · 3D Printing · AI',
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
          title: 'Digital & Physical Products',
          subtitle: 'Hands-on building',
          description:
            'Writing TypeScript and React apps, wiring backends, and combining 3D printing with NFC to ship tangible products.',
          tags: ['TypeScript', 'React', '3D Printing'],
        },
        {
          index: '04',
          title: 'AI & Automation',
          subtitle: 'Practical speed',
          description:
            'Using modern AI SDKs, workflow automation, and generative media tools to prototype and ship faster as a solo builder.',
          tags: ['Higgsfield SDK', 'Automation', 'AI Workflows'],
        },
        {
          index: '05',
          title: 'First Independent Projects',
          subtitle: 'Learning by shipping',
          description:
            'Taking the first steps as a beginning founder in Israel—testing real ideas like GrooveTags, Light of Israel, and Yofi3D in the open.',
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
      headline: 'Three things I built and shipped.',
      subtitle:
        'Live projects across marketing infrastructure, community storytelling, and custom 3D production. No inflated claims or invented numbers.',
      projectPrefix: 'Project',
      roleLabel: 'Role',
      visitLabel: 'Open site',
      caseStudyLabel: 'Details',
      closeLabel: 'Close',
      focusLabel: 'Focus',
      overviewLabel: 'What it is',
      problemLabel: 'Why I built it',
      approachLabel: 'How it works',
      highlightsLabel: 'What is inside',
      items: [
        {
          id: 'groovetags',
          index: '01',
          title: 'GrooveTags',
          tagline: 'Smart links, dynamic QR codes, and NFC tracking',
          url: VERIFIED_LINKS.groovetags,
          displayUrl: 'gtags.link',
          accent: '#245BFF',
          accentSoft: 'rgba(36, 91, 255, 0.16)',
          shortDescription:
            'Marketing platform combining short links, QR codes, NFC tags, UTM parameters, deep linking, and click attribution in one place.',
          focus: ['Marketing analytics', 'Tracking infrastructure', 'Deep linking'],
          tags: ['Smart Links', 'QR', 'NFC', 'UTM', 'Deep Linking', 'Attribution'],
          caseStudy: {
            overview:
              'GrooveTags connects physical touchpoints (packaging, posters, NFC stands) with clean digital campaign tracking.',
            problem:
              'Teams usually manage short links in one service, QR codes in another, and spreadsheets for UTMs—losing track of which offline placement actually drove visits.',
            approach:
              'I built a single tool for creating short smart links, dynamic QR codes, and NFC actions with structured UTM tags, device/geo routing, and click reporting.',
            highlights: [
              'Short links, dynamic QR codes, and NFC tag management in one dashboard',
              'Built-in UTM builder and clean redirect routing',
              'Deep linking support across mobile and web destinations',
              'Click, source, geography, and device reporting',
            ],
            role: 'Creator & Developer',
            statusLabel: 'Live',
          },
        },
        {
          id: 'light-of-israel',
          index: '02',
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
              'Accessible multilingual-friendly web experience across mobile and desktop',
            ],
            role: 'Creator',
            statusLabel: 'Social Initiative',
          },
        },
        {
          id: 'yofi3d',
          index: '03',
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
              'End-to-end practice in designing, pricing, and shipping physical items',
            ],
            role: 'Maker & Developer',
            statusLabel: 'Live',
          },
        },
      ],
    },
    studio: {
      eyebrow: '04 — Creative Lab',
      title: 'AI Media Workbench',
      subtitle:
        'A working image and video generator wired to the official Higgsfield SDK on Cloudflare Workers.',
      statusLocked: 'Not connected',
      authNote:
        'Real API calls only—no pre-rendered demo clips. Unlock with the studio passphrase or connect your own Higgsfield key.',
      ownerModeTab: 'Studio Passphrase',
      apiKeyTab: 'Your API Key',
      connectTitle: 'Connect Higgsfield',
      connectSubtitle:
        'Enter your Higgsfield developer key pair from open.higgsfield.ai. Your secret is encrypted on the server in an HttpOnly session cookie and never stored in the browser.',
      ownerPassphraseLabel: 'Passphrase',
      ownerPassphrasePlaceholder: 'Enter studio passphrase',
      ownerUnlockBtn: 'Unlock studio',
      ownerUnavailable:
        'Owner passphrase mode is not set on this deployment yet. Switch to "Your API Key" to connect directly with a Higgsfield key.',
      keyIdLabel: 'Key ID',
      keyIdPlaceholder: 'Paste your Key ID',
      keySecretLabel: 'Key Secret',
      connectKeyBtn: 'Verify & connect',
      connecting: 'Checking key…',
      disconnectBtn: 'Disconnect',
      connectedAsOwner: 'Studio unlocked',
      connectedAsKey: 'Key connected',
      encryptionMissingWarning:
        'Server secret SESSION_SECRET is not set yet, so key encryption is disabled.',
      creditsTitle: '30-Day Usage & Balance',
      creditsExplanation:
        'Higgsfield bills API calls from a prepaid USD balance on open.higgsfield.ai. Below is live 30-day usage from your key plus per-run cost checks.',
      manageBalanceLink: 'Open billing at open.higgsfield.ai',
      usageCompleted: 'Completed (30d)',
      usageEstimatedUsd: 'Est. spend (30d)',
      refreshUsage: 'Refresh',
      modeImage: 'Image',
      modeVideo: 'Video',
      modelLabel: 'Model',
      promptLabel: 'Prompt',
      promptPlaceholder: 'Describe the shot, subject, lighting, and camera movement…',
      aspectRatioLabel: 'Aspect',
      durationLabel: 'Length',
      resolutionLabel: 'Quality',
      estimateBtn: 'Check cost',
      estimating: 'Checking…',
      estimatedCostLabel: 'Estimated cost',
      generateBtn: 'Run generation',
      submitting: 'Starting…',
      cancelBtn: 'Cancel',
      historyTitle: 'Recent runs',
      historyEmpty: 'Your generated images and videos from this browser session will show up here.',
      clearHistory: 'Clear list',
      downloadBtn: 'Download',
      openFullBtn: 'Open',
      statusLabels: {
        queued: 'Queued',
        in_progress: 'Rendering…',
        completed: 'Done',
        failed: 'Failed',
        nsfw: 'Filtered',
      },
      sdkDisclosure: '@higgsfield/client v2 · Cloudflare Workers',
    },
    thinking: {
      eyebrow: '05 — Field Notes',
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
            'Whether it is a web app or a 3D-printed NFC stand, putting a real version into someone’s hands teaches more in ten minutes than weeks of planning alone.',
          principle: 'Put a working version online, watch, and improve.',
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
      eyebrow: '06 — Contact',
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
          'Data / Marketing Analytics',
          'GrooveTags / Yofi3D',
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
        'Дан Цурев — начинающий предприниматель, аналитик данных и создатель цифровых продуктов из Тель-Авива. Проекты: GrooveTags, Light of Israel, Yofi3D.',
    },
    nav: {
      about: 'Обо мне',
      philosophy: 'Принцип',
      projects: 'Проекты',
      studio: 'AI-студия',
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
        'Живу в Израиле. Начинал с веб- и маркетинговой аналитики, а сейчас шаг за шагом запускаю собственные прикладные проекты — от сервиса умных ссылок и NFC до кастомной 3D-печати.',
      keywords: ['ДАННЫЕ', 'ПРОДУКТЫ', 'МАРКЕТИНГ', 'ИИ', 'КОД', '3D'],
      ctaPrimary: 'Посмотреть проекты',
      ctaSecondary: 'Связаться',
      scrollHint: 'Вниз',
      portraitCaption: 'Дан Цурев',
      portraitLocation: 'Тель-Авив · 32.08°N, 34.78°E',
      globeHint: 'Крутите глобус мышью',
      globeOrigin: 'TLV 32.08°N 34.78°E',
    },
    about: {
      eyebrow: '01 — Обо мне',
      headline: 'От цифр и гипотез — к живым рабочим вещам.',
      paragraphs: [
        'Я начинающий предприниматель в Израиле с базой в аналитике данных и маркетинге. С 2020 года работаю с SQL, Python, когортным и RFM-анализом и BI-дашбордами — помогаю отвечать на конкретные вопросы бизнеса.',
        'Со временем мне стало мало просто анализировать чужие продукты — захотелось собирать свои. Мне нравится путь от пустого файла до понятного инструмента, которым реально пользуются люди.',
        'Я в самом начале своего пути в собственных проектах: много учусь на практике, проверяю небольшие идеи и делаю полезные вещи без лишнего пафоса.',
      ],
      pillarLabel: 'Аналитика данных · Маркетинг · Веб-продукты · 3D-печать · ИИ',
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
          title: 'Веб-сервисы и 3D-печать',
          subtitle: 'Руками в коде и железе',
          description:
            'Пишу веб-приложения на TypeScript и React, а параллельно соединяю многоцветную 3D-печать с NFC-метками.',
          tags: ['TypeScript', 'React', '3D-печать'],
        },
        {
          index: '04',
          title: 'ИИ и автоматизация',
          subtitle: 'Практический инструмент',
          description:
            'Использую современные AI-инструменты, SDK и автоматизацию, чтобы в одиночку собирать прототипы и медиа в разы быстрее.',
          tags: ['Higgsfield SDK', 'Автоматизация', 'AI-воркфлоу'],
        },
        {
          index: '05',
          title: 'Первые свои проекты',
          subtitle: 'Обучение через практику',
          description:
            'Делаю первые шаги как начинающий основатель в Израиле: запускаю GrooveTags, Light of Israel и Yofi3D и учусь на реальном отклике.',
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
      headline: 'Что я уже собрал и запустил.',
      subtitle:
        'Три живых проекта: сервис маркетинговых ссылок, общественная фотомозаика и студия кастомной 3D-печати. Только реальная функциональность, без придуманных метрик.',
      projectPrefix: 'Проект',
      roleLabel: 'Роль',
      visitLabel: 'Открыть сайт',
      caseStudyLabel: 'Подробнее',
      closeLabel: 'Закрыть',
      focusLabel: 'Направление',
      overviewLabel: 'Суть проекта',
      problemLabel: 'Зачем сделал',
      approachLabel: 'Как устроено',
      highlightsLabel: 'Что внутри',
      items: [
        {
          id: 'groovetags',
          index: '01',
          title: 'GrooveTags',
          tagline: 'Умные ссылки, динамические QR-коды и NFC с аналитикой',
          url: VERIFIED_LINKS.groovetags,
          displayUrl: 'gtags.link',
          accent: '#245BFF',
          accentSoft: 'rgba(36, 91, 255, 0.16)',
          shortDescription:
            'Сервис для маркетологов и малого бизнеса: короткие ссылки, QR-коды, NFC-метки, конструктор UTM, deep linking и понятная статистика переходов.',
          focus: ['Маркетинговая аналитика', 'Трекинг ссылок', 'Deep linking'],
          tags: ['Smart Links', 'QR-коды', 'NFC', 'UTM', 'Deep Linking', 'Атрибуция'],
          caseStudy: {
            overview:
              'GrooveTags связывает физические носители (упаковку, тейбл-тенты, постеры, NFC-подставки) с точной веб-аналитикой.',
            problem:
              'Обычно короткие ссылки делают в одном сервисе, QR-коды генерируют в другом, а UTM ведут в таблице — в итоге непонятно, какая офлайн-точка реально приводит людей.',
            approach:
              'Собрал единую платформу, где можно управлять ссылками, динамическими QR и NFC-сценариями, задавать правила перенаправления и видеть статистику по источникам, гео и устройствам.',
            highlights: [
              'Управление короткими ссылками, QR-кодами и NFC в одном окне',
              'Встроенная разметка UTM и гибкая маршрутизация трафика',
              'Deep linking для корректного открытия мобильных приложений и веб-страниц',
              'Отчёты по кликам, источникам, странам и типам устройств',
            ],
            role: 'Автор и разработчик',
            statusLabel: 'Работает',
          },
        },
        {
          id: 'light-of-israel',
          index: '02',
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
            statusLabel: 'Социальная инициатива',
          },
        },
        {
          id: 'yofi3d',
          index: '03',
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
      ],
    },
    studio: {
      eyebrow: '04 — Лаборатория',
      title: 'Студия генерации фото и видео',
      subtitle:
        'Рабочий интерфейс к моделям Higgsfield через официальный серверный SDK на Cloudflare Workers.',
      statusLocked: 'Не подключено',
      authNote:
        'Никаких демо-заглушек — только реальные запросы к API. Можно войти по паролю владельца или подключить свой ключ Higgsfield.',
      ownerModeTab: 'Пароль студии',
      apiKeyTab: 'Свой API-ключ',
      connectTitle: 'Подключение к Higgsfield',
      connectSubtitle:
        'Укажите пару Key ID и Key Secret из кабинета open.higgsfield.ai. Ключ шифруется на сервере в защищённой сессии и не сохраняется в браузере.',
      ownerPassphraseLabel: 'Пароль',
      ownerPassphrasePlaceholder: 'Введите пароль владельца',
      ownerUnlockBtn: 'Войти',
      ownerUnavailable:
        'Вход по паролю владельца на этом сервере не включён. Переключитесь на вкладку «Свой API-ключ», чтобы работать со своим ключом Higgsfield.',
      keyIdLabel: 'Key ID',
      keyIdPlaceholder: 'Вставьте Key ID с open.higgsfield.ai',
      keySecretLabel: 'Key Secret',
      connectKeyBtn: 'Проверить и войти',
      connecting: 'Проверяем ключ…',
      disconnectBtn: 'Выйти',
      connectedAsOwner: 'Режим владельца',
      connectedAsKey: 'Ключ подключён',
      encryptionMissingWarning:
        'На сервере ещё не задан SESSION_SECRET — шифрование сессии временно недоступно.',
      creditsTitle: 'Расход и баланс API',
      creditsExplanation:
        'API Higgsfield работает с предоплаченного USD-счёта на open.higgsfield.ai. Ниже — ваша реальная статистика за 30 дней и расчёт цены перед запуском.',
      manageBalanceLink: 'Пополнить баланс на open.higgsfield.ai',
      usageCompleted: 'Генераций (30 дн.)',
      usageEstimatedUsd: 'Расход (30 дн.)',
      refreshUsage: 'Обновить',
      modeImage: 'Изображение',
      modeVideo: 'Видео',
      modelLabel: 'Модель',
      promptLabel: 'Описание сцены (промпт)',
      promptPlaceholder: 'Опишите кадр, объект, свет и движение камеры…',
      aspectRatioLabel: 'Формат',
      durationLabel: 'Длина',
      resolutionLabel: 'Качество',
      estimateBtn: 'Рассчитать цену',
      estimating: 'Считаем…',
      estimatedCostLabel: 'Оценка запуска',
      generateBtn: 'Запустить генерацию',
      submitting: 'Отправка…',
      cancelBtn: 'Отменить',
      historyTitle: 'История в этом браузере',
      historyEmpty: 'Здесь появятся ваши реальные сгенерированные изображения и видео.',
      clearHistory: 'Очистить',
      downloadBtn: 'Скачать',
      openFullBtn: 'Открыть',
      statusLabels: {
        queued: 'В очереди',
        in_progress: 'Генерация…',
        completed: 'Готово',
        failed: 'Ошибка',
        nsfw: 'Скрыто фильтром',
      },
      sdkDisclosure: '@higgsfield/client v2 · Cloudflare Workers',
    },
    thinking: {
      eyebrow: '05 — Заметки',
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
            'Будь то веб-сервис или печатная NFC-подставка — когда даёшь реальную вещь человеку в руки, за десять минут узнаёшь больше, чем за месяц теоретических споров.',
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
      eyebrow: '06 — Контакты',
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
          'Аналитика данных и маркетинг',
          'GrooveTags / Yofi3D',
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

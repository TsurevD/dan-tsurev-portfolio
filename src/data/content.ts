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
      title: 'Dan Tsurev — Entrepreneur, Product Builder & AI Studio',
      description:
        'Digital headquarters of Dan Tsurev, an emerging entrepreneur in Israel building at the intersection of business, data, marketing, AI, and technology.',
    },
    nav: {
      about: 'About',
      philosophy: 'Philosophy',
      projects: 'Projects',
      studio: 'AI Lab',
      thinking: 'Thinking',
      contact: 'Contact',
      cta: "Let's Build",
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    loader: {
      tagline: 'Entrepreneurship × Data × AI',
      status: 'Initializing digital headquarters',
    },
    hero: {
      eyebrow: 'TEL AVIV, ISRAEL · DIGITAL HEADQUARTERS',
      name: 'DAN TSUREV',
      headlineLine1: "I DON'T JUST FOLLOW IDEAS.",
      headlineLine2: 'I BUILD THEM.',
      subtitle: 'Entrepreneur. Product Builder. Business & Technology Enthusiast.',
      supporting:
        'Based in Israel. Exploring opportunities, building digital products and connecting business ideas with technology.',
      keywords: ['BUSINESS', 'AI', 'DATA', 'GROWTH', 'IDEAS'],
      ctaPrimary: 'Explore My Projects',
      ctaSecondary: "Let's Build Something",
      scrollHint: 'Scroll to explore',
      portraitCaption: 'Dan Tsurev',
      portraitLocation: '32.0853° N, 34.7818° E',
    },
    about: {
      eyebrow: '01 / ABOUT ME',
      headline: 'BUILDING IDEAS INTO REALITY.',
      paragraphs: [
        'I am an emerging entrepreneur in Israel, exploring market opportunities and building projects at the intersection of business, marketing, analytics and modern technology.',
        'I enjoy turning ideas into real products, discovering unconventional solutions and creating useful tools for people and businesses.',
        'I believe in initiative, continuous learning and the courage to experiment.',
        'My goal is not simply to identify opportunities, but to turn them into something meaningful.',
      ],
      pillarLabel: 'Entrepreneurship × Business × Data × Marketing × AI × Technology',
      portraitBadge: 'Founder & Builder',
      portraitNote: 'Turning raw curiosity into shipped digital and physical products from Israel.',
      timelineTitle: 'THE INTERSECTION I BUILD IN',
      timeline: [
        {
          index: '01',
          title: 'Business & Marketing',
          subtitle: 'Distribution & Positioning',
          description:
            'Understanding real customer needs, crafting clear value propositions, and connecting products with how people actually discover and adopt them.',
          tags: ['Go-to-Market', 'Attribution', 'Brand Strategy'],
        },
        {
          index: '02',
          title: 'Data & Analytics',
          subtitle: 'Measurement-First Thinking',
          description:
            'Grounded in web analytics, SQL, Python, cohort/RFM thinking, and BI dashboards—replacing assumptions with clear, actionable evidence.',
          tags: ['SQL', 'Python', 'Looker / Power BI / Tableau'],
        },
        {
          index: '03',
          title: 'Digital Products',
          subtitle: 'From Concept to Shipped Tool',
          description:
            'Designing and shipping functional web platforms, interactive experiences, and physical-meets-digital products built around practical utility.',
          tags: ['TypeScript', 'React', 'Product UX'],
        },
        {
          index: '04',
          title: 'AI & Automation',
          subtitle: 'Modern Leverage',
          description:
            'Integrating generative media, workflow automation, and AI-assisted development to move faster and expand what a small builder can ship.',
          tags: ['Generative Media', 'Higgsfield SDK', 'Automation'],
        },
        {
          index: '05',
          title: 'Entrepreneurship in Israel',
          subtitle: 'Execution & Resilience',
          description:
            'Operating inside an ecosystem defined by speed, resourcefulness, and global ambition—building independent ventures with real-world purpose.',
          tags: ['Tel Aviv', 'Independent Ventures', 'Experimentation'],
        },
      ],
    },
    philosophy: {
      eyebrow: '02 / MY PHILOSOPHY',
      attribution: 'HILLEL THE ELDER · PIRKEI AVOT 1:14',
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
        'Ownership starts with initiative. Meaning comes from serving others. Momentum begins the moment you stop waiting.',
    },
    projects: {
      eyebrow: '03 / FEATURED PROJECTS',
      headline: 'SELECTED VENTURES & BUILDS.',
      subtitle:
        'Real projects spanning marketing infrastructure, community storytelling, and personalized 3D production. Zero invented metrics—only what was actually built.',
      visitLabel: 'Visit Project',
      caseStudyLabel: 'Case Study',
      closeLabel: 'Close',
      focusLabel: 'Core Focus',
      overviewLabel: 'Overview',
      problemLabel: 'Opportunity',
      approachLabel: 'How It Works',
      highlightsLabel: 'Key Capabilities',
      items: [
        {
          id: 'groovetags',
          index: '01',
          title: 'GROOVETAGS',
          tagline: 'Measurement-First Links, QR & NFC',
          url: VERIFIED_LINKS.groovetags,
          displayUrl: 'gtags.link',
          accent: '#245BFF',
          accentSoft: 'rgba(36, 91, 255, 0.22)',
          shortDescription:
            'Marketing technology platform combining smart links, QR codes, NFC, UTM tracking, deep linking and attribution.',
          focus: ['Marketing analytics', 'Tracking infrastructure', 'Measurement-first deep linking'],
          tags: ['Smart Links', 'QR Codes', 'NFC', 'UTM Tracking', 'Deep Linking', 'Attribution'],
          caseStudy: {
            overview:
              'GrooveTags bridges physical touchpoints and digital marketing measurement inside one unified link management and NFC infrastructure platform.',
            problem:
              'Marketers and businesses often lose visibility between offline interactions (posters, packaging, NFC tags, events) and digital campaign attribution, scattering links, QR codes, and UTM parameters across disconnected tools.',
            approach:
              'Built as a measurement-first platform combining short smart links, dynamic QR generation, NFC workflows, structured UTM tracking, and deep linking so campaigns can route cleanly and capture click, source, geo, and device context.',
            highlights: [
              'Unified short-link, dynamic QR code, and NFC tag management',
              'Structured UTM tracking and attribution-oriented routing',
              'Mobile deep linking across physical and digital channels',
              'Context-aware targeting and click analytics architecture',
            ],
            role: 'Founder & Product Builder',
            statusLabel: 'Live Platform',
          },
        },
        {
          id: 'light-of-israel',
          index: '02',
          title: 'LIGHT OF ISRAEL',
          tagline: 'Stories & Interactive Photo Mosaic',
          url: VERIFIED_LINKS.lightOfIsrael,
          displayUrl: 'lightofisrael.world',
          accent: '#397BFF',
          accentSoft: 'rgba(57, 123, 255, 0.2)',
          shortDescription:
            'A digital initiative bringing people together through light, personal stories and an interactive photo mosaic.',
          focus: ['Community', 'Digital storytelling', 'Social impact', 'Interactive experiences'],
          tags: ['Community', 'Storytelling', 'Interactive Mosaic', 'Social Impact', 'Web Experience'],
          caseStudy: {
            overview:
              'Light of Israel is an interactive digital initiative designed to connect people around personal stories and shared visual presence through a living photo mosaic.',
            problem:
              'Digital spaces often feel fragmented and fleeting. Meaningful community initiatives need a calm, resonant visual canvas where individual contributions visibly become part of something larger.',
            approach:
              'Structured around light as a unifying metaphor, pairing personal story entries with an interactive mosaic format that invites participation, exploration, and emotional connection.',
            highlights: [
              'Interactive photo mosaic connecting individual moments into a shared visual field',
              'Story-first editorial flow built around dignity and community connection',
              'Accessible web experience designed for broad global participation',
              'Clear narrative identity centered on unity, resilience, and light',
            ],
            role: 'Creator & Initiative Lead',
            statusLabel: 'Live Initiative',
          },
        },
        {
          id: 'yofi3d',
          index: '03',
          title: 'YOFI3D',
          tagline: 'Digital Designs to Physical Products',
          url: VERIFIED_LINKS.yofi3d,
          displayUrl: 'tsurevd.github.io/yofi3d-site',
          accent: '#7BA4FF',
          accentSoft: 'rgba(123, 164, 255, 0.18)',
          shortDescription:
            'A creative project focused on 3D printing, personalization and turning digital designs into physical products.',
          focus: ['3D production', 'Product design', 'Entrepreneurship'],
          tags: ['3D Printing', 'Personalization', 'Physical Products', 'Interactive Customizer', 'NFC Stands'],
          caseStudy: {
            overview:
              'Yofi3D explores the transition from digital concept to tangible product—combining additive manufacturing, personalized product design, and interactive web presentation.',
            problem:
              'Turning digital ideas into customized physical goods usually requires clunky back-and-forth messaging and leaves customers unable to visualize personalized results before production.',
            approach:
              'Created a live storefront and interactive product customization experience focused on personalized 3D-printed objects—connecting digital previews directly with physical production workflows.',
            highlights: [
              'Interactive web storefront showcasing personalized 3D-printed products',
              'Workflow bridging digital design files with real-world 3D fabrication',
              'Explores NFC-enabled physical objects alongside custom aesthetics',
              'Hands-on product entrepreneurship from prototyping to customer presentation',
            ],
            role: 'Creator & Maker',
            statusLabel: 'Live Showcase',
          },
        },
      ],
    },
    studio: {
      eyebrow: "04 / DAN'S AI CREATIVE LAB",
      title: "DAN'S AI CREATIVE LAB",
      subtitle:
        'A focused creative studio powered directly by the official @higgsfield/client SDK through server-side Cloudflare Worker routes.',
      authNote:
        'No mock generations or simulated AI outputs. Authenticate securely on the server using either Owner Workspace mode or your own Higgsfield API credentials.',
      ownerModeTab: 'Owner Workspace',
      apiKeyTab: 'Higgsfield API Key',
      connectTitle: 'Connect Higgsfield Workspace',
      connectSubtitle:
        "Higgsfield's developer API authenticates server-side via KEY_ID:KEY_SECRET (no public third-party OAuth flow). Credentials stay encrypted server-side in an HttpOnly cookie and never reach browser storage.",
      ownerPassphraseLabel: 'Owner Passphrase',
      ownerPassphrasePlaceholder: 'Enter studio owner passphrase',
      ownerUnlockBtn: 'Unlock Owner Lab',
      ownerUnavailable:
        'Owner mode requires HF_CREDENTIALS and STUDIO_OWNER_PASSPHRASE configured as Cloudflare Worker secrets. You can still connect your own Higgsfield API key.',
      keyIdLabel: 'Higgsfield Key ID',
      keySecretLabel: 'Higgsfield Key Secret',
      connectKeyBtn: 'Verify & Connect',
      connecting: 'Verifying with Higgsfield…',
      disconnectBtn: 'Disconnect',
      connectedAsOwner: 'Connected · Owner Workspace',
      connectedAsKey: 'Connected · Personal API Key',
      encryptionMissingWarning:
        'SESSION_SECRET is not configured on this server yet. Set it via wrangler secret put SESSION_SECRET to enable encrypted API-key sessions.',
      creditsTitle: 'API Usage & Balance',
      creditsExplanation:
        'Higgsfield Cloud API bills from a prepaid USD balance managed at open.higgsfield.ai rather than exposing a direct balance endpoint. Below is real usage telemetry from GET /models/usage (last 30 days) plus live pre-run cost estimates.',
      manageBalanceLink: 'Manage balance at open.higgsfield.ai',
      usageCompleted: 'Completed (30d)',
      usageEstimatedUsd: 'Est. Spend (30d)',
      refreshUsage: 'Refresh usage',
      modeImage: 'Image Generation',
      modeVideo: 'Video Generation',
      modelLabel: 'Model Endpoint',
      promptLabel: 'Creative Prompt',
      promptPlaceholder:
        'Describe the visual concept, lighting, lens, mood, and composition…',
      aspectRatioLabel: 'Aspect Ratio',
      durationLabel: 'Duration',
      resolutionLabel: 'Resolution',
      estimateBtn: 'Estimate Cost',
      estimating: 'Estimating…',
      estimatedCostLabel: 'Est. API cost',
      generateBtn: 'Generate via Higgsfield',
      submitting: 'Submitting job…',
      cancelBtn: 'Cancel job',
      historyTitle: 'Generation History',
      historyEmpty:
        'No generations yet in this browser. Real Higgsfield jobs you submit will appear here with live status, preview, and download controls.',
      clearHistory: 'Clear local list',
      downloadBtn: 'Download',
      openFullBtn: 'Open',
      statusLabels: {
        queued: 'Queued',
        in_progress: 'Generating…',
        completed: 'Completed',
        failed: 'Failed',
        nsfw: 'Filtered (NSFW)',
      },
      sdkDisclosure: 'Powered by official @higgsfield/client/v2 (server-side only)',
    },
    thinking: {
      eyebrow: '05 / EXPLORE MY THINKING',
      headline: 'IDEAS, FRAMEWORKS & NOTES.',
      subtitle: 'Six domains shaping how I spot opportunities, test hypotheses, and build products.',
      principleLabel: 'Guiding Principle',
      items: [
        {
          id: 'business-opportunities',
          index: '01',
          title: 'Business Opportunities',
          summary: 'Spotting friction before it becomes obvious.',
          editorial:
            'Strong businesses usually begin where people quietly accept unnecessary effort—fragmented workflows, opaque pricing, or clunky handoffs between online and offline worlds. Curiosity plus observation uncovers real openings.',
          principle: 'Fall in love with the friction, not your first solution.',
          tags: ['Discovery', 'Market Gaps', 'Timing'],
        },
        {
          id: 'marketing-growth',
          index: '02',
          title: 'Marketing & Growth',
          summary: 'Distribution is part of the product.',
          editorial:
            'Great products rarely win on features alone. Clarity of message, measurable touchpoints, smart links, and genuine resonance turn attention into compounding momentum.',
          principle: 'Every channel deserves clean measurement from day one.',
          tags: ['Positioning', 'Attribution', 'Distribution'],
        },
        {
          id: 'data-driven-decisions',
          index: '03',
          title: 'Data-Driven Decisions',
          summary: 'Evidence beats volume in the room.',
          editorial:
            'Analytics is only valuable when it narrows a decision. Cohort retention, segmentation, funnel clarity, and honest baselines reveal what deserves more energy—and what should stop.',
          principle: 'Measure what changes behavior, not vanity totals.',
          tags: ['Analytics', 'Cohorts', 'Experimentation'],
        },
        {
          id: 'ai-automation',
          index: '04',
          title: 'AI & Automation',
          summary: 'Multiplying leverage for small teams.',
          editorial:
            'AI removes repetitive drag across research, creative production, prototyping, and operations. The real advantage belongs to builders who pair AI speed with human taste and judgment.',
          principle: 'Automate the repeatable; sharpen the creative core.',
          tags: ['Leverage', 'Workflows', 'Generative AI'],
        },
        {
          id: 'product-development',
          index: '05',
          title: 'Product Development',
          summary: 'Shipping tight loops into the real world.',
          editorial:
            'Ideas stay abstract until someone taps, scans, clicks, or holds them. Rapid iteration—whether in web software or 3D-printed objects—turns speculation into real feedback.',
          principle: 'Ship small, observe honestly, refine relentlessly.',
          tags: ['Iteration', 'UX Craft', 'Prototyping'],
        },
        {
          id: 'israeli-startup-ecosystem',
          index: '06',
          title: 'Israeli Startup Ecosystem',
          summary: 'Directness, resilience, and global reach.',
          editorial:
            'Building from Israel shapes how you think: small domestic market means thinking globally early, direct feedback speeds up learning, and resourcefulness keeps execution sharp.',
          principle: 'Move with urgency, stay grounded, build for the world.',
          tags: ['Tel Aviv', 'Global Mindset', 'Resilience'],
        },
      ],
    },
    contact: {
      eyebrow: '06 / CONTACT',
      headline: "HAVE AN IDEA? LET'S BUILD IT.",
      text: "I'm always interested in meeting entrepreneurs, exchanging ideas, exploring opportunities and building something meaningful together.",
      contactBtn: 'Contact Me',
      linkedinBtn: 'LinkedIn',
      githubBtn: 'GitHub',
      locationLabel: 'Tel Aviv, Israel',
      emailNote: 'Direct email intentionally omitted until a dedicated public address is added.',
      drawer: {
        title: 'Start a conversation',
        subtitle:
          'Compose your note below. Since no public email address is published yet, copy your message and send it directly via LinkedIn.',
        nameLabel: 'Your Name',
        namePlaceholder: 'Alex Cohen',
        topicLabel: 'Topic',
        topics: [
          'Collaboration / Venture Idea',
          'GrooveTags / Marketing Tech',
          'Product & Data Consulting',
          'Yofi3D / Creative Production',
          'Just Saying Hello',
        ],
        messageLabel: 'Message',
        messagePlaceholder: 'Share what you are building or the idea you want to explore…',
        copyBtn: 'Copy message',
        copiedBtn: 'Copied to clipboard',
        openLinkedinBtn: 'Open LinkedIn to send',
        disclaimer: 'Nothing is stored on a server—your note stays right in your browser until you send it on LinkedIn.',
      },
    },
    closing: {
      eyebrow: 'FINAL THOUGHT',
      headline: 'IF NOT NOW, WHEN?',
      subline: 'Build something meaningful.',
      backToTop: 'Back to top',
    },
    footer: {
      rights: '© 2026 Dan Tsurev',
      location: 'Tel Aviv, Israel',
      positioning: 'Entrepreneurship × Business × Data × Marketing × AI × Technology',
    },
  },
  ru: {
    meta: {
      title: 'Dan Tsurev — Предприниматель, Product Builder & AI Studio',
      description:
        'Цифровая штаб-квартира Дана Цурева — предпринимателя из Израиля, создающего продукты на стыке бизнеса, данных, маркетинга, ИИ и технологий.',
    },
    nav: {
      about: 'Обо мне',
      philosophy: 'Философия',
      projects: 'Проекты',
      studio: 'AI Лаборатория',
      thinking: 'Мышление',
      contact: 'Контакт',
      cta: 'Обсудить идею',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },
    loader: {
      tagline: 'Бизнес × Данные × ИИ',
      status: 'Запуск цифровой штаб-квартиры',
    },
    hero: {
      eyebrow: 'ТЕЛЬ-АВИВ, ИЗРАИЛЬ · ЦИФРОВАЯ ШТАБ-КВАРТИРА',
      name: 'DAN TSUREV',
      headlineLine1: 'Я НЕ ПРОСТО СЛЕДУЮ ЗА ИДЕЯМИ.',
      headlineLine2: 'Я ИХ СОЗДАЮ.',
      subtitle: 'Предприниматель. Product Builder. Энтузиаст бизнеса и технологий.',
      supporting:
        'Работаю в Израиле. Ищу возможности, создаю цифровые продукты и соединяю бизнес-идеи с технологиями.',
      keywords: ['БИЗНЕС', 'ИИ', 'ДАННЫЕ', 'РОСТ', 'ИДЕИ'],
      ctaPrimary: 'Смотреть проекты',
      ctaSecondary: 'Создадим что-то вместе',
      scrollHint: 'Листайте вниз',
      portraitCaption: 'Дан Цурев',
      portraitLocation: '32.0853° N, 34.7818° E',
    },
    about: {
      eyebrow: '01 / ОБО МНЕ',
      headline: 'ПРЕВРАЩАЮ ИДЕИ В РЕАЛЬНОСТЬ.',
      paragraphs: [
        'Я развивающийся предприниматель в Израиле: исследую рыночные возможности и создаю проекты на стыке бизнеса, маркетинга, аналитики и современных технологий.',
        'Мне нравится превращать идеи в реальные продукты, находить нестандартные решения и создавать полезные инструменты для людей и бизнеса.',
        'Я верю в инициативу, постоянное обучение и смелость экспериментировать.',
        'Моя цель — не просто находить возможности, а превращать их во что-то действительно значимое.',
      ],
      pillarLabel: 'Предпринимательство × Бизнес × Данные × Маркетинг × ИИ × Технологии',
      portraitBadge: 'Founder & Builder',
      portraitNote: 'Превращаю любопытство в работающие цифровые и физические продукты из Израиля.',
      timelineTitle: 'НАПРАВЛЕНИЯ, НА СТЫКЕ КОТОРЫХ Я РАБОТАЮ',
      timeline: [
        {
          index: '01',
          title: 'Бизнес и маркетинг',
          subtitle: 'Дистрибуция и позиционирование',
          description:
            'Понимание реальных задач клиентов, ясная ценность продукта и связь между тем, что мы создаём, и тем, как люди это находят.',
          tags: ['Go-to-Market', 'Атрибуция', 'Стратегия'],
        },
        {
          index: '02',
          title: 'Данные и аналитика',
          subtitle: 'Мышление через измерения',
          description:
            'База в веб-аналитике, SQL, Python, когортном и RFM-анализе и BI-дашбордах — решения опираются на факты, а не догадки.',
          tags: ['SQL', 'Python', 'Looker / Power BI / Tableau'],
        },
        {
          index: '03',
          title: 'Цифровые продукты',
          subtitle: 'От концепции до релиза',
          description:
            'Проектирование и запуск веб-платформ, интерактивных сервисов и гибридных решений на стыке цифрового и физического мира.',
          tags: ['TypeScript', 'React', 'Product UX'],
        },
        {
          index: '04',
          title: 'ИИ и автоматизация',
          subtitle: 'Современный рычаг роста',
          description:
            'Интеграция генеративных медиа, автоматизации процессов и ИИ-инструментов, чтобы создавать быстрее и смелее.',
          tags: ['Генеративные медиа', 'Higgsfield SDK', 'Автоматизация'],
        },
        {
          index: '05',
          title: 'Предпринимательство в Израиле',
          subtitle: 'Скорость и устойчивость',
          description:
            'Развитие проектов в экосистеме скорости, находчивости и глобальных амбиций — независимые продукты с реальным смыслом.',
          tags: ['Тель-Авив', 'Независимые проекты', 'Эксперименты'],
        },
      ],
    },
    philosophy: {
      eyebrow: '02 / МОЯ ФИЛОСОФИЯ',
      attribution: 'ГИЛЛЕЛЬ СТАРШИЙ · ПИРКЕЙ АВОТ 1:14',
      lines: [
        'Если не я для себя, то кто для меня?',
        'Но если я только для себя, что я такое?',
        'И если не сейчас, то когда?',
      ],
      hebrewLines: [
        'אם אין אני לי, מי לי?',
        'וכשאני לעצמי, מה אני?',
        'ואם לא עכשיו, אימתי?',
      ],
      reflection:
        'Ответственность начинается с инициативы. Смысл рождается из пользы для других. Движение начинается, когда перестаёшь ждать.',
    },
    projects: {
      eyebrow: '03 / ИЗБРАННЫЕ ПРОЕКТЫ',
      headline: 'РЕАЛЬНЫЕ ПРОДУКТЫ И ЗАПУСКИ.',
      subtitle:
        'Проекты на стыке маркетинговой инфраструктуры, историй сообщества и персонализированной 3D-печати. Никаких выдуманных цифр — только то, что реально создано.',
      visitLabel: 'Открыть проект',
      caseStudyLabel: 'Кейс',
      closeLabel: 'Закрыть',
      focusLabel: 'Ключевой фокус',
      overviewLabel: 'Обзор',
      problemLabel: 'Задача',
      approachLabel: 'Подход',
      highlightsLabel: 'Ключевые возможности',
      items: [
        {
          id: 'groovetags',
          index: '01',
          title: 'GROOVETAGS',
          tagline: 'Ссылки, QR и NFC с упором на аналитику',
          url: VERIFIED_LINKS.groovetags,
          displayUrl: 'gtags.link',
          accent: '#245BFF',
          accentSoft: 'rgba(36, 91, 255, 0.22)',
          shortDescription:
            'Маркетинговая платформа, объединяющая умные ссылки, QR-коды, NFC, UTM-трекинг, deep linking и атрибуцию.',
          focus: ['Маркетинговая аналитика', 'Инфраструктура трекинга', 'Measurement-first deep linking'],
          tags: ['Smart Links', 'QR-коды', 'NFC', 'UTM', 'Deep Linking', 'Атрибуция'],
          caseStudy: {
            overview:
              'GrooveTags связывает физические точки касания и цифровую маркетинговую аналитику в единой платформе управления ссылками, QR и NFC.',
            problem:
              'Бизнесы и маркетологи часто теряют прозрачность между офлайн-взаимодействием (постеры, упаковка, NFC-метки, события) и цифровой атрибуцией, разбрасывая ссылки, QR и UTM по разным инструментам.',
            approach:
              'Платформа строится вокруг измеримости: короткие умные ссылки, динамические QR-коды, NFC-сценарии, структурированный UTM-трекинг и deep linking с учётом источника, географии и устройства.',
            highlights: [
              'Единое управление умными ссылками, QR-кодами и NFC-метками',
              'Структурированный UTM-трекинг и атрибуционная маршрутизация',
              'Мобильный deep linking между офлайном и цифровыми каналами',
              'Архитектура аналитики кликов и контекстного таргетинга',
            ],
            role: 'Основатель и Product Builder',
            statusLabel: 'Активная платформа',
          },
        },
        {
          id: 'light-of-israel',
          index: '02',
          title: 'LIGHT OF ISRAEL',
          tagline: 'Истории и интерактивная фотомозаика',
          url: VERIFIED_LINKS.lightOfIsrael,
          displayUrl: 'lightofisrael.world',
          accent: '#397BFF',
          accentSoft: 'rgba(57, 123, 255, 0.2)',
          shortDescription:
            'Цифровая инициатива, объединяющая людей через свет, личные истории и интерактивную фотомозаику.',
          focus: ['Сообщество', 'Цифровой сторителлинг', 'Социальное влияние', 'Интерактивный опыт'],
          tags: ['Сообщество', 'Истории', 'Фотомозаика', 'Social Impact', 'Веб-опыт'],
          caseStudy: {
            overview:
              'Light of Israel — интерактивная цифровая инициатива, созданная, чтобы соединять людей через личные истории и живую общую фотомозаику.',
            problem:
              'Цифровое пространство часто ощущается фрагментированным. Сообществам нужно спокойное и выразительное пространство, где вклад каждого человека становится частью общего целого.',
            approach:
              'Образ света объединяет проект: личные истории соединяются с интерактивной мозаикой, приглашая к участию, исследованию и эмоциональному отклику.',
            highlights: [
              'Интерактивная фотомозаика, объединяющая отдельные моменты в общий образ',
              'Бережная редакционная подача личных историй',
              'Доступный веб-формат для широкого международного участия',
              'Цельная визуальная идея единства, стойкости и света',
            ],
            role: 'Создатель и руководитель инициативы',
            statusLabel: 'Активная инициатива',
          },
        },
        {
          id: 'yofi3d',
          index: '03',
          title: 'YOFI3D',
          tagline: 'От цифровых моделей к реальным вещам',
          url: VERIFIED_LINKS.yofi3d,
          displayUrl: 'tsurevd.github.io/yofi3d-site',
          accent: '#7BA4FF',
          accentSoft: 'rgba(123, 164, 255, 0.18)',
          shortDescription:
            'Креативный проект о 3D-печати, персонализации и превращении цифровых дизайнов в физические продукты.',
          focus: ['3D-производство', 'Дизайн продуктов', 'Предпринимательство'],
          tags: ['3D-печать', 'Персонализация', 'Физические продукты', 'Кастомайзер', 'NFC-стенды'],
          caseStudy: {
            overview:
              'Yofi3D исследует путь от цифровой модели к осязаемому изделию: 3D-печать, персонализированный дизайн и интерактивная витрина.',
            problem:
              'Создание кастомных физических вещей обычно требует долгой переписки и не даёт клиенту увидеть результат заранее.',
            approach:
              'Живая веб-витрина с интерактивным кастомайзером персонализированных 3D-изделий напрямую связывает цифровой превью-концепт с производством.',
            highlights: [
              'Интерактивная витрина персонализированных 3D-печатных изделий',
              'Связка цифровых файлов с реальным производственным процессом',
              'Эксперименты с NFC-функциями внутри физических объектов',
              'Полный цикл от прототипа до презентации клиенту',
            ],
            role: 'Создатель и мейкер',
            statusLabel: 'Живая витрина',
          },
        },
      ],
    },
    studio: {
      eyebrow: '04 / AI-ЛАБОРАТОРИЯ ДАНА',
      title: "DAN'S AI CREATIVE LAB",
      subtitle:
        'Интерактивная креативная студия, работающая напрямую через официальный SDK @higgsfield/client на сервере Cloudflare Workers.',
      authNote:
        'Никаких фейковых генераций и имитаций. Безопасная серверная авторизация: либо в режиме владельца, либо со своим API-ключом Higgsfield.',
      ownerModeTab: 'Вход владельца',
      apiKeyTab: 'API-ключ Higgsfield',
      connectTitle: 'Подключить Higgsfield Workspace',
      connectSubtitle:
        'Developer API Higgsfield использует серверные ключи KEY_ID:KEY_SECRET (публичного стороннего OAuth нет). Ключи шифруются на сервере в HttpOnly cookie и никогда не попадают в браузер.',
      ownerPassphraseLabel: 'Пароль владельца',
      ownerPassphrasePlaceholder: 'Введите пароль студии',
      ownerUnlockBtn: 'Открыть студию владельца',
      ownerUnavailable:
        'Для режима владельца нужно задать секреты HF_CREDENTIALS и STUDIO_OWNER_PASSPHRASE в Cloudflare Workers. Вы всё равно можете подключить собственный ключ Higgsfield.',
      keyIdLabel: 'Higgsfield Key ID',
      keySecretLabel: 'Higgsfield Key Secret',
      connectKeyBtn: 'Проверить и подключить',
      connecting: 'Проверка через Higgsfield…',
      disconnectBtn: 'Отключить',
      connectedAsOwner: 'Подключено · Режим владельца',
      connectedAsKey: 'Подключено · Личный API-ключ',
      encryptionMissingWarning:
        'На сервере не задан SESSION_SECRET. Выполните wrangler secret put SESSION_SECRET для включения зашифрованных сессий.',
      creditsTitle: 'Использование API и баланс',
      creditsExplanation:
        'Higgsfield Cloud API списывает средства с предоплаченного USD-баланса на open.higgsfield.ai и не отдаёт прямой эндпоинт остатка кошелька. Ниже показана реальная статистика из GET /models/usage (30 дней) и расчёт стоимости перед запуском.',
      manageBalanceLink: 'Управление балансом на open.higgsfield.ai',
      usageCompleted: 'Выполнено (30 дн.)',
      usageEstimatedUsd: 'Оценка расхода (30 дн.)',
      refreshUsage: 'Обновить статистику',
      modeImage: 'Генерация изображений',
      modeVideo: 'Генерация видео',
      modelLabel: 'Модель / эндпоинт',
      promptLabel: 'Творческий промпт',
      promptPlaceholder: 'Опишите сцену, свет, камеру, настроение и композицию…',
      aspectRatioLabel: 'Формат',
      durationLabel: 'Длительность',
      resolutionLabel: 'Разрешение',
      estimateBtn: 'Оценить стоимость',
      estimating: 'Расчёт…',
      estimatedCostLabel: 'Оценка API',
      generateBtn: 'Сгенерировать в Higgsfield',
      submitting: 'Отправка задачи…',
      cancelBtn: 'Отменить',
      historyTitle: 'История генераций',
      historyEmpty:
        'В этом браузере пока нет генераций. Реальные задачи Higgsfield появятся здесь со статусом, превью и кнопкой скачивания.',
      clearHistory: 'Очистить список',
      downloadBtn: 'Скачать',
      openFullBtn: 'Открыть',
      statusLabels: {
        queued: 'В очереди',
        in_progress: 'Генерация…',
        completed: 'Готово',
        failed: 'Ошибка',
        nsfw: 'Отфильтровано (NSFW)',
      },
      sdkDisclosure: 'Работает на официальном @higgsfield/client/v2 (только сервер)',
    },
    thinking: {
      eyebrow: '05 / КАК Я МЫСЛЮ',
      headline: 'ИДЕИ, ПРИНЦИПЫ И ЗАМЕТКИ.',
      subtitle: 'Шесть областей, которые формируют мой подход к поиску возможностей и созданию продуктов.',
      principleLabel: 'Ключевой принцип',
      items: [
        {
          id: 'business-opportunities',
          index: '01',
          title: 'Бизнес-возможности',
          summary: 'Замечать трение раньше, чем оно станет очевидным.',
          editorial:
            'Сильные продукты обычно рождаются там, где люди привыкли к лишним усилиям: разрозненным процессам, непрозрачным ценам или разрыву между офлайном и онлайном.',
          principle: 'Влюбляйтесь в проблему, а не в первую догадку.',
          tags: ['Поиск ниш', 'Рынок', 'Тайминг'],
        },
        {
          id: 'marketing-growth',
          index: '02',
          title: 'Маркетинг и рост',
          summary: 'Дистрибуция — это часть продукта.',
          editorial:
            'Функции сами по себе редко побеждают. Ясный месседж, измеримые каналы, умные ссылки и живой отклик превращают внимание в устойчивый рост.',
          principle: 'Каждый канал должен измеряться с первого дня.',
          tags: ['Позиционирование', 'Атрибуция', 'Рост'],
        },
        {
          id: 'data-driven-decisions',
          index: '03',
          title: 'Решения на основе данных',
          summary: 'Факты важнее громкого мнения.',
          editorial:
            'Аналитика полезна тогда, когда помогает выбрать действие. Когорты, сегментация и чистые метрики показывают, во что стоит вкладываться, а что остановить.',
          principle: 'Измеряйте то, что меняет решения.',
          tags: ['Аналитика', 'Когорты', 'Эксперименты'],
        },
        {
          id: 'ai-automation',
          index: '04',
          title: 'ИИ и автоматизация',
          summary: 'Кратное усиление маленькой команды.',
          editorial:
            'ИИ снимает рутину в исследованиях, продакшене и прототипировании. Но преимущество получают те, кто соединяет скорость ИИ со вкусом и суждением.',
          principle: 'Автоматизируйте рутину, усиливайте творческое ядро.',
          tags: ['Рычаг', 'Процессы', 'Генеративный ИИ'],
        },
        {
          id: 'product-development',
          index: '05',
          title: 'Разработка продуктов',
          summary: 'Короткие циклы запуска в реальный мир.',
          editorial:
            'Идея абстрактна, пока её не откроют, не отсканируют или не возьмут в руки. Быстрая итерация — в софте или 3D-печати — даёт честную обратную связь.',
          principle: 'Запускайте малое, наблюдайте честно, улучшайте постоянно.',
          tags: ['Итерации', 'UX', 'Прототипы'],
        },
        {
          id: 'israeli-startup-ecosystem',
          index: '06',
          title: 'Стартап-экосистема Израиля',
          summary: 'Прямота, стойкость и глобальный масштаб.',
          editorial:
            'Небольшой внутренний рынок учит мыслить глобально с самого старта, прямая обратная связь ускоряет рост, а находчивость помогает двигаться вперёд.',
          principle: 'Действовать быстро, думать масштабно, создавать с пользой.',
          tags: ['Тель-Авив', 'Глобальный фокус', 'Стойкость'],
        },
      ],
    },
    contact: {
      eyebrow: '06 / КОНТАКТЫ',
      headline: 'ЕСТЬ ИДЕЯ? ДАВАЙТЕ СОЗДАДИМ ЕЁ.',
      text: 'Я всегда открыт к знакомству с предпринимателями, обмену идеями, поиску возможностей и совместным значимым проектам.',
      contactBtn: 'Написать мне',
      linkedinBtn: 'LinkedIn',
      githubBtn: 'GitHub',
      locationLabel: 'Тель-Авив, Израиль',
      emailNote: 'Email намеренно не указан до добавления отдельного публичного адреса.',
      drawer: {
        title: 'Начать диалог',
        subtitle:
          'Напишите сообщение ниже. Поскольку публичный email пока не указан, скопируйте текст и отправьте его напрямую в LinkedIn.',
        nameLabel: 'Ваше имя',
        namePlaceholder: 'Алекс Коэн',
        topicLabel: 'Тема',
        topics: [
          'Коллаборация / идея проекта',
          'GrooveTags / Marketing Tech',
          'Продукт и аналитика',
          'Yofi3D / креативное производство',
          'Просто познакомиться',
        ],
        messageLabel: 'Сообщение',
        messagePlaceholder: 'Расскажите, что вы создаёте или какую идею хотите обсудить…',
        copyBtn: 'Скопировать текст',
        copiedBtn: 'Скопировано',
        openLinkedinBtn: 'Открыть LinkedIn',
        disclaimer: 'Текст не отправляется на сервер — он остаётся в браузере, пока вы сами не отправите его в LinkedIn.',
      },
    },
    closing: {
      eyebrow: 'ФИНАЛЬНАЯ МЫСЛЬ',
      headline: 'ЕСЛИ НЕ СЕЙЧАС, ТО КОГДА?',
      subline: 'Build something meaningful.',
      backToTop: 'Наверх',
    },
    footer: {
      rights: '© 2026 Дан Цурев',
      location: 'Тель-Авив, Израиль',
      positioning: 'Предпринимательство × Бизнес × Данные × Маркетинг × ИИ × Технологии',
    },
  },
}

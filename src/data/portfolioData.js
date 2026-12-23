export const portfolioData = {
  meta: {
    name: 'Galih Taufik Akbar',
    role: 'International Relations Graduate · AI Agents & Policy',
    location: 'Jakarta, Indonesia · Global Affairs & AI',
    email: 'galihtfkakbr22@gmail.com',
    portraitSrc: '/assets/user-portrait.png',
    portraitPaperCutSrc: '/assets/user-portrait-paper-cut.png',
    portraitPaperCutColorSrc: '/assets/user-portrait-paper-cut-color.png',
    portraitColorSrc: '/assets/user-portrait-color.png',
    socials: [
      { id: 'github', label: 'GitHub', href: 'https://github.com/galihtfk' },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/galih-taufik-akbar-393863430/',
      },
    ],
  },

  hero: {
    lineOne: 'Global',
    lineTwo: 'Policy Analyst',
    subtitle:
      'International Relations graduate exploring AI agents to transform geopolitical intelligence, policy analysis, and diplomatic simulation.',
    unBuildingCutoutSrc: '/assets/hero-un-building-cut.png',
    buildingCutoutSrc: '/assets/hero-building-angled-cut.png',
  },

  darkBeat: {
    eyebrow: 'Perspective',
    manifestoParts: [
      { text: 'Diplomacy meets intelligence, uniting ', accent: false },
      { text: 'geopolitical rigor', accent: true },
      { text: ' with ', accent: false },
      { text: 'AI agents', accent: true },
      { text: ' to decode a faster world.', accent: false },
    ],
  },

  works: {
    heading: 'Projects',
    categories: ['All', 'AI Agent', 'Policy RAG', 'Multi-Agent'],
    projects: [
      {
        id: 'geopulse-intelligence',
        caseNo: '01',
        year: '2026',
        title: 'GeoPulse — Geopolitical Situation Desk',
        category: 'AI Agent',
        subtitleTag: 'AI Agent · Geopolitical Intelligence',
        client: 'Personal AI × IR Project',
        role: 'Creator & System Architect',
        duration: 'In Development · GitHub',
        summary:
          'Sovereign geopolitical intelligence & sentiment desk running a 4-stage AI dispatch pipeline (Ingest → Dedupe → Score Polarity → Synthesize Brief) backed by relational PostgreSQL.',
        video: '/assets/videos/geopulse-demo.mp4',
        image: '/assets/work-media-collage.png',
        aspect: 'aspect-video',
        problem:
          'Tracking diplomatic escalation, regional sentiment shifts, and actor dynamics across global news feeds manually is slow and prone to narrative bias.',
        approach:
          'Built an autonomous 4-stage LLM dispatch cycle backed by a 9-table PostgreSQL database that scores diplomatic polarity across 5 regional theaters, tracks sentiment velocity, and generates structured classified dossiers.',
        outcome:
          'Working full-stack prototype on GitHub featuring live dispatch cycles, regional polarity charts, actor matrices, and source-grounded intelligence briefs.',
        stack: ['AI Agents', 'PostgreSQL (9 Tables)', 'LLM Pipeline', 'Sentiment Velocity'],
        crtSlides: [
          {
            channel: 'CH 01 · DISPATCH CYCLE',
            caption: '4-stage automated pipeline: Ingest News → Filter & Dedupe → Score Polarity → Synthesize Brief.',
            stat: '4-STAGE',
            statLabel: 'Autonomous AI dispatch',
          },
          {
            channel: 'CH 02 · REGIONAL DESK',
            caption: 'Tracks diplomatic polarity across Europe, Americas, Indo-Pacific, Middle East, and Global feeds.',
            stat: '9 TBL',
            statLabel: 'Relational PostgreSQL schema',
          },
          {
            channel: 'CH 03 · DOSSIER VIEW',
            caption: 'Executive IR briefings with extracted state actors, risk level, and raw source excerpts.',
            stat: 'GITHUB',
            statLabel: 'In active development',
          },
        ],
        repoUrl: 'https://github.com/galihtfk',
      },
      {
        id: 'treaty-analyzer-rag',
        caseNo: '02',
        year: '2026',
        title: 'Treaty Analyzer — Policy & Compliance RAG',
        category: 'Policy RAG',
        subtitleTag: 'Policy RAG · Compliance Gap Analysis',
        client: 'Personal AI × IR Project',
        role: 'Creator & Policy Researcher',
        duration: 'In Development · GitHub',
        summary:
          'AI-powered policy comparison workspace indexing international treaties (EU AI Act) against domestic regulations (UU PDP) with clickable PDF clause citations and an agentic Compliance Gap Matrix.',
        video: '/assets/videos/treaty-analyzer-demo.mp4',
        image: '/assets/work-editorial-collage.png',
        aspect: 'aspect-video',
        problem:
          'Cross-checking international hard law against domestic legislation requires painstakingly tracing individual articles across hundreds of pages of legal PDFs.',
        approach:
          'Engineered a document-grounded RAG assistant with clickable citation pills that jump directly to highlighted source articles in a split PDF viewer, paired with an automated Agentic Gap Analysis matrix.',
        outcome:
          'Interactive prototype on GitHub comparing EU AI Act (2024/1689) and Indonesia UU PDP (27/2022) with instant Markdown & CSV gap-matrix exports.',
        stack: ['Policy RAG', 'PDF Citation Viewer', 'Agentic Gap Matrix', 'Treaty Law'],
        crtSlides: [
          {
            channel: 'CH 01 · PDF INDEXING',
            caption: 'Uploads and classifies International Instruments vs. Domestic Legislation.',
            stat: 'RAG',
            statLabel: 'Clause-level indexing',
          },
          {
            channel: 'CH 02 · LIVE CITATIONS',
            caption: 'Click any citation badge to highlight the exact article inside the side-by-side PDF viewer.',
            stat: 'ART. 50',
            statLabel: 'Direct source highlighting',
          },
          {
            channel: 'CH 03 · GAP MATRIX',
            caption: 'Agentic compliance table flagging Aligned, Partially Aligned, and Gap clauses with CSV/MD export.',
            stat: 'MD/CSV',
            statLabel: 'Exportable policy matrix',
          },
        ],
        repoUrl: 'https://github.com/galihtfk',
      },
      {
        id: 'multi-agent-diplomatic-simulator',
        caseNo: '03',
        year: '2026',
        title: 'DIPLOMATICA — Multi-Agent Diplomatic Simulator',
        category: 'Multi-Agent',
        subtitleTag: 'Multi-Agent AI · Game Theory',
        client: 'Personal AI × IR Project',
        role: 'Creator & Simulation Architect',
        duration: 'In Development · GitHub',
        summary:
          'Auto-Gen & Game Theory multi-agent negotiation simulator where AI state-actor delegations debate multilateral treaties (COP, UNSC, WTO, Geneva LAWS), track Trust & BATNA, amend live draft clauses, and reach formal consensus.',
        video: '/assets/videos/diplomatica-demo.mp4',
        image: '/assets/work-fintech-collage.png',
        aspect: 'aspect-video',
        problem:
          'Traditional static policy papers rarely capture how dynamic bargaining, BATNA thresholds, shifting coalitions, and strategic red lines unfold inside real multilateral talks.',
        approach:
          'Engineered a turn-based multi-agent chamber with Mediator/Chair and Delegate modes, per-actor Trust/BATNA telemetry, a live Consensus Meter, and real-time draft resolution clause amendments.',
        outcome:
          'Working interactive prototype on GitHub supporting 4 multilateral case templates, custom case creation, and live OpenAI-compatible AI endpoints.',
        stack: ['Multi-Agent AI', 'Game Theory Engine', 'BATNA & Trust', 'Diplomatic Theory'],
        crtSlides: [
          {
            channel: 'CH 01 · CASE CHAMBER',
            caption: '4 multilateral templates (COP, UNSC, WTO, Geneva LAWS) plus custom case builder.',
            stat: '4 CASES',
            statLabel: 'Multilateral negotiation scenarios',
          },
          {
            channel: 'CH 02 · GAME THEORY',
            caption: 'Autonomous delegations track Trust, BATNA, and Consensus Meter during clause bargaining.',
            stat: 'BATNA',
            statLabel: 'Live bargaining telemetry',
          },
          {
            channel: 'CH 03 · DRAFT & VOTE',
            caption: 'Real-time clause amendments in the Live Draft Resolution leading to formal voting.',
            stat: 'GITHUB',
            statLabel: 'In active development',
          },
        ],
        repoUrl: 'https://github.com/galihtfk',
      },
    ],
  },

  about: {
    eyebrow: 'About & Expertise',
    statement:
      'Bachelor of International Relations and AI agent enthusiast, bridging geopolitical research, multilateral diplomacy, and intelligent software systems.',
    floatingStickers: [
      { src: '/assets/sticker-megaphone.png', alt: 'Public diplomacy megaphone cutout', rotate: '-6deg', size: 'h-24 sm:h-32' },
      { src: '/assets/sticker-hand-pen.png', alt: 'Policy writing hand cutout', rotate: '4deg', size: 'h-20 sm:h-28' },
      { src: '/assets/sticker-globe.png', alt: 'Global affairs newspaper globe', rotate: '-4deg', size: 'h-20 sm:h-28' },
      { src: '/assets/sticker-clock.png', alt: 'Historical timeline clock cutout', rotate: '6deg', size: 'h-20 sm:h-28' },
      { src: '/assets/sticker-books.png', alt: 'International law books cutout', rotate: '-3deg', size: 'h-20 sm:h-28' },
    ],
    capabilities: [
      {
        num: '01',
        title: 'Geopolitical & Policy Analysis',
        description:
          'Tracking Indo-Pacific dynamics, multilateral treaties, and foreign-policy trade-offs with rigorous academic and empirical discipline.',
      },
      {
        num: '02',
        title: 'AI Agents & Research Workflows',
        description:
          'Designing multi-agent simulations, document-comparison pipelines, and automated OSINT tools that augment policy research.',
      },
      {
        num: '03',
        title: 'Diplomatic Simulation & Strategy',
        description:
          'Modeling negotiation incentives, coalition behavior, and crisis scenarios through both IR theory and agentic AI sandboxes.',
      },
      {
        num: '04',
        title: 'Strategic Writing & Communication',
        description:
          'Turning complex international developments and technical AI findings into crisp, readable policy briefs and essays.',
      },
    ],
    chronicle: [
      { year: '2026', role: 'AI × International Relations Builder & Analyst', org: 'Independent Research & GitHub Projects' },
      { year: '2025', role: 'B.A. in International Relations', org: 'Focus: Geopolitics, Diplomacy & Policy Analysis' },
      { year: '2024', role: 'Foreign Policy & Trade Research Intern', org: 'Regional Policy Institute, Jakarta' },
      { year: '2023', role: 'Head Delegate & Press Director', org: 'International Model United Nations (MUN)' },
    ],
  },

  contact: {
    projectTypes: [
      'AI × Policy Research',
      'AI Agent Collaboration',
      'Geopolitical Analysis',
      'Full-Time / Fellowship',
    ],
  },

  toolsStack: {
    eyebrow: 'Tools & AI Stack',
    logos: [
      { src: '/assets/logos/antigravity.png', alt: 'Antigravity', title: 'Antigravity' },
      { src: '/assets/logos/codex.png', alt: 'Codex', title: 'Codex' },
      { src: '/assets/logos/hermes-agent.png', alt: 'Hermes Agent', title: 'Hermes Agent' },
      { src: '/assets/logos/openclaw.png', alt: 'OpenClaw', title: 'OpenClaw' },
      { src: '/assets/logos/muse.jpg', alt: 'Muse', title: 'Muse' },
      { src: '/assets/logos/python.png', alt: 'Python', title: 'Python' },
      { src: '/assets/logos/JavaScript.png', alt: 'JavaScript', title: 'JavaScript' },
      { src: '/assets/logos/vs-code.png', alt: 'VS Code', title: 'VS Code' },
    ],
  },
};

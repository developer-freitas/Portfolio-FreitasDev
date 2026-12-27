export type Locale = 'pt' | 'en';

export type ProjectId = 'delta-bank' | 'talon' | 'armaggedon' | 'modo-foco';

export interface NavItem {
  id: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: ProjectId;
  name: string;
  stack: string;
  description: string;
  href: string;
  diagramLabel: string;
}

export interface SkillGroup {
  number: string;
  title: string;
  items: string;
}

export interface CredentialItem {
  text: string;
  year?: string;
}

export interface SiteContent {
  htmlLang: string;
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    items: NavItem[];
    languageGroupLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    homeLabel: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    statement: string;
    stack: string[];
    primaryCta: string;
    secondaryCta: string;
    emailLabel: string;
  };
  about: {
    number: string;
    label: string;
    heading: string;
    paragraphs: string[];
    statsTitle: string;
    stats: StatItem[];
  };
  projects: {
    number: string;
    label: string;
    heading: string;
    viewLabel: string;
    externalAriaSuffix: string;
    items: ProjectItem[];
  };
  skills: {
    number: string;
    label: string;
    heading: string;
    groups: SkillGroup[];
  };
  education: {
    number: string;
    label: string;
    heading: string;
    items: CredentialItem[];
  };
  contact: {
    number: string;
    label: string;
    heading: string;
    body: string;
    copyLabel: string;
    copiedLabel: string;
    copyAriaLabel: string;
    resumeCta: string;
    linkedinCta: string;
  };
  footer: {
    copyright: string;
  };
}

export const SITE_LINKS = {
  email: 'freitascontactdev@gmail.com',
  mailto: 'mailto:freitascontactdev@gmail.com',
  github: 'https://github.com/developer-freitas',
  linkedin: 'https://www.linkedin.com/in/dev-freitas',
  resume: '/curriculo.pdf',
} as const;

export const CONTENT: Record<Locale, SiteContent> = {
  pt: {
    htmlLang: 'pt-BR',
    meta: {
      title: 'Josué Freitas — Desenvolvedor Backend Júnior',
      description:
        'Portfólio de Josué Freitas, Desenvolvedor Backend Júnior em Manaus, AM. API, banco de dados, transação e dado em tempo real.',
    },
    skipToContent: 'Pular para o conteúdo principal',
    nav: {
      items: [
        { id: 'sobre', label: 'Sobre' },
        { id: 'projetos', label: 'Projetos' },
        { id: 'skills', label: 'Skills' },
        { id: 'formacao', label: 'Formação' },
        { id: 'contato', label: 'Contato' },
      ],
      languageGroupLabel: 'Selecionar idioma',
      openMenuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
      homeLabel: 'Voltar ao início',
    },
    hero: {
      eyebrow: 'MANAUS, AM · REMOTO PARA TODO O BRASIL',
      name: 'Josué Freitas.',
      role: 'Desenvolvedor Backend Júnior',
      statement:
        'Eu construo a parte do sistema que não pode quebrar: API, banco de dados, transação e dado em tempo real.',
      stack: ['Go', 'PostgreSQL', 'Docker', 'Node.js', 'TypeScript', 'APIs REST'],
      primaryCta: 'VER MEU TRABALHO',
      secondaryCta: 'BAIXAR CURRÍCULO',
      emailLabel: 'E-mail',
    },
    about: {
      number: '01',
      label: 'Sobre',
      heading: 'Construindo sistemas para funcionar e permanecer de pé.',
      paragraphs: [
        'Sou técnico em Informática pela Fundação Matias Machline. Aprendo construindo e publicando sistemas de verdade, com foco em backend.',
        'Meu critério em cada entrega é direto: funcionar, medir o que acontece e não quebrar o que já está de pé.',
      ],
      statsTitle: 'EM NÚMEROS',
      stats: [
        { value: 'Top 2,4%', label: 'OBI 2025, 165º entre 6.762' },
        { value: 'B2', label: 'inglês EF SET, leitura C2' },
        { value: '35+', label: 'releases publicadas' },
        { value: '4', label: 'projetos na vitrine' },
      ],
    },
    projects: {
      number: '02',
      label: 'Projetos',
      heading: 'Trabalhos publicados.',
      viewLabel: 'Ver projeto',
      externalAriaSuffix: '(abre em nova aba)',
      items: [
        {
          id: 'delta-bank',
          name: 'Delta Bank',
          stack: 'Go · PostgreSQL · Docker',
          description:
            'API bancária com contas, transferências e transações ACID, Clean Architecture e autenticação.',
          href: 'https://github.com/developer-freitas/Delta-Bank-Backend-In-Golang',
          diagramLabel: 'Diagrama conceitual de contas e transação ACID em banco de dados',
        },
        {
          id: 'talon',
          name: 'TALON',
          stack: 'TypeScript · ESP32 · Tempo real',
          description: 'Rastreamento em tempo real com telemetria IoT e dashboard.',
          href: 'https://github.com/developer-freitas/TALON',
          diagramLabel: 'Diagrama conceitual de telemetria ESP32 enviada a dashboard ao vivo',
        },
        {
          id: 'armaggedon',
          name: 'Armaggedon',
          stack: 'Arduino · Robótica · OBR 2026',
          description:
            'Robô seguidor de linha autônomo da OBR 2026, premiado em Inovação na etapa do Amazonas: sensores infravermelhos e de cor decidindo curva, obstáculo e rampa em tempo real, sem confiar em leitura isolada.',
          href: 'https://github.com/developer-freitas/Armaggedon',
          diagramLabel: 'Diagrama conceitual conectando sensores, Arduino Mega e motores',
        },
        {
          id: 'modo-foco',
          name: 'Modo Foco',
          stack: 'Python · CI/CD · Testes',
          description:
            'Aplicativo Windows publicado com dezenas de releases, lista fechada de segurança, RAM medida, atualização com permissão e testes automatizados.',
          href: 'https://developer-freitas.github.io/Modo-Foco/',
          diagramLabel: 'Diagrama conceitual de lista fechada, medição de RAM e testes automatizados',
        },
      ],
    },
    skills: {
      number: '03',
      label: 'Skills',
      heading: 'Base técnica por área.',
      groups: [
        {
          number: '01',
          title: 'Backend',
          items: 'Go, Node.js, TypeScript, APIs REST',
        },
        {
          number: '02',
          title: 'Banco de dados',
          items: 'PostgreSQL, SQL, transações ACID',
        },
        {
          number: '03',
          title: 'Infraestrutura',
          items: 'Docker, GitHub Actions, Vercel, Railway',
        },
        {
          number: '04',
          title: 'Qualidade',
          items: 'testes automatizados, revisão de risco',
        },
        {
          number: '05',
          title: 'Tempo real e IoT',
          items: 'telemetria ESP32, dashboards ao vivo',
        },
      ],
    },
    education: {
      number: '04',
      label: 'Formação e provas',
      heading: 'Formação e reconhecimentos.',
      items: [
        {
          text: 'Técnico em Informática, Fundação Matias Machline, concluído em 2026',
          year: '2026',
        },
        {
          text: 'OBI 2025, 165º entre 6.762, Programação Nível 2, top 2,4%',
          year: '2025',
        },
        {
          text: 'Prêmio Inovação em Robótica de Resgate, OBR 2026 (AM)',
          year: '2026',
        },
        {
          text: 'Bolsa de Iniciação Científica Jr. CNPq, PIC/OBMEP',
          year: '2022',
        },
        {
          text: 'Inglês B2 certificado pelo EF SET, leitura C2',
          year: '2026',
        },
      ],
    },
    contact: {
      number: '05',
      label: 'Contato',
      heading: 'Vamos conversar.',
      body: 'Buscando vaga backend júnior, remota ou em Manaus.',
      copyLabel: 'Copiar e-mail',
      copiedLabel: 'Copiado',
      copyAriaLabel: 'Copiar endereço de e-mail freitascontactdev@gmail.com',
      resumeCta: 'BAIXAR CURRÍCULO',
      linkedinCta: 'LINKEDIN',
    },
    footer: {
      copyright: '© 2026 Josué Freitas · Manaus, Brasil.',
    },
  },
  en: {
    htmlLang: 'en',
    meta: {
      title: 'Josué Freitas — Junior Backend Developer',
      description:
        'Portfolio of Josué Freitas, Junior Backend Developer based in Manaus, Brazil. APIs, databases, transactions and real-time data.',
    },
    skipToContent: 'Skip to main content',
    nav: {
      items: [
        { id: 'sobre', label: 'About' },
        { id: 'projetos', label: 'Projects' },
        { id: 'skills', label: 'Skills' },
        { id: 'formacao', label: 'Education' },
        { id: 'contato', label: 'Contact' },
      ],
      languageGroupLabel: 'Select language',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      homeLabel: 'Back to top',
    },
    hero: {
      eyebrow: 'MANAUS, AM · REMOTE ACROSS BRAZIL',
      name: 'Josué Freitas.',
      role: 'Junior Backend Developer',
      statement:
        'I build the part of the system that cannot break: APIs, databases, transactions and real-time data.',
      stack: ['Go', 'PostgreSQL', 'Docker', 'Node.js', 'TypeScript', 'REST APIs'],
      primaryCta: 'VIEW MY WORK',
      secondaryCta: 'DOWNLOAD RESUME',
      emailLabel: 'Email',
    },
    about: {
      number: '01',
      label: 'About',
      heading: 'Building systems to work and stay up.',
      paragraphs: [
        'I am an IT technician graduated from Fundação Matias Machline. I learn by building and shipping real systems, with a focus on backend development.',
        'My standard for every release is straightforward: make it work, measure what happens, and avoid breaking what is already running.',
      ],
      statsTitle: 'IN NUMBERS',
      stats: [
        { value: 'Top 2.4%', label: 'OBI 2025, 165th of 6,762' },
        { value: 'B2', label: 'EF SET English, C2 reading' },
        { value: '35+', label: 'published releases' },
        { value: '4', label: 'featured projects' },
      ],
    },
    projects: {
      number: '02',
      label: 'Projects',
      heading: 'Shipped work.',
      viewLabel: 'View project',
      externalAriaSuffix: '(opens in a new tab)',
      items: [
        {
          id: 'delta-bank',
          name: 'Delta Bank',
          stack: 'Go · PostgreSQL · Docker',
          description:
            'Banking API with accounts, transfers, ACID transactions, Clean Architecture and authentication.',
          href: 'https://github.com/developer-freitas/Delta-Bank-Backend-In-Golang',
          diagramLabel: 'Conceptual diagram of accounts and ACID database transaction',
        },
        {
          id: 'talon',
          name: 'TALON',
          stack: 'TypeScript · ESP32 · Real-time',
          description: 'Real-time tracking with IoT telemetry and a live dashboard.',
          href: 'https://github.com/developer-freitas/TALON',
          diagramLabel: 'Conceptual diagram of ESP32 telemetry streaming to a live dashboard',
        },
        {
          id: 'armaggedon',
          name: 'Armaggedon',
          stack: 'Arduino · Robotics · OBR 2026',
          description:
            'Autonomous line-follower robot from OBR 2026, Innovation award winner at the Amazonas stage: infrared and color sensors deciding curves, obstacles and ramps in real time, never trusting a single reading.',
          href: 'https://github.com/developer-freitas/Armaggedon',
          diagramLabel: 'Conceptual diagram linking sensors, Arduino Mega and motors',
        },
        {
          id: 'modo-foco',
          name: 'Modo Foco',
          stack: 'Python · CI/CD · Tests',
          description:
            'Published Windows app with dozens of releases, closed security allowlist, measured RAM usage, permission-based updates and automated tests.',
          href: 'https://developer-freitas.github.io/Modo-Foco/',
          diagramLabel: 'Conceptual diagram of closed allowlist, RAM metering and automated tests',
        },
      ],
    },
    skills: {
      number: '03',
      label: 'Skills',
      heading: 'Core areas.',
      groups: [
        {
          number: '01',
          title: 'Backend',
          items: 'Go, Node.js, TypeScript, REST APIs',
        },
        {
          number: '02',
          title: 'Database',
          items: 'PostgreSQL, SQL, ACID transactions',
        },
        {
          number: '03',
          title: 'Infrastructure',
          items: 'Docker, GitHub Actions, Vercel, Railway',
        },
        {
          number: '04',
          title: 'Quality',
          items: 'automated tests, risk review',
        },
        {
          number: '05',
          title: 'Real-time & IoT',
          items: 'ESP32 telemetry, live dashboards',
        },
      ],
    },
    education: {
      number: '04',
      label: 'Education & credentials',
      heading: 'Background and results.',
      items: [
        {
          text: 'Technical Diploma in Information Technology, Fundação Matias Machline, completed in 2026',
          year: '2026',
        },
        {
          text: 'OBI 2025, 165th of 6,762, Programming Level 2, top 2.4%',
          year: '2025',
        },
        {
          text: 'Innovation Award in Rescue Robotics, OBR 2026 (AM)',
          year: '2026',
        },
        {
          text: 'CNPq Junior Scientific Initiation Scholarship, PIC/OBMEP',
          year: '2022',
        },
        {
          text: 'English B2 certified by EF SET, C2 reading',
          year: '2026',
        },
      ],
    },
    contact: {
      number: '05',
      label: 'Contact',
      heading: "Let's talk.",
      body: 'Looking for a junior backend role, remote or in Manaus.',
      copyLabel: 'Copy email',
      copiedLabel: 'Copied',
      copyAriaLabel: 'Copy email address freitascontactdev@gmail.com',
      resumeCta: 'DOWNLOAD RESUME',
      linkedinCta: 'LINKEDIN',
    },
    footer: {
      copyright: '© 2026 Josué Freitas · Manaus, Brazil.',
    },
  },
};

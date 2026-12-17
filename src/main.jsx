import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  siDocker,
  siFastapi,
  siGit,
  siMongodb,
  siN8n,
  siNodedotjs,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTypescript,
  siWhatsapp
} from 'simple-icons'
import './styles.css'

const content = {
  pt: {
    pageTitle: 'Gabriel Arnon — Desenvolvedor Full Stack',
    pageDescription: 'Portfólio de Gabriel Arnon: produtos digitais, automação e IA aplicada a problemas reais.',
    nav: ['Início', 'Cases', 'Sobre', 'Experiência', 'Contato'],
    brandLabel: 'Gabriel Arnon, início',
    mainNavigation: 'Navegação principal',
    languageSelector: 'Escolher idioma',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    quickLinks: 'Links rápidos',
    githubLabel: 'GitHub de Gabriel Arnon',
    linkedinLabel: 'LinkedIn de Gabriel Arnon',
    sendEmail: 'Enviar email para Gabriel Arnon',
    openResume: 'Abrir currículo de Gabriel Arnon',
    switchToLight: 'Mudar para claro',
    switchToDark: 'Mudar para escuro',
    lightTheme: 'Claro',
    darkTheme: 'Escuro',
    whatsappLabel: 'Falar com Gabriel pelo WhatsApp',
    photoFallback: <>adicione<br />profile.jpeg</>,
    heroEyebrow: 'Desenvolvimento full stack · Automação · IA aplicada',
    heroTitleLine: 'Construo produtos que',
    heroTitleAccent: 'resolvem problemas reais.',
    heroDescription: 'Desenvolvedor full stack com experiência em TI hospitalar e em produtos de seleção, monitoramento, automação e IA aplicada.',
    heroPrimaryCta: 'Falar no WhatsApp',
    heroSecondaryCta: 'Ver cases',
    heroTrigger: 'Oportunidades e projetos · conversa direta',
    availability: 'Disponível para oportunidades',
    scroll: 'Role para explorar',
    proofLabel: 'Um recorte do trabalho',
    factProjects: 'projetos autorais',
    factYears: 'anos em tecnologia',
    factStack: 'idiomas do portfólio',
    factCuriosity: 'curiosidade contínua',
    aboutLabel: '03 — Sobre mim',
    aboutTitle: 'Tecnologia com propósito, do suporte ao produto.',
    aboutText: 'Atuo como Técnico de TI no INTS, dentro do Hospital Municipal de Bertioga. Foi nesse ambiente que aprendi a investigar problemas com calma, entender necessidades reais e transformar uma demanda em uma solução que funciona.',
    aboutTextTwo: 'Hoje direciono essa experiência para o desenvolvimento de software, automação e inteligência artificial. Gosto de conectar backend, frontend e infraestrutura para criar experiências eficientes, seguras e bem estruturadas.',
    aboutCta: 'Conheça minha trajetória',
    projectsLabel: '02 — Cases selecionados',
    projectsTitle: 'Problemas concretos, produtos em construção.',
    projectsText: 'Os dois projetos abaixo mostram melhor como penso: parto de uma necessidade, desenho o fluxo e construo as camadas necessárias para entregar uma experiência útil.',
    featuredLabel: 'Cases principais',
    featuredNote: 'LookMatch + PrintOps',
    otherProjectsLabel: 'Outros projetos',
    otherProjectsTitle: 'Mais experimentos e entregas.',
    otherProjectsText: 'Uma seleção complementar de aplicações, interfaces e estudos que ampliam o contexto.',
    caseProblemTitle: 'O problema',
    caseBuildTitle: 'O que construí',
    caseEvidenceTitle: 'Evidência',
    caseLinksTitle: 'Abrir projeto',
    privateRepository: 'Repositório privado',
    visitProduct: 'Visitar produto',
    visitSite: 'Visitar site',
    repository: 'Ver repositório',
    lookmatchTag: 'Produto publicado · Beta privado',
    lookmatch: 'Produto para descobrir vestidos formais de compra ou aluguel a partir da ocasião, orçamento e preferências, organizando escolhas e favoritos em uma seleção pessoal.',
    lookmatchProblem: 'Encontrar um vestido exigia comparar lojas, filtros, preços e links espalhados.',
    lookmatchBuild: 'Uma seleção que começa por ocasião, orçamento, compra ou aluguel e aprende com as escolhas para manter as finalistas por perto.',
    lookmatchEvidence: 'Produto publicado em lookmatch.com.br; código mantido em repositório privado.',
    lookmatchImages: 'Navegar pelas telas do LookMatch',
    lookmatchDiscoveryAlt: 'Tela de descoberta do LookMatch com um vestido recomendado',
    lookmatchSelectionAlt: 'Tela de seleção do LookMatch para escolher ocasião e modalidade',
    lookmatchFavoritesAlt: 'Tela de favoritos do LookMatch com vestidos salvos',
    printopsTag: 'Plataforma de monitoramento',
    printops: 'Plataforma de monitoramento para ambientes hospitalares: coleta via SNMP, descoberta automática, dashboard em tempo real, métricas históricas, toner, unidade de imagem e autenticação JWT.',
    printopsProblem: 'Acompanhar uma frota hospitalar exige visibilidade de disponibilidade e consumíveis em um só lugar.',
    printopsBuild: 'Coleta SNMP, descoberta automática, dashboard em tempo real, histórico de métricas e autenticação JWT em uma única plataforma.',
    printopsEvidence: 'Repositório público com telas do dashboard e do fluxo de descoberta.',
    printopsImages: 'Navegar pelas imagens do PrintOps',
    printopsDashboardAlt: 'Dashboard do PrintOps com métricas da frota de impressoras',
    printopsTableAlt: 'Tabela de impressoras monitoradas no PrintOps',
    printopsDiscoveryAlt: 'Tela de descoberta de impressoras com varredura SNMP em andamento',
    printopsAddPrinterAlt: 'Formulário de cadastro de uma nova impressora no PrintOps',
    nexocrm: 'CRM próprio para gestão de clientes, estabelecimentos e placas NFC, com cadastro por QR Code, funil comercial, monitoramento de avaliações Google, vendas e auditoria.',
    nexocrmTag: 'CRM full stack',
    nexocrmAlt: 'Painel principal do NexoCRM com métricas de vendas, gráfico mensal e placas NFC',
    meucv: 'Aplicação que adapta currículos em PDF ou DOCX à descrição de uma vaga com reescrita por IA focada em ATS, preservando os fatos e permitindo revisar cada resultado.',
    meucvTag: 'Aplicação web',
    meucvDemo: 'Visitar aplicação',
    meucvAlt: 'Página inicial do meuCV com destaque para a adaptação de currículos para ATS',
    orbe: 'Central inteligente de monitoramento climático e operacional: consulta um CEP, cruza endereço, geolocalização e previsão meteorológica e classifica níveis de atenção.',
    orbeTag: 'Projeto acadêmico',
    orbeAlt: 'Painel do ORBE com leitura meteorológica e classificação de alerta',
    financy: 'Plataforma SaaS para organização financeira pessoal, com transações, contas, cartões, categorias, importações e automações.',
    financyTag: 'Produto em construção',
    financyDashboardAlt: 'Dashboard do Financy com visão geral das finanças',
    nexahelp: 'Copiloto corporativo com IA generativa para consultar procedimentos e políticas internas com fontes verificáveis.',
    nexahelpTag: 'Projeto acadêmico',
    nexahelpImages: 'Navegar pelas imagens do NexaHelp',
    nexahelpLandingAlt: 'Landing page do NexaHelp AI',
    nexahelpAssistantAlt: 'Assistente corporativo do NexaHelp AI',
    gama: 'Landing page e catálogo interativo para uma marca de velas aromáticas artesanais, com escolha de aromas, acabamentos, sacola de pedido e animações suaves.',
    gamaTag: 'Landing page · Catálogo',
    gamaAlt: 'Landing page da GAMA Velas Aromáticas com destaque para a vela Sakura',
    amanda: 'Landing page institucional para atendimento veterinário a domicílio em São Paulo, apresentando serviços, trajetória da profissional e agendamento direto pelo WhatsApp.',
    amandaAlt: 'Landing page da veterinária a domicílio Dra. Amanda Molter',
    landingPage: 'Landing page institucional para um escritório de advocacia, com foco em clareza, confiança e conversão de contatos.',
    landingPageTag: 'Landing page',
    almeidaAlt: 'Landing page Almeida Junior Advogado',
    stackLabel: '04 — Stack',
    stackTitle: 'Ferramentas que fazem parte do meu dia a dia.',
    stackText: 'Uma base em evolução contínua, escolhida para resolver problemas com clareza, consistência e espaço para aprender.',
    stackBuild: 'Construir',
    stackData: 'Conectar dados',
    stackShip: 'Operar e entregar',
    experienceLabel: '05 — Trajetória',
    experienceTitle: 'Experiência que conecta pessoas, sistemas e soluções.',
    current: 'Atual',
    itRole: 'Técnico de TI',
    intsCompany: 'INTS — Instituto Nacional de Tecnologia e Saúde',
    hospital: 'Hospital Municipal de Bertioga',
    customerRole: 'Líder de atendimento ao cliente',
    linkfortCompany: 'Linkfort Telecom',
    location: 'Bertioga, São Paulo',
    degree: 'Ensino Superior · Inteligência Artificial e Automação Digital',
    degreeStatus: 'Em andamento',
    contactLabel: '06 — Vamos conversar?',
    contactTitle: <>Tem um problema interessante?<br /><em>Vamos construir algo.</em></>,
    contactText: 'Estou aberto a oportunidades, projetos e conversas sobre tecnologia. O primeiro passo é simples: me chame no WhatsApp.',
    email: 'Enviar um email',
    resume: 'Baixar currículo',
    resumeLink: 'Currículo',
    backToTop: 'Voltar ao topo ↑',
    footer: 'Feito com curiosidade, código e café.'
  },
  en: {
    pageTitle: 'Gabriel Arnon — Full Stack Developer',
    pageDescription: 'Portfolio of Gabriel Arnon: digital products, automation and AI applied to real problems.',
    nav: ['Home', 'Cases', 'About', 'Experience', 'Contact'],
    brandLabel: 'Gabriel Arnon, home',
    mainNavigation: 'Main navigation',
    languageSelector: 'Choose language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    quickLinks: 'Quick links',
    githubLabel: 'Gabriel Arnon on GitHub',
    linkedinLabel: 'Gabriel Arnon on LinkedIn',
    sendEmail: 'Send an email to Gabriel Arnon',
    openResume: 'Open Gabriel Arnon’s resume',
    switchToLight: 'Switch to light',
    switchToDark: 'Switch to dark',
    lightTheme: 'Light',
    darkTheme: 'Dark',
    whatsappLabel: 'Talk to Gabriel on WhatsApp',
    photoFallback: <>add<br />profile.jpeg</>,
    heroEyebrow: 'Full stack development · Automation · Applied AI',
    heroTitleLine: 'I build products that',
    heroTitleAccent: 'solve real problems.',
    heroDescription: 'Full stack developer with experience in hospital IT and in products for selection, monitoring, automation and applied AI.',
    heroPrimaryCta: 'Talk on WhatsApp',
    heroSecondaryCta: 'See cases',
    heroTrigger: 'Opportunities and projects · direct conversation',
    availability: 'Open to opportunities',
    scroll: 'Scroll to explore',
    proofLabel: 'A snapshot of the work',
    factProjects: 'independent projects',
    factYears: 'years in technology',
    factStack: 'portfolio languages',
    factCuriosity: 'continuous curiosity',
    aboutLabel: '03 — About me',
    aboutTitle: 'Technology with purpose, from support to product.',
    aboutText: 'I work as an IT Technician at INTS, inside the Municipal Hospital of Bertioga. That environment taught me to investigate problems calmly, understand real needs and turn a request into a solution that works.',
    aboutTextTwo: 'I am now taking this experience into software development, automation and artificial intelligence. I like connecting backend, frontend and infrastructure to create efficient, secure and well-structured experiences.',
    aboutCta: 'Explore my journey',
    projectsLabel: '02 — Selected cases',
    projectsTitle: 'Concrete problems, products in progress.',
    projectsText: 'The two projects below show how I think best: I start from a need, shape the flow and build the layers required to deliver a useful experience.',
    featuredLabel: 'Main cases',
    featuredNote: 'LookMatch + PrintOps',
    otherProjectsLabel: 'Other projects',
    otherProjectsTitle: 'More experiments and deliveries.',
    otherProjectsText: 'A complementary selection of applications, interfaces and studies that add context.',
    caseProblemTitle: 'The problem',
    caseBuildTitle: 'What I built',
    caseEvidenceTitle: 'Evidence',
    caseLinksTitle: 'Open project',
    privateRepository: 'Private repository',
    visitProduct: 'Visit product',
    visitSite: 'Visit site',
    repository: 'View repository',
    lookmatchTag: 'Published product · Private beta',
    lookmatch: 'A product for discovering formal dresses to buy or rent based on occasion, budget and preferences, organizing choices and favorites into a personal selection.',
    lookmatchProblem: 'Finding a dress meant comparing stores, filters, prices and scattered links.',
    lookmatchBuild: 'A selection that starts with occasion, budget, buying or renting and learns from choices to keep finalists close at hand.',
    lookmatchEvidence: 'Product published at lookmatch.com.br; source code kept in a private repository.',
    lookmatchImages: 'Navigate through the LookMatch screens',
    lookmatchDiscoveryAlt: 'LookMatch discovery screen with a recommended dress',
    lookmatchSelectionAlt: 'LookMatch selection screen for choosing occasion and modality',
    lookmatchFavoritesAlt: 'LookMatch favorites screen with saved dresses',
    printopsTag: 'Monitoring platform',
    printops: 'A monitoring platform for hospital environments: SNMP collection, automatic discovery, real-time dashboard, historical metrics, toner, image unit and JWT authentication.',
    printopsProblem: 'Tracking a hospital fleet requires availability and consumables to be visible in one place.',
    printopsBuild: 'SNMP collection, automatic discovery, a real-time dashboard, metric history and JWT authentication in one platform.',
    printopsEvidence: 'Public repository with dashboard screens and the discovery flow.',
    printopsImages: 'Navigate PrintOps images',
    printopsDashboardAlt: 'PrintOps dashboard with printer fleet metrics',
    printopsTableAlt: 'Table of printers monitored by PrintOps',
    printopsDiscoveryAlt: 'PrintOps printer discovery screen with an SNMP scan in progress',
    printopsAddPrinterAlt: 'PrintOps form for registering a new printer',
    nexocrm: 'Custom CRM for managing clients, venues and NFC plates, featuring QR Code onboarding, sales funnel, Google review monitoring, order tracking and audit logs.',
    nexocrmTag: 'Full stack CRM',
    nexocrmAlt: 'NexoCRM main dashboard with sales metrics, monthly chart and NFC plates',
    meucv: 'A web app that adapts PDF or DOCX resumes to job descriptions with ATS-focused AI rewriting, preserving facts and letting candidates review every result.',
    meucvTag: 'Web application',
    meucvDemo: 'Visit application',
    meucvAlt: 'meuCV homepage highlighting ATS-focused resume adaptation',
    orbe: 'An intelligent climate and operational monitoring hub: it queries a ZIP code, combines address, geolocation and weather data, and classifies attention levels.',
    orbeTag: 'Academic project',
    orbeAlt: 'ORBE dashboard with weather readings and alert classification',
    financy: 'A SaaS platform for personal finance, with transactions, accounts, cards, categories, imports and automations.',
    financyTag: 'Product in progress',
    financyDashboardAlt: 'Financy dashboard with an overview of personal finances',
    nexahelp: 'An AI-powered corporate copilot for querying internal procedures and policies with verifiable sources.',
    nexahelpTag: 'Academic project',
    nexahelpImages: 'Navigate through NexaHelp images',
    nexahelpLandingAlt: 'NexaHelp AI landing page',
    nexahelpAssistantAlt: 'NexaHelp AI corporate assistant',
    gama: 'Interactive landing page and catalog for an artisanal scented candle brand, featuring scent and finish selection, an order bag and smooth animations.',
    gamaTag: 'Landing page · Catalog',
    gamaAlt: 'GAMA Velas Aromáticas landing page highlighting the Sakura candle',
    amanda: 'Institutional landing page for in-home veterinary care in São Paulo, presenting services, background and direct WhatsApp scheduling.',
    amandaAlt: 'Home-visit veterinarian Dra. Amanda Molter landing page',
    landingPage: 'An institutional landing page for a law firm, focused on clarity, trust and contact conversion.',
    landingPageTag: 'Landing page',
    almeidaAlt: 'Almeida Junior law firm landing page',
    stackLabel: '04 — Stack',
    stackTitle: 'Tools that are part of my everyday work.',
    stackText: 'A continuously evolving foundation, chosen to solve problems with clarity, consistency and room to learn.',
    stackBuild: 'Build',
    stackData: 'Connect data',
    stackShip: 'Operate and ship',
    experienceLabel: '05 — Journey',
    experienceTitle: 'Experience connecting people, systems and solutions.',
    current: 'Current',
    itRole: 'IT Technician',
    intsCompany: 'INTS — Instituto Nacional de Tecnologia e Saúde',
    hospital: 'Bertioga Municipal Hospital',
    customerRole: 'Customer Service Leader',
    linkfortCompany: 'Linkfort Telecom',
    location: 'Bertioga, São Paulo',
    degree: 'Higher education · Artificial Intelligence and Digital Automation',
    degreeStatus: 'In progress',
    contactLabel: '06 — Let’s talk?',
    contactTitle: <>Have an interesting problem?<br /><em>Let’s build something.</em></>,
    contactText: 'I am open to opportunities, projects and conversations about technology. The first step is simple: message me on WhatsApp.',
    email: 'Send an email',
    resume: 'Download resume',
    resumeLink: 'Resume',
    backToTop: 'Back to top ↑',
    footer: 'Made with curiosity, code and coffee.'
  }
}

const publicAsset = (file) => import.meta.env.BASE_URL + file
const siteUrl = 'https://gabriel-arnon.github.io/portfolio/'
const socialImageUrl = siteUrl + 'og-image.png'
const whatsappNumber = '5513974096507'
const emailAddress = 'gabriel.drtroll@gmail.com'
const navTargets = ['inicio', 'projetos', 'sobre', 'experiencia', 'contato']

const whatsappMessages = {
  pt: 'Olá, Gabriel! Vim pelo seu portfólio e gostaria de conversar sobre uma oportunidade ou projeto.',
  en: 'Hi Gabriel! I found your portfolio and would like to talk about an opportunity or project.'
}

const getWhatsAppHref = (language) => 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(whatsappMessages[language])

const getEmailHref = (language) => {
  const subject = language === 'en' ? 'Portfolio conversation' : 'Conversa sobre portfólio'
  const body = language === 'en'
    ? 'Hi Gabriel, I found your portfolio and would like to talk about an opportunity or project.'
    : 'Olá Gabriel, encontrei seu portfólio e gostaria de conversar sobre uma oportunidade ou projeto.'
  return 'mailto:' + emailAddress + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}

const getInitialLanguage = () => {
  const queryLanguage = new URLSearchParams(window.location.search).get('lang')
  if (queryLanguage === 'en' || queryLanguage === 'pt') return queryLanguage

  try {
    return window.localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt'
  } catch {
    return 'pt'
  }
}

const getInitialTheme = () => {
  try {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme
  } catch {
    // Storage may be unavailable in private browsing contexts.
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const updateLanguageUrl = (language) => {
  const url = new URL(window.location.href)
  if (language === 'en') url.searchParams.set('lang', 'en')
  else url.searchParams.delete('lang')
  window.history.replaceState(null, '', url.pathname + url.search + url.hash)
}

const trackEvent = (name, props = {}) => {
  if (typeof window.plausible === 'function') window.plausible(name, { props })
}

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

const toolIcons = {
  Python: siPython,
  FastAPI: siFastapi,
  React: siReact,
  'Next.js': siNextdotjs,
  TypeScript: siTypescript,
  'Node.js': siNodedotjs,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Supabase: siSupabase,
  Docker: siDocker,
  Git: siGit,
  n8n: siN8n
}

const stackGroups = [
  {
    labelKey: 'stackBuild',
    items: ['Python', 'FastAPI', 'React', 'Next.js', 'TypeScript', 'Node.js']
  },
  {
    labelKey: 'stackData',
    items: ['PostgreSQL', 'MongoDB', 'Supabase']
  },
  {
    labelKey: 'stackShip',
    items: ['Docker', 'Git', 'n8n']
  }
]

const meucvShot = {
  src: publicAsset('meucv-home.png'),
  altKey: 'meucvAlt'
}

const orbeShot = {
  src: publicAsset('orbe-dashboard.png'),
  altKey: 'orbeAlt'
}

const lookmatchShots = [
  {
    src: publicAsset('lookmatch/lookmatch-discovery.webp'),
    altKey: 'lookmatchDiscoveryAlt'
  },
  {
    src: publicAsset('lookmatch/lookmatch-selection.webp'),
    altKey: 'lookmatchSelectionAlt'
  },
  {
    src: publicAsset('lookmatch/lookmatch-favorites.webp'),
    altKey: 'lookmatchFavoritesAlt'
  }
]

const printopsShots = [
  {
    src: publicAsset('printops-dashboard.png'),
    altKey: 'printopsDashboardAlt'
  },
  {
    src: publicAsset('printops-table.png'),
    altKey: 'printopsTableAlt'
  },
  {
    src: publicAsset('printops-discovery.png'),
    altKey: 'printopsDiscoveryAlt'
  },
  {
    src: publicAsset('printops-add-printer.png'),
    altKey: 'printopsAddPrinterAlt'
  }
]

const nexahelpShots = [
  {
    src: publicAsset('nexahelp.png'),
    altKey: 'nexahelpLandingAlt'
  },
  {
    src: publicAsset('nexahelp2.png'),
    altKey: 'nexahelpAssistantAlt'
  }
]

const financyShot = {
  src: publicAsset('financy.png'),
  altKey: 'financyDashboardAlt'
}

const nexocrmShot = {
  src: publicAsset('nexocrm.png'),
  altKey: 'nexocrmAlt'
}

const gamaShot = {
  src: publicAsset('gama-velas.png'),
  altKey: 'gamaAlt'
}

const amandaShot = {
  src: publicAsset('dra-amanda-molter.png'),
  altKey: 'amandaAlt'
}

const featuredProjects = [
  {
    id: 'lookmatch',
    name: 'LookMatch',
    statusKey: 'lookmatchTag',
    descriptionKey: 'lookmatch',
    theme: 'case-lookmatch',
    imagesKey: 'lookmatchImages',
    shots: lookmatchShots,
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'GSAP'],
    detailKeys: {
      problem: 'lookmatchProblem',
      build: 'lookmatchBuild',
      evidence: 'lookmatchEvidence'
    },
    links: [
      { href: 'https://lookmatch.com.br/', labelKey: 'visitProduct', type: 'product' }
    ]
  },
  {
    id: 'printops',
    name: 'PrintOps',
    statusKey: 'printopsTag',
    descriptionKey: 'printops',
    theme: 'case-printops',
    shots: printopsShots,
    tech: ['Python', 'FastAPI', 'React', 'SNMP', 'JWT'],
    detailKeys: {
      problem: 'printopsProblem',
      build: 'printopsBuild',
      evidence: 'printopsEvidence'
    },
    links: [{ href: 'https://github.com/gabriel-arnon/PrintOps', labelKey: 'repository', type: 'repository' }]
  }
]

const projectGrid = [
  {
    id: 'nexocrm',
    name: 'NexoCRM',
    statusKey: 'nexocrmTag',
    descriptionKey: 'nexocrm',
    theme: 'project-nexocrm',
    shots: [nexocrmShot],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    privateRepo: true,
    links: []
  },
  {
    id: 'meucv',
    name: 'meuCV',
    statusKey: 'meucvTag',
    descriptionKey: 'meucv',
    theme: 'project-meucv',
    shots: [meucvShot],
    tech: ['Next.js', 'OpenAI', 'PostgreSQL', 'NextAuth', 'GSAP'],
    links: [{ href: 'https://meucv-production.up.railway.app/', labelKey: 'meucvDemo', type: 'product' }]
  },
  {
    id: 'nexahelp',
    name: 'NexaHelp AI',
    statusKey: 'nexahelpTag',
    descriptionKey: 'nexahelp',
    theme: 'project-nexa',
    shots: nexahelpShots,
    tech: ['React', 'TypeScript', 'TanStack', 'OpenAI', 'Vitest'],
    links: [
      { href: 'https://github.com/gabriel-arnon/nexahelp', label: 'GitHub', type: 'repository' },
      { href: 'https://nexahelp.vercel.app/', labelKey: 'visitSite', type: 'product' }
    ]
  },
  {
    id: 'orbe',
    name: 'ORBE',
    statusKey: 'orbeTag',
    descriptionKey: 'orbe',
    theme: 'project-orbe',
    shots: [orbeShot],
    tech: ['Node.js', 'JavaScript', 'BrasilAPI', 'Open-Meteo', 'Airtable'],
    links: [{ href: 'https://github.com/gabriel-arnon/ORBE', labelKey: 'repository', type: 'repository' }]
  },
  {
    id: 'financy',
    name: 'Financy',
    statusKey: 'financyTag',
    descriptionKey: 'financy',
    theme: 'project-financy',
    shots: [financyShot],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
    links: []
  },
  {
    id: 'gama-velas',
    name: 'GAMA Velas Aromáticas',
    statusKey: 'gamaTag',
    descriptionKey: 'gama',
    theme: 'project-gama',
    shots: [gamaShot],
    tech: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    links: [{ href: 'https://gama-velas-aromaticas.netlify.app/', labelKey: 'visitSite', type: 'product' }]
  },
  {
    id: 'dra-amanda-molter',
    name: 'Dra. Amanda Molter',
    statusKey: 'landingPageTag',
    descriptionKey: 'amanda',
    theme: 'project-amanda',
    shots: [amandaShot],
    tech: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    links: [{ href: 'https://dra-amanda-molter-vet.netlify.app/', labelKey: 'visitSite', type: 'product' }]
  },
  {
    id: 'almeida',
    name: 'Almeida Junior Advogado',
    statusKey: 'landingPageTag',
    descriptionKey: 'landingPage',
    theme: 'project-almeida',
    shots: [{ src: publicAsset('almeidajunior.png'), altKey: 'almeidaAlt' }],
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Playwright'],
    links: [
      { href: 'https://github.com/gabriel-arnon/almeida-junior-advogado', label: 'GitHub', type: 'repository' },
      { href: 'https://www.almeidajunioradvogado.com.br', labelKey: 'visitSite', type: 'product' }
    ]
  }
]

const projectCount = featuredProjects.length + projectGrid.length
const currentYear = new Date().getFullYear()

function Arrow({ diagonal = false }) {
  return <span className={diagonal ? 'arrow arrow-diagonal' : 'arrow'} aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function SocialIcon({ name }) {
  if (name === 'github') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.34-3.8-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.75 1.17 1.75 1.17 1.01 1.74 2.64 1.24 3.29.95.1-.74.4-1.24.72-1.53-2.51-.29-5.15-1.25-5.15-5.58 0-1.23.44-2.23 1.17-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.69.11 2.98.73.79 1.17 1.79 1.17 3.02 0 4.34-2.65 5.28-5.17 5.57.41.35.77 1.04.77 2.1v3.11c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" /></svg>
  }

  if (name === 'linkedin') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.2 3.3a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0ZM1.1 8h4.2v12.7H1.1V8Zm6.8 0h4v1.74h.06a4.4 4.4 0 0 1 3.97-2.18c4.25 0 5.04 2.8 5.04 6.43v6.71h-4.17v-5.95c0-1.42-.03-3.24-1.98-3.24-1.98 0-2.28 1.55-2.28 3.14v6.05H7.9V8Z" /></svg>
  }

  if (name === 'mail') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="m3.5 6 8.5 6.4L20.5 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.8h8.2L19 7.6v13.6H6z" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M14 2.8v5h5M9 12h7M9 15.5h7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function ThemeIcon({ theme }) {
  if (theme === 'dark') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M12 2.5v2M12 19.5v2M4.7 4.7l1.4 1.4M17.9 17.9l1.4 1.4M2.5 12h2M19.5 12h2M4.7 19.3l1.4-1.4M17.9 6.1l1.4-1.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
}

function ToolIcon({ name }) {
  const icon = toolIcons[name]
  if (!icon) return <span className="tool-icon-fallback" aria-hidden="true">{name.slice(0, 1)}</span>

  return <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} fill="currentColor" /></svg>
}

function Reveal({ as = 'div', className = '', delay = 0, children }) {
  const elementRef = useRef(null)
  const [visible, setVisible] = useState(prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVisible(true)
      return undefined
    }

    const element = elementRef.current
    if (!element || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }

    let revealed = false
    let observer = null

    const cleanup = () => {
      observer?.disconnect()
      window.removeEventListener('scroll', checkPosition)
      window.removeEventListener('resize', checkPosition)
    }

    const reveal = () => {
      if (revealed) return
      revealed = true
      setVisible(true)
      cleanup()
    }

    const checkPosition = () => {
      const rect = element.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.96) {
        reveal()
      }
    }

    if (element.getBoundingClientRect().top < window.innerHeight * 0.96) {
      reveal()
      return undefined
    }

    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
        reveal()
      }
    }, { threshold: 0.01, rootMargin: '20px 0px 0px 0px' })

    observer.observe(element)
    window.addEventListener('scroll', checkPosition, { passive: true })
    window.addEventListener('resize', checkPosition, { passive: true })
    return cleanup
  }, [])

  const Tag = as
  const classes = ['reveal', visible ? 'is-visible' : '', className].filter(Boolean).join(' ')

  return <Tag ref={elementRef} className={classes} style={{ '--reveal-delay': delay + 's' }}>{children}</Tag>
}

function ExternalLink({ href, children, className = '', ariaLabel, onClick }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel} onClick={onClick}>{children}</a>
}

function ProjectLinks({ project, t, featured = false }) {
  if (!project.links.length && !project.privateRepo) return null

  return (
    <div className={featured ? 'case-links' : 'project-links'} aria-label={t.caseLinksTitle}>
      {project.links.map((link) => {
        const label = link.labelKey ? t[link.labelKey] : link.label
        return (
          <ExternalLink
            className="text-link"
            href={link.href}
            key={link.href}
            onClick={() => trackEvent('portfolio_project_click', { project: project.id, destination: link.type || 'link' })}
          >
            {label}<Arrow diagonal />
          </ExternalLink>
        )
      })}
      {project.privateRepo && <span className="project-note-private">{t.privateRepository}</span>}
    </div>
  )
}

function ProjectMedia({ project, t, featured = false }) {
  const [shotIndex, setShotIndex] = useState(0)
  const activeShot = project.shots[shotIndex]
  const hasGallery = project.shots.length > 1

  const selectShot = (index) => {
    setShotIndex(index)
    trackEvent('portfolio_gallery_view', { project: project.id, image: index + 1 })
  }

  if (!featured) {
    return (
      <div className={'project-card-media ' + project.theme}>
        <img src={activeShot.src} alt={t[activeShot.altKey]} loading="lazy" />
        <span className="project-card-overlay" aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className={'case-media ' + project.theme} role="group" aria-label={project.name}>
      <div className="case-media-main">
        <span className="case-media-index">{String(shotIndex + 1).padStart(2, '0')} / {String(project.shots.length).padStart(2, '0')}</span>
        <img
          key={activeShot.src}
          className="case-media-image"
          src={activeShot.src}
          alt={t[activeShot.altKey]}
          fetchPriority={project.id === 'lookmatch' ? 'high' : undefined}
        />
      </div>
      {hasGallery && (
        <div className="case-media-thumbs" aria-label={t[project.imagesKey || 'printopsImages']}>
          {project.shots.map((shot, index) => (
            <button
              className={index === shotIndex ? 'active' : ''}
              type="button"
              key={shot.src}
              aria-label={t[shot.altKey]}
              aria-current={index === shotIndex ? 'true' : undefined}
              onClick={() => selectShot(index)}
            >
              <img src={shot.src} alt="" aria-hidden="true" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function WhatsAppButton({ href, t, className = '' }) {
  return (
    <ExternalLink
      className={['button', 'button-whatsapp', className].filter(Boolean).join(' ')}
      href={href}
      ariaLabel={t.whatsappLabel}
      onClick={() => trackEvent('portfolio_whatsapp_click', { placement: className || 'default' })}
    >
      <span className="whatsapp-glyph" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path fill="currentColor" d={siWhatsapp.path} /></svg>
      </span>
      {t.heroPrimaryCta}
      <Arrow diagonal />
    </ExternalLink>
  )
}

function FeaturedCase({ project, index, t }) {
  return (
    <Reveal as="article" className={'featured-case ' + project.theme} delay={index * 0.08}>
      <div className="featured-case-top">
        <div className="case-copy">
          <div className="case-meta">
            <span className="case-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="project-status">{t[project.statusKey]}</span>
          </div>
          <h3>{project.name}</h3>
          <p className="case-summary">{t[project.descriptionKey]}</p>
          <ProjectLinks project={project} t={t} featured />
        </div>
        <ProjectMedia project={project} t={t} featured />
      </div>
      <div className="case-details">
        <div className="case-detail">
          <span className="case-detail-number">01</span>
          <h4>{t.caseProblemTitle}</h4>
          <p>{t[project.detailKeys.problem]}</p>
        </div>
        <div className="case-detail">
          <span className="case-detail-number">02</span>
          <h4>{t.caseBuildTitle}</h4>
          <p>{t[project.detailKeys.build]}</p>
        </div>
        <div className="case-detail">
          <span className="case-detail-number">03</span>
          <h4>{t.caseEvidenceTitle}</h4>
          <p>{t[project.detailKeys.evidence]}</p>
        </div>
      </div>
      <div className="project-tech case-tech">
        {project.tech.map((item) => <span key={item}>{item}</span>)}
      </div>
    </Reveal>
  )
}

function ProjectCard({ project, index, t }) {
  return (
    <Reveal as="article" className={'project-card ' + project.theme} delay={(index % 2) * 0.08}>
      <ProjectMedia project={project} t={t} />
      <div className="project-card-body">
        <div className="project-card-heading">
          <span className="project-card-number">{String(index + 1).padStart(2, '0')}</span>
          <span className="project-status">{t[project.statusKey]}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{t[project.descriptionKey]}</p>
        <div className="project-tech">
          {project.tech.map((item) => <span key={item}>{item}</span>)}
        </div>
        <ProjectLinks project={project} t={t} />
      </div>
    </Reveal>
  )
}

function App() {
  const [language, setLanguage] = useState(getInitialLanguage)
  const [theme, setTheme] = useState(getInitialTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const [isScrolled, setIsScrolled] = useState(false)
  const menuToggleRef = useRef(null)
  const lastFocusedRef = useRef(null)
  const progressBarRef = useRef(null)
  const t = content[language]
  const whatsappHref = getWhatsAppHref(language)
  const emailHref = getEmailHref(language)

  useEffect(() => {
    try {
      window.localStorage.setItem('portfolio-language', language)
    } catch {
      // Storage may be unavailable in private browsing contexts.
    }

    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title = t.pageTitle
    updateLanguageUrl(language)

    const localizedMeta = {
      'meta[name="description"]': t.pageDescription,
      'meta[property="og:title"]': t.pageTitle,
      'meta[property="og:description"]': t.pageDescription,
      'meta[property="og:url"]': language === 'en' ? siteUrl + '?lang=en' : siteUrl,
      'meta[property="og:image"]': socialImageUrl,
      'meta[property="og:image:alt"]': t.heroTitleAccent,
      'meta[name="twitter:title"]': t.pageTitle,
      'meta[name="twitter:description"]': t.pageDescription,
      'meta[name="twitter:image"]': socialImageUrl
    }

    Object.entries(localizedMeta).forEach(([selector, value]) => {
      document.querySelector(selector)?.setAttribute('content', value)
    })

    document.querySelector('link[rel="alternate"][hreflang="pt-BR"]')?.setAttribute('href', siteUrl)
    document.querySelector('link[rel="alternate"][hreflang="en"]')?.setAttribute('href', siteUrl + '?lang=en')
  }, [language, t])

  useEffect(() => {
    try {
      window.localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Storage may be unavailable in private browsing contexts.
    }

    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#111311' : '#f1eee7')
  }, [theme])

  useEffect(() => {
    if (!import.meta.env.PROD || !import.meta.env.VITE_PLAUSIBLE_DOMAIN) return undefined

    const script = document.createElement('script')
    script.defer = true
    script.dataset.domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN
    script.src = 'https://plausible.io/js/script.js'
    document.head.appendChild(script)

    return () => script.remove()
  }, [])

  useEffect(() => {
    if (menuOpen) {
      lastFocusedRef.current = document.activeElement
      document.body.classList.add('menu-is-open')
      window.requestAnimationFrame(() => menuToggleRef.current?.focus())
    } else {
      document.body.classList.remove('menu-is-open')
      lastFocusedRef.current?.focus?.()
      lastFocusedRef.current = null
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('menu-is-open')
    }
  }, [menuOpen])

  useEffect(() => {
    let rafId = 0

    const updateScrollState = () => {
      rafId = 0
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 24)

      if (progressBarRef.current) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0
        progressBarRef.current.style.transform = `scaleX(${ratio})`
      }

      const probeY = scrollY + window.innerHeight * 0.34
      let current = navTargets[0]
      for (const id of navTargets) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top + scrollY <= probeY) {
          current = id
        }
      }
      if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        current = navTargets[navTargets.length - 1]
      }
      setActiveSection(current)
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollState)
    }

    const onResize = () => {
      if (window.innerWidth > 840) setMenuOpen(false)
      onScroll()
    }

    updateScrollState()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleLanguageChange = (nextLanguage) => {
    if (nextLanguage === language) return
    setLanguage(nextLanguage)
    trackEvent('portfolio_language_change', { language: nextLanguage })
  }

  const handleThemeChange = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    trackEvent('portfolio_theme_change', { theme: nextTheme })
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <div className="noise" aria-hidden="true" />
      <header className={isScrolled ? 'site-header is-scrolled' : 'site-header'}>
        <div className="site-header-inner section-wrap">
          <a className="brand" href="#inicio" aria-label={t.brandLabel} onClick={closeMenu}>GA<span>.</span></a>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} id="main-navigation" aria-label={t.mainNavigation}>
            {t.nav.map((item, index) => {
              const targetId = navTargets[index]
              const isActive = activeSection === targetId
              return (
                <a
                  href={'#' + targetId}
                  key={item}
                  className={isActive ? 'is-active' : undefined}
                  aria-current={isActive ? 'location' : undefined}
                  style={{ '--nav-index': index }}
                  onClick={closeMenu}
                >
                  {item}
                </a>
              )
            })}
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              onClick={handleThemeChange}
              aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
              title={theme === 'dark' ? t.switchToLight : t.switchToDark}
              aria-pressed={theme === 'dark'}
            >
              <ThemeIcon theme={theme} />
              <span>{theme === 'dark' ? t.lightTheme : t.darkTheme}</span>
            </button>
            <div className="language-switcher" role="group" aria-label={t.languageSelector}>
              <button type="button" className={language === 'pt' ? 'active' : ''} aria-pressed={language === 'pt'} onClick={() => handleLanguageChange('pt')}>PT</button>
              <span aria-hidden="true">/</span>
              <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => handleLanguageChange('en')}>EN</button>
            </div>
            <button
              className="menu-toggle"
              type="button"
              ref={menuToggleRef}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
            >
              <span /><span />
            </button>
          </div>
        </div>
        <div className="scroll-progress" aria-hidden="true">
          <span className="scroll-progress-bar" ref={progressBarRef} />
        </div>
      </header>

      <button
        className={menuOpen ? 'menu-backdrop is-open' : 'menu-backdrop'}
        type="button"
        aria-label={t.closeMenu}
        aria-hidden={!menuOpen}
        tabIndex={menuOpen ? 0 : -1}
        onClick={closeMenu}
      />

      <main id="conteudo">
        <section className="hero section-wrap" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow hero-enter" style={{ '--enter-delay': '0s' }}><span className="status-dot" />{t.heroEyebrow}</p>
            <h1 className="hero-enter" style={{ '--enter-delay': '0.02s' }}>{t.heroTitleLine}<span>{t.heroTitleAccent}</span></h1>
            <p className="hero-description hero-enter" style={{ '--enter-delay': '0.04s' }}>{t.heroDescription}</p>
            <div className="hero-actions hero-enter" style={{ '--enter-delay': '0.06s' }}>
              <WhatsAppButton href={whatsappHref} t={t} className="hero-whatsapp" />
              <a className="button button-outline" href="#projetos" onClick={() => trackEvent('portfolio_cases_click', { placement: 'hero' })}>{t.heroSecondaryCta}<Arrow diagonal /></a>
            </div>
            <div className="hero-trigger hero-enter" style={{ '--enter-delay': '0.08s' }}><span className="trigger-dot" />{t.heroTrigger}</div>
          </div>

          <div className="hero-visual hero-enter" style={{ '--enter-delay': '0.03s' }}>
            <div className="hero-visual-top"><span>01 / 06</span><span>GA—{currentYear}</span></div>
            <div className="photo-frame">
              {!imageFailed && <img className="hero-photo" src={publicAsset('profile.jpeg')} alt="Gabriel Arnon" fetchPriority="high" onError={() => setImageFailed(true)} />}
              {imageFailed && <div className="photo-fallback"><strong>GA</strong><span>{t.photoFallback}</span></div>}
              <div className="photo-wash" aria-hidden="true" />
              <div className="photo-caption"><span>Gabriel Arnon</span><span>Bertioga, SP</span></div>
              <div className="photo-stamp" aria-hidden="true">FULL<br />STACK</div>
            </div>
            <div className="hero-quicklinks" aria-label={t.quickLinks}>
              <ExternalLink className="quicklink" href="https://github.com/gabriel-arnon" ariaLabel={t.githubLabel}><SocialIcon name="github" /><span>GitHub</span><Arrow diagonal /></ExternalLink>
              <ExternalLink className="quicklink" href="https://www.linkedin.com/in/gabriel-arnon" ariaLabel={t.linkedinLabel}><SocialIcon name="linkedin" /><span>LinkedIn</span><Arrow diagonal /></ExternalLink>
              <a className="quicklink" href={emailHref} aria-label={t.sendEmail}><SocialIcon name="mail" /><span>Email</span><Arrow diagonal /></a>
              <ExternalLink className="quicklink" href={publicAsset('curriculo.pdf')} ariaLabel={t.openResume}><SocialIcon name="resume" /><span>CV</span><Arrow diagonal /></ExternalLink>
            </div>
            <div className="hero-availability"><span className="status-dot" />{t.availability}</div>
          </div>

          <a className="hero-scroll hero-enter" style={{ '--enter-delay': '0.09s' }} href="#projetos">
            <span className="scroll-mark" aria-hidden="true">↓</span>
            <span>{t.scroll}</span>
          </a>
        </section>

        <section className="proof-strip section-wrap" aria-label={t.proofLabel}>
          <div className="proof-intro"><span className="eyebrow">{t.proofLabel}</span><strong>{t.featuredNote}</strong></div>
          <div className="proof-facts">
            <div className="proof-fact"><strong>{String(projectCount).padStart(2, '0')}</strong><span>{t.factProjects}</span></div>
            <div className="proof-fact"><strong>03+</strong><span>{t.factYears}</span></div>
            <div className="proof-fact"><strong>PT / EN</strong><span>{t.factStack}</span></div>
          </div>
        </section>

        <section className="projects section-wrap section-grid" id="projetos">
          <div className="section-kicker"><span>{t.projectsLabel}</span><span className="kicker-line" /></div>
          <div className="section-main">
            <Reveal className="section-heading">
              <div>
                <h2>{t.projectsTitle}</h2>
                <p>{t.projectsText}</p>
              </div>
              <span className="section-heading-note">{t.featuredNote}</span>
            </Reveal>

            <div className="featured-cases">
              {featuredProjects.map((project, index) => <FeaturedCase key={project.id} project={project} index={index} t={t} />)}
            </div>

            <Reveal className="other-projects-heading">
              <div>
                <span className="eyebrow">{t.otherProjectsLabel}</span>
                <h3>{t.otherProjectsTitle}</h3>
              </div>
              <p>{t.otherProjectsText}</p>
            </Reveal>

            <div className="project-grid">
              {projectGrid.map((project, index) => <ProjectCard key={project.id} project={project} index={index + featuredProjects.length} t={t} />)}
            </div>
          </div>
        </section>

        <section className="about section-wrap section-grid" id="sobre">
          <div className="section-kicker"><span>{t.aboutLabel}</span><span className="kicker-line" /></div>
          <Reveal className="section-main about-content">
            <div className="about-heading">
              <h2>{t.aboutTitle}</h2>
              <a className="text-link" href="#experiencia">{t.aboutCta}<Arrow diagonal /></a>
            </div>
            <div className="about-columns"><p>{t.aboutText}</p><p>{t.aboutTextTwo}</p></div>
            <div className="about-facts">
              <div className="about-fact"><strong>{String(projectCount).padStart(2, '0')}</strong><span>{t.factProjects}</span></div>
              <div className="about-fact"><strong>03+</strong><span>{t.factYears}</span></div>
              <div className="about-fact"><strong>∞</strong><span>{t.factCuriosity}</span></div>
            </div>
          </Reveal>
        </section>

        <section className="stack section-wrap section-grid" id="stack">
          <div className="section-kicker"><span>{t.stackLabel}</span><span className="kicker-line" /></div>
          <Reveal className="section-main stack-content">
            <div className="section-heading"><h2>{t.stackTitle}</h2><p>{t.stackText}</p></div>
            <div className="stack-groups">
              {stackGroups.map((group) => (
                <div className="stack-group" key={group.labelKey}>
                  <span className="stack-group-label">{t[group.labelKey]}</span>
                  <div className="stack-items">
                    {group.items.map((item) => <span className="stack-item" key={item}><ToolIcon name={item} />{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="experience section-wrap section-grid" id="experiencia">
          <div className="section-kicker"><span>{t.experienceLabel}</span><span className="kicker-line" /></div>
          <Reveal className="section-main experience-content">
            <h2>{t.experienceTitle}</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-date">10.2024 — <span>{t.current}</span></div>
                <div><h3>{t.itRole}</h3><p>{t.intsCompany}</p><small>{t.hospital}</small></div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">09.2023 — 08.2024</div>
                <div><h3>{t.customerRole}</h3><p>{t.linkfortCompany}</p><small>{t.location}</small></div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">08.2025 — 03.2027</div>
                <div><h3>{t.degree}</h3><p>UniFECAF</p><small>{t.degreeStatus}</small></div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="contact" id="contato">
          <div className="section-wrap contact-inner">
            <div className="section-kicker"><span>{t.contactLabel}</span><span className="kicker-line" /></div>
            <Reveal className="contact-content">
              <div>
                <h2>{t.contactTitle}</h2>
                <p>{t.contactText}</p>
              </div>
              <div className="contact-actions">
                <WhatsAppButton href={whatsappHref} t={t} className="contact-whatsapp" />
                <a className="button button-light-outline" href={emailHref} aria-label={t.sendEmail}>{t.email}<Arrow diagonal /></a>
                <ExternalLink className="resume-link" href={publicAsset('curriculo.pdf')} ariaLabel={t.openResume}>{t.resume}<Arrow diagonal /></ExternalLink>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <span>© {currentYear} Gabriel Arnon</span>
        <span>{t.footer}</span>
        <a href="#inicio">{t.backToTop}</a>
      </footer>
    </div>
  )
}

export default App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)

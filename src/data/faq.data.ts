import type { FAQItem, FAQCategory } from '@/types/faq.types';

export const faqCategoriesEs: FAQCategory[] = [
  { id: 'general', label: 'General' },
  { id: 'stacks', label: 'Arquitectura y Stacks' },
  { id: 'database', label: 'Bases de Datos y ORMs' },
  { id: 'tooling', label: 'Linters y Calidad' },
  { id: 'devops', label: 'Docker, CI/CD e Infra' },
  { id: 'config', label: 'Configuración y CLI' }
];

export const faqCategoriesEn: FAQCategory[] = [
  { id: 'general', label: 'General' },
  { id: 'stacks', label: 'Architecture & Stacks' },
  { id: 'database', label: 'Databases & ORMs' },
  { id: 'tooling', label: 'Tooling & Quality' },
  { id: 'devops', label: 'Docker, CI/CD & Infra' },
  { id: 'config', label: 'Config & CLI Commands' }
];

// Essential landing-page questions; full deep-dive Q&A lives in /docs/faq
export const faqsEs: FAQItem[] = [
  {
    id: 'what-is-koko',
    category: 'general',
    question: '¿Qué es Koko CLI y en qué se diferencia de herramientas como create-next-app?',
    answer:
      '<code>Koko CLI</code> es un motor de scaffolding escrito en <a href="https://go.dev" target="_blank" rel="noopener noreferrer"><code>Go</code></a> que no se limita a un framework. Diseña y genera arquitecturas full-stack completas (Frontend, Backend, Base de Datos, ORM, <code>docker-compose.yml</code>, Linters y CI/CD) en milisegundos, como monorepo o proyecto independiente.'
  },
  {
    id: 'how-to-start',
    category: 'general',
    question: '¿Cómo empiezo a usar Koko CLI en mi terminal?',
    answer:
      'Ejecútalo sin instalación previa con <code>npx koko-app init</code> (o <code>bunx</code> / <code>pnpm dlx</code>). También puedes instalarlo globalmente con <code>npm install -g koko-app</code> o descargar el binario nativo en Go para Windows, macOS o Linux desde <a href="https://github.com/BlasVernazza06/koko-cli/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a>.'
  },
  {
    id: 'offline-support',
    category: 'general',
    question: '¿Requiere conexión a internet para generar proyectos?',
    answer:
      'No para el scaffolding. Todas las plantillas base están compiladas dentro del binario de Go mediante <code>//go:embed</code>. Solo necesitarás internet si eliges instalar dependencias con tu gestor de paquetes (<code>pnpm</code>, <code>npm</code> o <code>bun</code>).'
  },
  {
    id: 'recipes-vs-manual',
    category: 'stacks',
    question: '¿Cuál es la diferencia entre Recetas (Quick Setup) y Configuración Manual?',
    answer:
      '<strong>Quick Setup</strong> inicializa stacks probados de producción en un paso (<em>SaaS Starter</em>, <em>Enterprise NestJS</em>, <em>Go Fiber API</em>, <em>FastAPI</em>). La <strong>Configuración Manual</strong> te permite personalizar cada capa tecnológica con validación de compatibilidad en tiempo real.'
  },
  {
    id: 'supported-frameworks',
    category: 'stacks',
    question: '¿Qué frameworks, bases de datos y ORMs soporta?',
    answer:
      'Soporta <strong>Next.js, React (Vite), Nuxt, Svelte 5, Astro y Expo</strong> en Frontend; <strong>Spring Boot, NestJS, Express, Hono, Go Fiber y FastAPI</strong> en Backend; junto a <strong>PostgreSQL, MySQL, MongoDB y SQLite</strong> con <strong>Drizzle, Prisma, Mongoose, GORM y SQLAlchemy</strong>.'
  },
  {
    id: 'monorepo-structure',
    category: 'stacks',
    question: '¿Genera monorepos o proyectos individuales?',
    answer:
      'Ambos. Si eliges Frontend + Backend, organiza un monorepo modular con <code>Turborepo</code> / <code>pnpm workspaces</code> (<code>apps/web</code>, <code>apps/api</code>, <code>packages/db</code>). Si eliges una sola capa, genera un proyecto standalone limpio sin archivos extra.'
  },
  {
    id: 'koko-add-injector',
    category: 'config',
    question: '¿Puedo agregar servicios después con koko add?',
    answer:
      'Sí. Con <code>koko add &lt;servicio&gt;</code> (por ejemplo <code>koko add stripe</code>, <code>resend</code> o <code>shadcn</code>) inyectas módulos en proyectos ya creados: Koko instala paquetes, actualiza <code>koko.config.json</code>, agrega variables en <code>.env</code> y cablea los archivos base automáticamente.'
  },
  {
    id: 'koko-doctor-fix',
    category: 'config',
    question: '¿Qué hace koko doctor --fix?',
    answer:
      'Audita en milisegundos tu proyecto en disco contra el manifiesto <code>koko.config.json</code> y el Catálogo Maestro. Si detecta drift de dependencias, variables faltantes o colisiones de Docker, <code>koko doctor --fix</code> sincroniza y repara el manifiesto de forma segura.'
  },
  {
    id: 'is-free',
    category: 'general',
    question: '¿Es open source y gratuito para uso comercial?',
    answer:
      'Sí, <code>Koko CLI</code> es 100% open source bajo licencia <code>MIT</code>. Puedes usarlo gratis en proyectos personales o productos comerciales, y consultar más detalles técnicos en la <a href="/docs/faq">sección completa de Docs</a>.'
  }
];

export const faqsEn: FAQItem[] = [
  {
    id: 'what-is-koko',
    category: 'general',
    question: 'What is Koko CLI and how does it differ from tools like create-next-app?',
    answer:
      '<code>Koko CLI</code> is a high-performance scaffolding engine written in <a href="https://go.dev" target="_blank" rel="noopener noreferrer"><code>Go</code></a> that is not locked to a single framework. It scaffolds complete full-stack architectures (Frontend, Backend, Database, ORM, <code>docker-compose.yml</code>, Linters, and CI/CD) in milliseconds, as a monorepo or standalone app.'
  },
  {
    id: 'how-to-start',
    category: 'general',
    question: 'How do I get started with Koko CLI in my terminal?',
    answer:
      'Run it instantly without prior installation via <code>npx koko-app init</code> (or <code>bunx</code> / <code>pnpm dlx</code>). You can also install it globally with <code>npm install -g koko-app</code> or download native Go binaries for Windows, macOS, and Linux from <a href="https://github.com/BlasVernazza06/koko-cli/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a>.'
  },
  {
    id: 'offline-support',
    category: 'general',
    question: 'Does Koko CLI require an internet connection to scaffold projects?',
    answer:
      'Not for scaffolding files. All base templates are compiled directly inside the Go binary via <code>//go:embed</code>. Internet access is only needed if you choose to install packages with <code>pnpm</code>, <code>npm</code>, or <code>bun</code>.'
  },
  {
    id: 'recipes-vs-manual',
    category: 'stacks',
    question: 'What is the difference between Quick Setup (Recipes) and Manual Config?',
    answer:
      '<strong>Quick Setup</strong> bootstraps battle-tested production stacks in one step (<em>SaaS Starter</em>, <em>Enterprise NestJS</em>, <em>Go Fiber API</em>, <em>FastAPI</em>). <strong>Manual Config</strong> lets you customize every technological layer with real-time compatibility rules.'
  },
  {
    id: 'supported-frameworks',
    category: 'stacks',
    question: 'Which frameworks, databases, and ORMs are supported?',
    answer:
      'Frontend supports <strong>Next.js, React (Vite), Nuxt, Svelte 5, Astro, and Expo</strong>; Backend supports <strong>Spring Boot, NestJS, Express, Hono, Go Fiber, and FastAPI</strong>; paired with <strong>PostgreSQL, MySQL, MongoDB, and SQLite</strong> using <strong>Drizzle, Prisma, Mongoose, GORM, and SQLAlchemy</strong>.'
  },
  {
    id: 'monorepo-structure',
    category: 'stacks',
    question: 'Does Koko generate monorepos or standalone projects?',
    answer:
      'Both. Selecting both Frontend and Backend scaffolds a modular <code>Turborepo</code> / <code>pnpm workspaces</code> monorepo (<code>apps/web</code>, <code>apps/api</code>, <code>packages/db</code>). Selecting a single layer outputs a clean standalone app without workspace overhead.'
  },
  {
    id: 'koko-add-injector',
    category: 'config',
    question: 'Can I add services later with koko add?',
    answer:
      'Yes. Running <code>koko add &lt;service&gt;</code> (such as <code>koko add stripe</code>, <code>resend</code>, or <code>shadcn</code>) injects modules into existing projects: Koko installs dependencies, atomically updates <code>koko.config.json</code>, appends <code>.env</code> keys, and wires base templates.'
  },
  {
    id: 'koko-doctor-fix',
    category: 'config',
    question: 'What does koko doctor --fix do?',
    answer:
      'It inspects your workspace in milliseconds against <code>koko.config.json</code> and the Master Catalog. If dependency drift, missing env secrets, or Docker port conflicts are found, <code>koko doctor --fix</code> safely reconciles and repairs them.'
  },
  {
    id: 'is-free',
    category: 'general',
    question: 'Is Koko open source and free for commercial use?',
    answer:
      'Yes, <code>Koko CLI</code> is 100% open source under the <code>MIT</code> license. You can use it freely for personal or commercial projects, and explore deeper technical answers in our <a href="/en/docs/faq">full Docs FAQ</a>.'
  }
];

export const faqLabels = {
  es: {
    badge: 'FAQ',
    title: 'Preguntas Frecuentes',
    subtitle: 'Lo esencial sobre Koko CLI.',
    docsPrefix: '¿Buscas respuestas técnicas sobre Docker, auto-wiring o migraciones? Visita la',
    docsLink: 'documentación completa',
    stillHaveQuestions: '¿Aún tienes más preguntas?',
    stillHaveQuestionsSub: 'Explora guías, flags del CLI y detalles técnicos en la documentación.',
    docsButton: 'Ir a Docs FAQ',
    contactSupport: 'GitHub Repo'
  },
  en: {
    badge: 'FAQ',
    title: 'Common questions',
    subtitle: 'The essentials about Koko CLI.',
    docsPrefix: 'Looking for deep answers on Docker, auto-wiring, or migrations? Browse the',
    docsLink: 'full documentation',
    stillHaveQuestions: 'Still have more questions?',
    stillHaveQuestionsSub: 'Explore guides, CLI flags, and technical answers in Docs.',
    docsButton: 'Browse Docs FAQ',
    contactSupport: 'GitHub Repo'
  }
};

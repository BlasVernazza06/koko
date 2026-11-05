import type { SidebarFileItem, TerminalTranslation } from '@/types/terminal-simulator.types';

export const initialSidebarFiles: SidebarFileItem[] = [
  { id: 'apps', name: 'apps', type: 'dir', indent: 1, visible: false, isOpen: false },
  { id: 'apps-web', name: 'web (Next.js)', type: 'dir', indent: 2, visible: false, isOpen: false },
  { id: 'apps-web-src', name: 'src', type: 'dir', indent: 3, visible: false, isOpen: false },
  { id: 'apps-web-app', name: 'app', type: 'dir', indent: 4, visible: false, isOpen: false },
  { id: 'apps-web-pkg', name: 'package.json', type: 'file', indent: 3, visible: false },
  
  { id: 'apps-api', name: 'api (NestJS)', type: 'dir', indent: 2, visible: false, isOpen: false },
  { id: 'apps-api-src', name: 'src', type: 'dir', indent: 3, visible: false, isOpen: false },
  { id: 'apps-api-main', name: 'main.ts', type: 'file', indent: 4, visible: false },
  { id: 'apps-api-pkg', name: 'package.json', type: 'file', indent: 3, visible: false },

  { id: 'pkgs', name: 'packages', type: 'dir', indent: 1, visible: false, isOpen: false },
  { id: 'pkgs-auth', name: 'auth (Better-Auth)', type: 'dir', indent: 2, visible: false, isOpen: false },
  { id: 'pkgs-auth-pkg', name: 'package.json', type: 'file', indent: 3, visible: false },
  
  { id: 'pkgs-db', name: 'db (Drizzle)', type: 'dir', indent: 2, visible: false, isOpen: false },
  { id: 'pkgs-db-schema', name: 'schema.ts', type: 'file', indent: 3, visible: false },
  { id: 'pkgs-db-pkg', name: 'package.json', type: 'file', indent: 3, visible: false },

  { id: 'pkgs-ui', name: 'ui (shadcn)', type: 'dir', indent: 2, visible: false, isOpen: false },
  { id: 'pkgs-ui-pkg', name: 'package.json', type: 'file', indent: 3, visible: false },

  { id: 'docker', name: 'docker-compose.yml', type: 'file', indent: 1, visible: false, highlight: true },
  { id: 'turbo', name: 'turbo.json', type: 'file', indent: 1, visible: false, highlight: true },
  { id: 'koko', name: 'koko.config.json', type: 'file', indent: 1, visible: false, highlight: true }
];

export const terminalTranslations: Record<'es' | 'en', TerminalTranslation> = {
  es: {
    creatingProject: 'Creando un nuevo proyecto Koko',
    projectNameLabel: 'Nombre del proyecto',
    chooseModeLabel: 'Elige el modo de configuración',
    quickModeLabel: 'Quick Setup',
    quickModeHint: 'Recetas de producción listas para usar',
    manualModeLabel: 'Manual Configuration',
    manualModeHint: 'Elegir stack paso a paso (Frontend, Backend, DB, ORM, Auth, etc.)',
    frontendTitle: 'Select Frontend Framework',
    backendTitle: 'Select Backend Framework / Runtime',
    apiTitle: 'Select API Layer',
    pmTitle: 'Select Package Manager',
    dbTitle: 'Select Database',
    ormTitle: 'Select ORM / Query Builder',
    authTitle: 'Select Auth Provider',
    addonsTitle: 'Select Addons / Tooling',
    gitTitle: 'Initialize Git Repository?',
    stepGenMemory: 'Generando plantillas y configuración en memoria...',
    stepWritingDisk: 'Escribiendo archivos de forma segura en disco...',
    stepInitGit: 'Inicializando repositorio Git...',
    stepManifest: 'Creando manifiesto koko.config.json...',
    scaffoldingInProgress: 'Scaffolding en progreso...',
    projectCreatedSuccess: '¡Proyecto creado con éxito en 0.78s!',
    nextSteps: 'Próximos pasos:'
  },
  en: {
    creatingProject: 'Creating a new Koko project',
    projectNameLabel: 'Project name',
    chooseModeLabel: 'Choose setup mode',
    quickModeLabel: 'Quick Setup',
    quickModeHint: 'Production-ready recipes ready to use',
    manualModeLabel: 'Manual Configuration',
    manualModeHint: 'Choose stack step-by-step (Frontend, Backend, DB, ORM, Auth, etc.)',
    frontendTitle: 'Select Frontend Framework',
    backendTitle: 'Select Backend Framework / Runtime',
    apiTitle: 'Select API Layer',
    pmTitle: 'Select Package Manager',
    dbTitle: 'Select Database',
    ormTitle: 'Select ORM / Query Builder',
    authTitle: 'Select Auth Provider',
    addonsTitle: 'Select Addons / Tooling',
    gitTitle: 'Initialize Git Repository?',
    stepGenMemory: 'Generating templates and configuration in memory...',
    stepWritingDisk: 'Writing files safely to disk...',
    stepInitGit: 'Initializing Git repository...',
    stepManifest: 'Creating koko.config.json manifest...',
    scaffoldingInProgress: 'Scaffolding in progress...',
    projectCreatedSuccess: 'Project created successfully in 0.78s!',
    nextSteps: 'Next steps:'
  }
};


export interface TerminalStepOption {
  label: string;
  hint: string;
  checked?: boolean;
}

export interface TerminalStepDefinition {
  title: string;
  label: string;
  isAddons?: boolean;
  options: TerminalStepOption[];
  chosenIdx: number;
  chosenValue: string;
}

export const manualStepsData: TerminalStepDefinition[] = [
  {
    title: 'Select Frontend Framework',
    label: 'Frontend',
    options: [
      { label: 'Next.js', hint: 'React framework with SSR & Server Components' },
      { label: 'React + Vite', hint: 'Ultra-fast Single Page Application' },
      { label: 'Nuxt', hint: 'Vue full-stack framework with Nitro engine' },
      { label: 'Svelte', hint: 'Cybernetically enhanced web apps' },
      { label: 'Astro', hint: 'Content-driven web apps with islands architecture' },
      { label: 'React Native / Expo', hint: 'Universal cross-platform mobile & web apps' }
    ],
    chosenIdx: 0,
    chosenValue: 'Next.js'
  },
  {
    title: 'Select Backend Framework / Runtime',
    label: 'Backend',
    options: [
      { label: 'Node.js / Express', hint: 'Lightweight REST API with TypeScript' },
      { label: 'Hono', hint: 'Ultrafast multi-runtime web framework' },
      { label: 'Python / FastAPI', hint: 'Async framework with Pydantic v2 validation' },
      { label: 'Go / Chi Router', hint: 'High performance with strict types' },
      { label: 'Java / Spring Boot', hint: 'Enterprise robust backend with Spring Boot 3' },
      { label: 'NestJS', hint: 'Enterprise modular architecture with TypeScript' }
    ],
    chosenIdx: 5,
    chosenValue: 'NestJS'
  },
  {
    title: 'Select API Layer',
    label: 'API',
    options: [
      { label: 'tRPC', hint: 'End-to-end typesafe APIs for TypeScript fullstack & monorepos' },
      { label: 'oRPC', hint: 'OpenAPI + RPC typesafe contract & client generator' },
      { label: 'None / REST API', hint: 'Standard HTTP endpoints without an RPC abstraction' }
    ],
    chosenIdx: 0,
    chosenValue: 'tRPC'
  },
  {
    title: 'Select Package Manager',
    label: 'Package Manager',
    options: [
      { label: 'PNPM', hint: 'Fast and disk space efficient (Recommended)' },
      { label: 'NPM', hint: 'Standard Node package manager' },
      { label: 'Bun', hint: 'All-in-one JavaScript runtime & package manager' }
    ],
    chosenIdx: 0,
    chosenValue: 'pnpm'
  },
  {
    title: 'Select Database',
    label: 'Database',
    options: [
      { label: 'PostgreSQL', hint: 'Standard relational database with Docker' },
      { label: 'MongoDB', hint: 'NoSQL document database' },
      { label: 'MySQL / MariaDB', hint: 'Traditional SQL database' },
      { label: 'SQLite', hint: 'Embedded lightweight database' }
    ],
    chosenIdx: 0,
    chosenValue: 'PostgreSQL'
  },
  {
    title: 'Select ORM / Query Builder',
    label: 'ORM / Tool',
    options: [
      { label: 'Drizzle ORM', hint: 'Lightweight, type-safe with native SQL support' },
      { label: 'Prisma', hint: 'Next-gen ORM with auto type generation' },
      { label: 'None / Raw SQL', hint: 'Direct driver connection without ORM' }
    ],
    chosenIdx: 0,
    chosenValue: 'Drizzle ORM'
  },
  {
    title: 'Select Auth Provider',
    label: 'Auth',
    options: [
      { label: 'Better Auth', hint: 'Comprehensive TypeScript auth framework (Recommended)' },
      { label: 'Clerk', hint: 'Complete user management & authentication platform' },
      { label: 'NextAuth / Auth.js', hint: 'Authentication solution for Next.js apps' }
    ],
    chosenIdx: 0,
    chosenValue: 'Better Auth'
  },
  {
    title: 'Select Addons / Tooling',
    label: 'Addons',
    isAddons: true,
    options: [
      { label: 'shadcn/ui', hint: 'Re-usable component library built on Radix UI & Tailwind', checked: true },
      { label: 'Docker Compose', hint: 'Local containerized services and database', checked: true },
      { label: 'GitHub Actions CI', hint: 'Automated linting and test workflows', checked: true }
    ],
    chosenIdx: 0,
    chosenValue: 'shadcn/ui, Docker Compose, GitHub Actions CI'
  },
  {
    title: 'Initialize Git Repository?',
    label: 'Git',
    options: [
      { label: 'Yes', hint: 'Initialize a new Git repository (git init)' },
      { label: 'No', hint: 'Skip Git repository initialization' }
    ],
    chosenIdx: 0,
    chosenValue: 'Yes'
  }
];

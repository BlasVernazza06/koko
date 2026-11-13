export type SearchIconKey = 'flag' | 'sparkles' | 'bot' | 'stethoscope' | 'test-tube' | 'terminal' | 'database' | 'file-text';

export interface SearchItem {
  title: string;
  section: string;
  desc: string;
  url: string;
  keywords: string[];
  iconKey?: SearchIconKey;
}

export const searchContent: Record<'es' | 'en', SearchItem[]> = {
  es: [
    {
      title: 'Inicio Rápido y Filosofía',
      section: 'Introducción',
      desc: 'Aprende a instalar y ejecutar Koko CLI en tu máquina con Node/NPX o binarios en Go.',
      url: '/docs/quick-start',
      keywords: ['inicio', 'rapido', 'instalacion', 'prerrequisitos', 'binarios', 'npx', 'npm', 'quickstart'],
      iconKey: 'flag'
    },
    {
      title: 'Novedades v2.1 (Release Notes)',
      section: 'Introducción',
      desc: 'Servidor MCP nativo, plugin oficial de agentes, gestor koko db, motor doctor de 5 módulos y testing.',
      url: '/docs/whats-new-v21',
      keywords: ['v2.1', 'novedades', 'release', 'mcp', 'agent', 'koko db', 'skills', 'testing', 'doctor', 'upgrade'],
      iconKey: 'sparkles'
    },
    {
      title: 'Stack y Tecnologías Soportadas',
      section: 'Introducción',
      desc: 'Frameworks de cliente, servidores backend, motores de bases de datos y ORMs compatibles.',
      url: '/docs/tech-stack',
      keywords: ['stack', 'frontend', 'backend', 'nextjs', 'react', 'nuxt', 'svelte', 'express', 'fastapi', 'go', 'postgres', 'drizzle', 'prisma', 'mongodb'],
      iconKey: 'file-text'
    },
    {
      title: 'Asistente TUI Interactivo',
      section: 'CLI & Flujos',
      desc: 'Interfaz de terminal interactiva construida en Go con Bubble Tea, Lipgloss y animaciones.',
      url: '/docs/tui-wizard',
      keywords: ['tui', 'terminal', 'bubble tea', 'lipgloss', 'interactivo', 'wizard', 'asistente', 'spinners'],
      iconKey: 'terminal'
    },
    {
      title: 'Comandos y Flags del CLI',
      section: 'CLI & Flujos',
      desc: 'Referencia exhaustiva de comandos (koko init, koko version) y flags para automatización y CI/CD.',
      url: '/docs/cli-commands',
      keywords: ['comandos', 'flags', 'init', 'version', 'default', 'recipie', 'automatizacion', 'ci/cd'],
      iconKey: 'terminal'
    },
    {
      title: 'Gestor de Base de Datos (koko db)',
      section: 'CLI & Flujos',
      desc: 'Wrapper universal multi-ORM para migrate, push, studio, generate y seed en Drizzle, Prisma y Alembic.',
      url: '/docs/database-cli',
      keywords: ['koko db', 'db', 'database', 'drizzle', 'prisma', 'migrate', 'push', 'studio', 'seed', 'orm', 'alembic'],
      iconKey: 'database'
    },
    {
      title: 'Diagnóstico e Integridad (koko doctor)',
      section: 'CLI & Flujos',
      desc: 'Auditoría en 5 módulos (drift, dependencias, Docker, variables de entorno y BD) con auto-fix.',
      url: '/docs/doctor',
      keywords: ['doctor', 'diagnostico', 'drift', 'fix', 'reparar', 'salud', 'consistencia', 'puertos', 'docker', 'catalogo', 'koko doctor', 'secrets'],
      iconKey: 'stethoscope'
    },
    {
      title: 'Frameworks de Testing & Calidad',
      section: 'CLI & Flujos',
      desc: 'Scaffolding automatizado de suites para Vitest, Jest, Playwright, Cypress y Pytest.',
      url: '/docs/testing',
      keywords: ['testing', 'vitest', 'jest', 'playwright', 'cypress', 'pytest', 'e2e', 'unit', 'pruebas'],
      iconKey: 'test-tube'
    },
    {
      title: 'Servidor MCP Nativo (koko mcp)',
      section: 'Ecosistema IA & Agentes',
      desc: 'Servidor Model Context Protocol nativo sobre stdio en Go para Claude Desktop, Cursor y Antigravity.',
      url: '/docs/mcp-server',
      keywords: ['mcp', 'server', 'model context protocol', 'stdio', 'claude', 'cursor', 'antigravity', 'json-rpc', 'tools'],
      iconKey: 'bot'
    },
    {
      title: 'Plugin Oficial de Agentes',
      section: 'Ecosistema IA & Agentes',
      desc: 'Bundle de plugin para Claude Code y asistentes con comandos slash (/koko:new) y agente Stack Architect.',
      url: '/docs/agent-plugins',
      keywords: ['plugin', 'agents', 'claude code', 'slash commands', 'koko:new', 'koko:add', 'stack architect'],
      iconKey: 'bot'
    },
    {
      title: 'Motor de AI Skills (koko skills)',
      section: 'Ecosistema IA & Agentes',
      desc: 'Inyección de directivas de ingeniería y reglas de arquitectura (.agents/skills) en tu repositorio.',
      url: '/docs/ai-skills',
      keywords: ['skills', 'koko skills', 'reglas', 'directivas', 'arquitectura', 'clean architecture', 'security', 'owasp'],
      iconKey: 'bot'
    },
    {
      title: 'Reglas de Validación y Seguridad',
      section: 'Arquitectura & Config',
      desc: 'Motor de validación cruzada en tiempo real para evitar combinaciones técnicas incompatibles.',
      url: '/docs/validation-rules',
      keywords: ['validacion', 'compatibilidad', 'seguridad', 'reglas', 'errores', 'incompatible', 'orm'],
      iconKey: 'file-text'
    },
    {
      title: 'Estructuras Generadas (Monorepo y Standalone)',
      section: 'Arquitectura & Config',
      desc: 'Diseño de carpetas para monorrepos con Turborepo y pnpm workspaces, o layouts standalone.',
      url: '/docs/project-structure',
      keywords: ['estructura', 'monorepo', 'turborepo', 'workspaces', 'pnpm', 'apps', 'packages', 'layout'],
      iconKey: 'file-text'
    },
    {
      title: 'Manifiesto y Config Global (~/.koko/settings.json)',
      section: 'Arquitectura & Config',
      desc: 'Especificación de koko.config.json y preferencias de usuario globales con resolución a ~/Desktop.',
      url: '/docs/koko-config',
      keywords: ['koko.config.json', 'settings', 'manifiesto', 'schema', 'configuracion', 'json', 'desktop', 'preferences'],
      iconKey: 'file-text'
    },
    {
      title: 'Recetas de Producción (SaaS, Java Spring, NestJS, MERN, PERN, FastAPI, Expo)',
      section: 'Arquitectura & Config',
      desc: 'Análisis detallado de las recetas oficiales probadas en producción listas para codificar.',
      url: '/docs/recipes-deep-dive',
      keywords: ['recetas', 'recipes', 'saas', 'java', 'spring', 'nestjs', 'pern', 'mern', 'fastapi', 'expo', 'starter', 'production'],
      iconKey: 'sparkles'
    },
    {
      title: 'Solución de Problemas (Troubleshooting)',
      section: 'Preguntas Frecuentes',
      desc: 'Resolución de conflictos de puertos en Docker, permisos en Unix y resolución de workspaces.',
      url: '/docs/troubleshooting',
      keywords: ['troubleshooting', 'errores', 'problemas', 'docker', 'puertos', 'permisos', 'pnpm'],
      iconKey: 'file-text'
    },
    {
      title: 'Guía de Contribución',
      section: 'Preguntas Frecuentes',
      desc: 'Cómo compilar Koko en Go localmente, ejecutar pruebas unitarias y colaborar en código abierto.',
      url: '/docs/contributing',
      keywords: ['contribuir', 'open source', 'go', 'testing', 'colaborar', 'pull request', 'github'],
      iconKey: 'file-text'
    },
    {
      title: 'Preguntas Frecuentes (FAQ)',
      section: 'Preguntas Frecuentes',
      desc: 'Respuestas a dudas sobre rendimiento en Go, modo offline, licencia comercial y compatibilidad.',
      url: '/docs/faq',
      keywords: ['faq', 'preguntas', 'frecuentes', 'dudas', 'go', 'offline', 'licencia', 'gratis'],
      iconKey: 'file-text'
    }
  ],
  en: [
    {
      title: 'Quick Start & Philosophy',
      section: 'Introduction',
      desc: 'Learn how to install and run Koko CLI on your machine with Node/NPX or Go native binaries.',
      url: '/en/docs/quick-start',
      keywords: ['quickstart', 'start', 'install', 'prerequisites', 'binaries', 'npx', 'npm', 'philosophy'],
      iconKey: 'flag'
    },
    {
      title: "What's New in v2.1 (Release Notes)",
      section: 'Introduction',
      desc: 'Native MCP server, official agent plugin, koko db manager, 5-module health doctor, and testing.',
      url: '/en/docs/whats-new-v21',
      keywords: ['v2.1', 'whats new', 'release', 'mcp', 'agent', 'koko db', 'skills', 'testing', 'doctor', 'upgrade'],
      iconKey: 'sparkles'
    },
    {
      title: 'Supported Tech Stack',
      section: 'Introduction',
      desc: 'Frontend frameworks, backend runtimes, database engines, and compatible ORMs.',
      url: '/en/docs/tech-stack',
      keywords: ['stack', 'frontend', 'backend', 'nextjs', 'react', 'nuxt', 'svelte', 'express', 'fastapi', 'go', 'postgres', 'drizzle', 'prisma', 'mongodb'],
      iconKey: 'file-text'
    },
    {
      title: 'Interactive TUI Wizard',
      section: 'CLI & Workflows',
      desc: 'Interactive terminal UI built in Go with Bubble Tea, Lipgloss styling, and real-time animations.',
      url: '/en/docs/tui-wizard',
      keywords: ['tui', 'terminal', 'bubble tea', 'lipgloss', 'interactive', 'wizard', 'spinners'],
      iconKey: 'terminal'
    },
    {
      title: 'CLI Commands & Flags Reference',
      section: 'CLI & Workflows',
      desc: 'Comprehensive reference of CLI commands (koko init, koko version) and flags for CI/CD scripting.',
      url: '/en/docs/cli-commands',
      keywords: ['commands', 'flags', 'init', 'version', 'default', 'recipie', 'automation', 'scripting'],
      iconKey: 'terminal'
    },
    {
      title: 'Universal Database CLI (koko db)',
      section: 'CLI & Workflows',
      desc: 'Multi-ORM CLI wrapper for migrate, push, studio, generate, and seed across Drizzle, Prisma, and Alembic.',
      url: '/en/docs/database-cli',
      keywords: ['koko db', 'db', 'database', 'drizzle', 'prisma', 'migrate', 'push', 'studio', 'seed', 'orm', 'alembic'],
      iconKey: 'database'
    },
    {
      title: 'Diagnostics & Auto-Fix (koko doctor)',
      section: 'CLI & Workflows',
      desc: 'Deep 5-module audit (drift, dependencies, Docker telemetry, environment parity, and DB) with auto-fix.',
      url: '/en/docs/doctor',
      keywords: ['doctor', 'diagnostics', 'drift', 'fix', 'repair', 'health', 'consistency', 'ports', 'docker', 'catalog', 'koko doctor', 'secrets'],
      iconKey: 'stethoscope'
    },
    {
      title: 'Testing Frameworks & Quality',
      section: 'CLI & Workflows',
      desc: 'Automated test suite scaffolding for Vitest, Jest, Playwright, Cypress, and Pytest.',
      url: '/en/docs/testing',
      keywords: ['testing', 'vitest', 'jest', 'playwright', 'cypress', 'pytest', 'e2e', 'unit', 'qa'],
      iconKey: 'test-tube'
    },
    {
      title: 'Native MCP Server (koko mcp)',
      section: 'AI & Agent Ecosystem',
      desc: 'Pure Go Model Context Protocol server over stdio for Claude Desktop, Cursor, and Antigravity.',
      url: '/en/docs/mcp-server',
      keywords: ['mcp', 'server', 'model context protocol', 'stdio', 'claude', 'cursor', 'antigravity', 'json-rpc', 'tools'],
      iconKey: 'bot'
    },
    {
      title: 'Official Agent Plugin',
      section: 'AI & Agent Ecosystem',
      desc: 'Plugin bundle for Claude Code and AI assistants with slash commands (/koko:new) and Stack Architect agent.',
      url: '/en/docs/agent-plugins',
      keywords: ['plugin', 'agents', 'claude code', 'slash commands', 'koko:new', 'koko:add', 'stack architect'],
      iconKey: 'bot'
    },
    {
      title: 'Modular AI Skills Engine (koko skills)',
      section: 'AI & Agent Ecosystem',
      desc: 'Inject domain engineering rules and architectural standards (.agents/skills) into your workspace.',
      url: '/en/docs/ai-skills',
      keywords: ['skills', 'koko skills', 'rules', 'directives', 'architecture', 'clean architecture', 'security', 'owasp'],
      iconKey: 'bot'
    },
    {
      title: 'Cross-Validation Safety Rules',
      section: 'Architecture & Config',
      desc: 'Real-time compatibility engine preventing conflicting stack choices before file creation.',
      url: '/en/docs/validation-rules',
      keywords: ['validation', 'compatibility', 'safety', 'rules', 'errors', 'incompatible', 'orm'],
      iconKey: 'file-text'
    },
    {
      title: 'Generated Project Structure',
      section: 'Architecture & Config',
      desc: 'Folder layout design for Turborepo + pnpm monorepos or standalone application architectures.',
      url: '/en/docs/project-structure',
      keywords: ['structure', 'monorepo', 'turborepo', 'workspaces', 'pnpm', 'apps', 'packages', 'layout'],
      iconKey: 'file-text'
    },
    {
      title: 'Manifest & Global Settings (~/.koko/settings.json)',
      section: 'Architecture & Config',
      desc: 'Standardized koko.config.json schema and persistent user preferences with ~/Desktop resolution.',
      url: '/en/docs/koko-config',
      keywords: ['koko.config.json', 'settings', 'manifest', 'schema', 'configuration', 'json', 'desktop', 'preferences'],
      iconKey: 'file-text'
    },
    {
      title: 'Production Recipes Deep-Dive',
      section: 'Architecture & Config',
      desc: 'In-depth breakdown of official production recipes: SaaS Starter, Java Spring, NestJS, PERN, MERN, FastAPI, and Expo.',
      url: '/en/docs/recipes-deep-dive',
      keywords: ['recipes', 'saas', 'java', 'spring', 'nestjs', 'pern', 'mern', 'fastapi', 'expo', 'blueprints', 'starter', 'production'],
      iconKey: 'sparkles'
    },
    {
      title: 'Troubleshooting Guide',
      section: 'FAQ',
      desc: 'Fixing Docker port allocation conflicts, Unix binary permissions, and workspace resolution.',
      url: '/en/docs/troubleshooting',
      keywords: ['troubleshooting', 'errors', 'issues', 'docker', 'ports', 'permissions', 'pnpm'],
      iconKey: 'file-text'
    },
    {
      title: 'Contributing Guide',
      section: 'FAQ',
      desc: 'How to build Koko in Go locally, execute unit test suites, and contribute to open source.',
      url: '/en/docs/contributing',
      keywords: ['contribute', 'open source', 'go', 'testing', 'pull request', 'github', 'development'],
      iconKey: 'file-text'
    },
    {
      title: 'Frequently Asked Questions (FAQ)',
      section: 'FAQ',
      desc: 'Answers about Go engine performance, offline execution, commercial licensing, and OS support.',
      url: '/en/docs/faq',
      keywords: ['faq', 'questions', 'frequently', 'answers', 'go', 'offline', 'license', 'free'],
      iconKey: 'file-text'
    }
  ]
};

/**
 * Curated 5 distinct pillars for default "IR A" / "JUMP TO" navigation:
 * 1. Inicio Rápido (Introducción / Onboarding) -> Flag
 * 2. Recetas de Producción (Arquitectura / Blueprints) -> Sparkles
 * 3. Servidor MCP Nativo (Ecosistema IA / Agentes) -> Bot
 * 4. Diagnóstico & Auto-Fix koko doctor (CLI & Salud del Proyecto) -> Stethoscope
 * 5. Frameworks de Testing (Calidad & Software Testing) -> TestTube
 */
export const defaultQuickLinks: Record<'es' | 'en', SearchItem[]> = {
  es: [
    searchContent.es.find(i => i.url === '/docs/quick-start')!,
    searchContent.es.find(i => i.url === '/docs/recipes-deep-dive')!,
    searchContent.es.find(i => i.url === '/docs/mcp-server')!,
    searchContent.es.find(i => i.url === '/docs/doctor')!,
    searchContent.es.find(i => i.url === '/docs/testing')!,
  ],
  en: [
    searchContent.en.find(i => i.url === '/en/docs/quick-start')!,
    searchContent.en.find(i => i.url === '/en/docs/recipes-deep-dive')!,
    searchContent.en.find(i => i.url === '/en/docs/mcp-server')!,
    searchContent.en.find(i => i.url === '/en/docs/doctor')!,
    searchContent.en.find(i => i.url === '/en/docs/testing')!,
  ]
};

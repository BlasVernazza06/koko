export interface SearchItem {
  title: string;
  section: string;
  desc: string;
  url: string;
  keywords: string[];
}

export const searchContent: Record<'es' | 'en', SearchItem[]> = {
  es: [
    {
      title: 'Inicio Rápido y Filosofía',
      section: 'Introducción',
      desc: 'Aprende a instalar y ejecutar Koko CLI en tu máquina con Node/NPX o binarios en Go.',
      url: '/docs/quick-start',
      keywords: ['inicio', 'rapido', 'instalacion', 'prerrequisitos', 'binarios', 'npx', 'npm', 'quickstart']
    },
    {
      title: 'Stack y Tecnologías Soportadas',
      section: 'Introducción',
      desc: 'Frameworks de cliente, servidores backend, motores de bases de datos y ORMs compatibles.',
      url: '/docs/tech-stack',
      keywords: ['stack', 'frontend', 'backend', 'nextjs', 'react', 'nuxt', 'svelte', 'express', 'fastapi', 'go', 'postgres', 'drizzle', 'prisma', 'mongodb']
    },
    {
      title: 'Asistente TUI Interactivo',
      section: 'CLI',
      desc: 'Interfaz de terminal interactiva construida en Go con Bubble Tea, Lipgloss y animaciones.',
      url: '/docs/tui-wizard',
      keywords: ['tui', 'terminal', 'bubble tea', 'lipgloss', 'interactivo', 'wizard', 'asistente', 'spinners']
    },
    {
      title: 'Comandos y Flags del CLI',
      section: 'CLI',
      desc: 'Referencia exhaustiva de comandos (koko init, koko version) y flags para automatización y CI/CD.',
      url: '/docs/cli-commands',
      keywords: ['comandos', 'flags', 'init', 'version', 'default', 'recipie', 'automatizacion', 'ci/cd']
    },
    {
      title: 'Diagnóstico e Integridad (koko doctor)',
      section: 'CLI',
      desc: 'Diagnostica la arquitectura del proyecto, detecta drift contra koko.config.json y auto-repara inconsistencias con --fix.',
      url: '/docs/doctor',
      keywords: ['doctor', 'diagnostico', 'drift', 'fix', 'reparar', 'salud', 'consistencia', 'puertos', 'docker', 'catalogo', 'koko doctor']
    },
    {
      title: 'Reglas de Validación y Seguridad',
      section: 'CLI',
      desc: 'Motor de validación cruzada en tiempo real para evitar combinaciones técnicas incompatibles.',
      url: '/docs/validation-rules',
      keywords: ['validacion', 'compatibilidad', 'seguridad', 'reglas', 'errores', 'incompatible', 'orm']
    },
    {
      title: 'Estructuras Generadas (Monorepo y Standalone)',
      section: 'Estructura de Proyecto',
      desc: 'Diseño de carpetas para monorrepos con Turborepo y pnpm workspaces, o layouts standalone.',
      url: '/docs/project-structure',
      keywords: ['estructura', 'monorepo', 'turborepo', 'workspaces', 'pnpm', 'apps', 'packages', 'layout']
    },
    {
      title: 'Manifiesto koko.config.json',
      section: 'Estructura de Proyecto',
      desc: 'Especificación estándar de JSON Schema para describir el stack y habilitar extensiones futuras.',
      url: '/docs/koko-config',
      keywords: ['koko.config.json', 'manifiesto', 'schema', 'configuracion', 'json', 'especificacion']
    },
    {
      title: 'Recetas de Producción (SaaS, Java Spring, NestJS, MERN, PERN, FastAPI, Expo)',
      section: 'Avanzado',
      desc: 'Análisis detallado de las recetas oficiales probadas en producción listas para codificar.',
      url: '/docs/recipes-deep-dive',
      keywords: ['recetas', 'recipes', 'saas', 'java', 'spring', 'nestjs', 'pern', 'mern', 'fastapi', 'expo', 'starter', 'production']
    },
    {
      title: 'Solución de Problemas (Troubleshooting)',
      section: 'Avanzado',
      desc: 'Resolución de conflictos de puertos en Docker, permisos en Unix y resolución de workspaces.',
      url: '/docs/troubleshooting',
      keywords: ['troubleshooting', 'errores', 'problemas', 'docker', 'puertos', 'permisos', 'pnpm']
    },
    {
      title: 'Guía de Contribución',
      section: 'Avanzado',
      desc: 'Cómo compilar Koko en Go localmente, ejecutar pruebas unitarias y colaborar en código abierto.',
      url: '/docs/contributing',
      keywords: ['contribuir', 'open source', 'go', 'testing', 'colaborar', 'pull request', 'github']
    },
    {
      title: 'Preguntas Frecuentes (FAQ)',
      section: 'Preguntas Frecuentes',
      desc: 'Respuestas a dudas sobre rendimiento en Go, modo offline, licencia comercial y compatibilidad.',
      url: '/docs/faq',
      keywords: ['faq', 'preguntas', 'frecuentes', 'dudas', 'go', 'offline', 'licencia', 'gratis']
    }
  ],
  en: [
    {
      title: 'Quick Start & Philosophy',
      section: 'Introduction',
      desc: 'Learn how to install and run Koko CLI on your machine with Node/NPX or Go native binaries.',
      url: '/en/docs/quick-start',
      keywords: ['quickstart', 'start', 'install', 'prerequisites', 'binaries', 'npx', 'npm', 'philosophy']
    },
    {
      title: 'Supported Tech Stack',
      section: 'Introduction',
      desc: 'Frontend frameworks, backend runtimes, database engines, and compatible ORMs.',
      url: '/en/docs/tech-stack',
      keywords: ['stack', 'frontend', 'backend', 'nextjs', 'react', 'nuxt', 'svelte', 'express', 'fastapi', 'go', 'postgres', 'drizzle', 'prisma', 'mongodb']
    },
    {
      title: 'Interactive TUI Wizard',
      section: 'CLI',
      desc: 'Interactive terminal UI built in Go with Bubble Tea, Lipgloss styling, and real-time animations.',
      url: '/en/docs/tui-wizard',
      keywords: ['tui', 'terminal', 'bubble tea', 'lipgloss', 'interactive', 'wizard', 'spinners']
    },
    {
      title: 'CLI Commands & Flags Reference',
      section: 'CLI',
      desc: 'Comprehensive reference of CLI commands (koko init, koko version) and flags for CI/CD scripting.',
      url: '/en/docs/cli-commands',
      keywords: ['commands', 'flags', 'init', 'version', 'default', 'recipie', 'automation', 'scripting']
    },
    {
      title: 'Diagnostics & Drift Control (koko doctor)',
      section: 'CLI',
      desc: 'Diagnose workspace architecture, detect drift against koko.config.json, and auto-repair inconsistencies with --fix.',
      url: '/en/docs/doctor',
      keywords: ['doctor', 'diagnostics', 'drift', 'fix', 'repair', 'health', 'consistency', 'ports', 'docker', 'catalog', 'koko doctor']
    },
    {
      title: 'Cross-Validation Safety Rules',
      section: 'CLI',
      desc: 'Real-time compatibility engine preventing conflicting stack choices before file creation.',
      url: '/en/docs/validation-rules',
      keywords: ['validation', 'compatibility', 'safety', 'rules', 'errors', 'incompatible', 'orm']
    },
    {
      title: 'Generated Project Structure',
      section: 'Project Structure',
      desc: 'Folder layout design for Turborepo + pnpm monorepos or standalone application architectures.',
      url: '/en/docs/project-structure',
      keywords: ['structure', 'monorepo', 'turborepo', 'workspaces', 'pnpm', 'apps', 'packages', 'layout']
    },
    {
      title: 'The koko.config.json Manifest',
      section: 'Project Structure',
      desc: 'Standardized JSON Schema specification for workspace recording and future expansion.',
      url: '/en/docs/koko-config',
      keywords: ['koko.config.json', 'manifest', 'schema', 'configuration', 'json', 'spec']
    },
    {
      title: 'Production Recipes Deep-Dive',
      section: 'Advanced',
      desc: 'In-depth breakdown of official production recipes: SaaS Starter, Java Spring, NestJS, PERN, MERN, FastAPI, and Expo.',
      url: '/en/docs/recipes-deep-dive',
      keywords: ['recipes', 'saas', 'java', 'spring', 'nestjs', 'pern', 'mern', 'fastapi', 'expo', 'blueprints', 'starter', 'production']
    },
    {
      title: 'Troubleshooting Guide',
      section: 'Advanced',
      desc: 'Fixing Docker port allocation conflicts, Unix binary permissions, and workspace resolution.',
      url: '/en/docs/troubleshooting',
      keywords: ['troubleshooting', 'errors', 'issues', 'docker', 'ports', 'permissions', 'pnpm']
    },
    {
      title: 'Contributing Guide',
      section: 'Advanced',
      desc: 'How to build Koko in Go locally, execute unit test suites, and contribute to open source.',
      url: '/en/docs/contributing',
      keywords: ['contribute', 'open source', 'go', 'testing', 'pull request', 'github', 'development']
    },
    {
      title: 'Frequently Asked Questions (FAQ)',
      section: 'FAQ',
      desc: 'Answers about Go engine performance, offline execution, commercial licensing, and OS support.',
      url: '/en/docs/faq',
      keywords: ['faq', 'questions', 'frequently', 'answers', 'go', 'offline', 'license', 'free']
    }
  ]
};

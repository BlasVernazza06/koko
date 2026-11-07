import { Monitor, Smartphone, Server, Database, Network, Package, KeyRound, Wrench, CreditCard, Mail, TestTubeDiagonal } from '@lucide/svelte';
import { 
  SvglPlaywrightLogo, 
  SvglJestLogo, 
  SvglVitestLogo, 
  SvglCypressLogo 
} from '@selemondev/svgl-svelte';
import type { Layer, InfraOption } from '@/types/builder.types';

const SvglNextjsLogo = '/logos/nextjs.svg';
const SvglReactLogo = '/logos/react.svg';
const SvglSvelteLogo = '/logos/svelte.svg';
const SvglAngularLogo = '/logos/angular.svg';
const SvglNuxtLogo = '/logos/nuxt.svg';
const SvglGoLogo = '/logos/go.svg';
const SvglBunLogo = '/logos/bun.svg';
const SvglPythonLogo = '/logos/python.svg';
const SvglPostgreSQLLogo = '/logos/postgresql.svg';
const SvglPrismaLogo = '/logos/prisma.svg';
const SvglMongoDBLogo = '/logos/mongodb.svg';
const SvglBetterAuthLogo = '/logos/better-auth_light.svg';
const SvglAuthjsLogo = '/logos/authjs.svg';
const SvglClerkLogo = '/logos/clerk.svg';
const SvglDockerLogo = '/logos/docker.svg';
const SvglTurborepoLogo = '/logos/turborepo.svg';
const SvglNestJSLogo = '/logos/nestjs.svg';
const SvglValibotLogo = '/logos/valibot.svg';
const SvglStripeLogo = '/logos/stripe.svg';
const SvglResendLogo = '/logos/resend.svg';
const SvglBrevoLogo = '/logos/brevo.svg';
const SvglNPMLogo = '/logos/npm.svg';
const SvglPnpmLogo = '/logos/pnpm.svg';
const SvglExpressjsLogo = '/logos/express.svg';
const SvglFastifyLogo = '/logos/fastify.svg';
const SvglPolarLogo = '/logos/polar-sh_light.svg';
const SvglHonoLogo = '/logos/hono.svg';
const SvglGithubLogo = '/logos/github.svg';
const SvglShadcnLogo = '/logos/shadcn.svg';
const SvglSpringLogo = '/logos/spring.svg';

// Custom icons
import AstroIcon from '@/components/icons/AstroIcon.svelte';
import DrizzleIcon from '@/components/icons/DrizzleIcon.svelte';
import ZodIcon from '@/components/icons/ZodIcon.svelte';
import MotionIcon from '@/components/icons/MotionIcon.svelte';
import LucideIcon from '@/components/icons/LucideIcon.svelte';
import SvglIcon from '@/components/icons/SvglIcon.svelte';
import ExpoIcon from '@/components/icons/ExpoIcon.svelte';

export const getLayers = (lang: string): Layer[] => {
  const isEs = lang === 'es';
  return [
    {
      key: 'frontend',
      label: isEs ? 'Web Frontend' : 'Web Frontend',
      step: isEs ? '01 / CLIENTE WEB' : '01 / WEB CLIENT',
      icon: Monitor,
      colorClass: 'text-brand-secondary',
      options: [
        { id: 'next', name: 'Next.js', desc: isEs ? 'Framework SSR de React, App Router.' : 'React SSR Framework, App Router.', hoverColor: 'group-hover/btn:text-brand-secondary', activeColor: 'text-brand-secondary', iconComponent: SvglNextjsLogo, default: true },
        { id: 'tanstack-start', name: 'TanStack Start', desc: isEs ? 'Framework fullstack moderno con tipado de extremo a extremo.' : 'Modern fullstack framework with end-to-end type safety.', hoverColor: 'group-hover/btn:text-[#ff5d01]', activeColor: 'text-[#ff5d01]', iconComponent: SvglReactLogo },
        { id: 'tanstack-router', name: 'TanStack Router', desc: isEs ? 'React SPA con enrutamiento tipado seguro del lado del cliente.' : 'React SPA with typesafe client-side routing.', hoverColor: 'group-hover/btn:text-[#61dafb]', activeColor: 'text-[#61dafb]', iconComponent: SvglReactLogo },
        { id: 'react-router', name: 'React Router', desc: isEs ? 'React SPA tradicional con Vite y React Router v7.' : 'Traditional React SPA with Vite and React Router v7.', hoverColor: 'group-hover/btn:text-[#ca424b]', activeColor: 'text-[#ca424b]', iconComponent: SvglReactLogo },
        { id: 'nuxt', name: 'Nuxt', desc: isEs ? 'Framework SSR de Vue, enrutamiento basado en archivos.' : 'Vue SSR Framework, file-based routing.', hoverColor: 'group-hover/btn:text-[#00dc82]', activeColor: 'text-[#00dc82]', iconComponent: SvglNuxtLogo },
        { id: 'svelte', name: 'Svelte SPA', desc: isEs ? 'Svelte 5 SPA del lado del cliente, Runes.' : 'Svelte 5 Client-side SPA, Runes.', hoverColor: 'group-hover/btn:text-[#ff3e00]', activeColor: 'text-[#ff3e00]', iconComponent: SvglSvelteLogo },
        { id: 'astro', name: 'Astro', desc: isEs ? 'Arquitectura de islas, enfocada en contenido y rendimiento.' : 'Islands Architecture, content and performance driven.', hoverColor: 'group-hover/btn:text-[#ff5d01]', activeColor: 'text-[#ff5d01]', iconComponent: AstroIcon },
        { id: 'angular', name: 'Angular', desc: isEs ? 'Framework preparado para empresas por Google.' : 'Enterprise-ready framework by Google.', hoverColor: 'group-hover/btn:text-[#dd0031]', activeColor: 'text-[#dd0031]', iconComponent: SvglAngularLogo },
        { id: 'none', name: isEs ? 'Sin Frontend' : 'No Frontend', desc: isEs ? 'No crear estructura para frontend.' : 'No frontend framework scaffold.', isNone: true }
      ]
    },
    {
      key: 'native_frontend',
      label: isEs ? 'Frontend Nativo' : 'Native Frontend',
      step: isEs ? '02 / CLIENTE MÓVIL' : '02 / MOBILE CLIENT',
      icon: Smartphone,
      colorClass: 'text-brand-secondary',
      options: [
        { id: 'none', name: isEs ? 'Sin Frontend Nativo' : 'No Native Frontend', desc: isEs ? 'Sin frontend nativo para móvil' : 'No native mobile frontend', isNone: true, default: true },
        { id: 'native-bare', name: 'Expo + Bare', desc: isEs ? 'Expo con StyleSheet (sin librería de estilos)' : 'Expo with StyleSheet (no styling library)', hoverColor: 'group-hover/btn:text-brand-secondary', activeColor: 'text-brand-secondary', iconComponent: ExpoIcon },
        { id: 'native-uniwind', name: 'Expo + Uniwind', desc: isEs ? 'Bindings rápidos de Tailwind para React Native con HeroUI Native' : 'Fastest Tailwind bindings for React Native with HeroUI Native', hoverColor: 'group-hover/btn:text-[#38bdf8]', activeColor: 'text-[#38bdf8]', iconComponent: ExpoIcon },
        { id: 'native-unistyles', name: 'Expo + Unistyles', desc: isEs ? 'Expo con Unistyles (estilos con tipado seguro)' : 'Expo with Unistyles (type-safe styling)', hoverColor: 'group-hover/btn:text-[#ff3e00]', activeColor: 'text-[#ff3e00]', iconComponent: ExpoIcon },
      ]
    },
    {
      key: 'backend',
      label: 'Backend',
      step: isEs ? '03 / ARQUITECTURA DE SERVICIO' : '03 / SERVICE ARCHITECTURE',
      icon: Server,
      colorClass: 'text-brand-primary',
      options: [
        { id: 'self', name: isEs ? 'Monolítico (Self)' : 'Monolithic (Self)', desc: isEs ? 'Usa las rutas de API/servidor del framework frontend elegido' : 'Uses built-in API/server routes from the selected frontend', hoverColor: 'group-hover/btn:text-brand-secondary', activeColor: 'text-brand-secondary', iconComponent: SvglNextjsLogo },
        { id: 'hono', name: 'Hono', desc: isEs ? 'Framework web ultrarrápido para TypeScript' : 'Ultrafast TypeScript web framework', hoverColor: 'group-hover/btn:text-[#e36002]', activeColor: 'text-[#e36002]', iconComponent: SvglHonoLogo, default: true },
        { id: 'express', name: 'Express', desc: isEs ? 'Framework clásico y popular de Node.js' : 'Popular classic Node.js framework', hoverColor: 'group-hover/btn:text-[#68a063]', activeColor: 'text-[#68a063]', iconComponent: SvglExpressjsLogo },
        { id: 'fastify', name: 'Fastify', desc: isEs ? 'Framework web rápido y de bajo consumo para Node.js' : 'Fast, low-overhead web framework for Node.js', hoverColor: 'group-hover/btn:text-[#ffffff]', activeColor: 'text-[#ffffff]', iconComponent: SvglFastifyLogo },
        { id: 'nestjs', name: 'NestJS', desc: isEs ? 'Framework empresarial para Node.js con TypeScript' : 'Enterprise architecture framework for Node.js', hoverColor: 'group-hover/btn:text-[#e0234e]', activeColor: 'text-[#e0234e]', iconComponent: SvglNestJSLogo },
        { id: 'spring', name: 'Spring Boot (Java)', desc: isEs ? 'Framework empresarial robusto en Java' : 'Robust enterprise Java framework', hoverColor: 'group-hover/btn:text-[#6db33f]', activeColor: 'text-[#6db33f]', iconComponent: SvglSpringLogo },
        { id: 'go', name: 'Go Fiber', desc: isEs ? 'Servidor web en Go ultrarrápido y concurrente' : 'Blazing fast concurrent Go web server', hoverColor: 'group-hover/btn:text-[#00add8]', activeColor: 'text-[#00add8]', iconComponent: SvglGoLogo },
        { id: 'fastapi', name: 'FastAPI', desc: isEs ? 'Framework moderno y de alto rendimiento en Python' : 'Modern, high-performance Python web framework', hoverColor: 'group-hover/btn:text-[#05998b]', activeColor: 'text-[#05998b]', iconComponent: SvglPythonLogo },
        { id: 'none', name: isEs ? 'Sin Backend' : 'No Backend', desc: isEs ? 'Omitir integración de backend (solo frontend)' : 'Skip backend integration (frontend only)', isNone: true }
      ]
    },
    {
      key: 'orm',
      label: 'ORM',
      step: isEs ? '04 / MAPEADOR DE BASE DE DATOS' : '04 / DATABASE MAPPER',
      icon: Database,
      colorClass: 'text-brand-primary',
      options: [
        { id: 'drizzle', name: 'Drizzle', desc: isEs ? 'ORM seguro para tipos SQL (Postgres, MySQL, SQLite)' : 'TypeScript ORM for SQL (Postgres, MySQL, SQLite)', hoverColor: 'group-hover/btn:text-[#c5f74f]', activeColor: 'text-[#c5f74f]', iconComponent: DrizzleIcon, default: true },
        { id: 'prisma', name: 'Prisma', desc: isEs ? 'ORM de nueva generación para SQL y MongoDB' : 'Next-gen ORM for SQL and MongoDB', hoverColor: 'group-hover/btn:text-[#5a4fc4]', activeColor: 'text-[#5a4fc4]', iconComponent: SvglPrismaLogo },
        { id: 'mongoose', name: 'Mongoose', desc: isEs ? 'Modelado de objetos para MongoDB' : 'Elegant object modeling tool (MongoDB only)', hoverColor: 'group-hover/btn:text-[#880000]', activeColor: 'text-[#880000]', iconComponent: SvglMongoDBLogo },
        { id: 'none', name: isEs ? 'Sin ORM' : 'No ORM', desc: isEs ? 'Omitir ORM (Consultas directas o sin BD)' : 'Skip ORM integration' }
      ]
    },
    {
      key: 'api',
      label: 'API',
      step: isEs ? '05 / PROTOCOLO API' : '05 / API PROTOCOL',
      icon: Network,
      colorClass: 'text-brand-secondary',
      options: [
        { id: 'trpc', name: 'tRPC', desc: isEs ? 'APIs seguras para tipos de extremo a extremo' : 'End-to-end typesafe APIs', hoverColor: 'group-hover/btn:text-brand-secondary', activeColor: 'text-brand-secondary', iconComponent: SvglBetterAuthLogo },
        { id: 'orpc', name: 'oRPC', desc: isEs ? 'APIs seguras para tipos de manera simple' : 'Typesafe APIs Made Simple', hoverColor: 'group-hover/btn:text-brand-secondary', activeColor: 'text-brand-secondary', iconComponent: SvglValibotLogo },
        { id: 'none', name: isEs ? 'Sin API' : 'No API', desc: isEs ? 'Sin capa de API tipada adicional' : 'No API layer (standard REST)', isNone: true, default: true }
      ]
    },
    {
      key: 'package_manager',
      label: isEs ? 'Gestor de Paquetes' : 'Package Manager',
      step: isEs ? '06 / GESTOR DE PAQUETES' : '06 / PACKAGE MANAGER',
      icon: Package,
      colorClass: 'text-brand-secondary',
      options: [
        { id: 'npm', name: 'npm', desc: isEs ? 'Gestor de paquetes predeterminado de Node.js.' : 'Default Node.js package manager.', hoverColor: 'group-hover/btn:text-brand-secondary', activeColor: 'text-brand-secondary', iconComponent: SvglNPMLogo },
        { id: 'pnpm', name: 'pnpm', desc: isEs ? 'Gestor rápido y eficiente en espacio de disco.' : 'Fast, disk space efficient package manager.', hoverColor: 'group-hover/btn:text-[#f68712]', activeColor: 'text-[#f68712]', iconComponent: SvglPnpmLogo, default: true },
        { id: 'bun', name: 'Bun', desc: isEs ? 'Gestor de paquetes rápido integrado de Bun.' : 'Bun built-in fast package manager.', hoverColor: 'group-hover/btn:text-[#fbf0e9]', activeColor: 'text-[#fbf0e9]', iconComponent: SvglBunLogo }
      ]
    },
    {
      key: 'auth',
      label: isEs ? 'Autenticación' : 'Authentication',
      step: isEs ? '07 / CONTROL DE ACCESO' : '07 / ACCESS CONTROL',
      icon: KeyRound,
      colorClass: 'text-brand-primary',
      options: [
        { id: 'none', name: isEs ? 'Sin Autenticación' : 'No Authentication', desc: isEs ? 'Sin sistema de autenticación configurado' : 'No authentication system configured', isNone: true, default: true },
        { id: 'better-auth', name: 'Better Auth', desc: isEs ? 'Framework de autenticación moderno y flexible' : 'Modern and flexible authentication framework', hoverColor: 'group-hover/btn:text-brand-primary', activeColor: 'text-brand-primary', iconComponent: SvglBetterAuthLogo },
        { id: 'clerk', name: 'Clerk', desc: isEs ? 'Autenticación completa como servicio y componentes UI' : 'Complete authentication-as-a-service with UI components', hoverColor: 'group-hover/btn:text-[#6C47FF]', activeColor: 'text-[#6C47FF]', iconComponent: SvglClerkLogo },
        { id: 'authjs', name: 'Auth.js', desc: isEs ? 'Autenticación robusta y de código abierto para Next.js/SvelteKit' : 'Robust open-source authentication for Next.js/SvelteKit', hoverColor: 'group-hover/btn:text-[#a11ec6]', activeColor: 'text-[#a11ec6]', iconComponent: SvglAuthjsLogo },
      ]
    },
    {
      key: 'tools',
      label: isEs ? 'Herramientas' : 'Tools',
      step: isEs ? '08 / HERRAMIENTAS DE UTILIDAD' : '08 / UTILITY TOOLS',
      icon: Wrench,
      colorClass: 'text-brand-primary',
      options: [
        { id: 'none', name: isEs ? 'Sin Herramientas' : 'No Tool', desc: isEs ? 'Sin herramientas de utilidad seleccionadas.' : 'No utility tools selected.', isNone: true },
        { id: 'zod', name: 'Zod', desc: isEs ? 'Validación de esquemas enfocada en TypeScript.' : 'TypeScript-first schema validation library.', hoverColor: 'group-hover/btn:text-[#3e67ad]', activeColor: 'text-[#3e67ad]', iconComponent: ZodIcon, default: true },
        { id: 'shadcn', name: 'shadcn/ui', desc: isEs ? 'Componentes accesibles y personalizables con Radix y Tailwind.' : 'Accessible, customizable UI components built with Radix & Tailwind.', hoverColor: 'group-hover/btn:text-white', activeColor: 'text-white', iconComponent: SvglShadcnLogo },
        { id: 'motion', name: 'Motion', desc: isEs ? 'Librería de animaciones fluida y declarativa.' : 'Fluid and declarative animation library.', hoverColor: 'group-hover/btn:text-[#ff0055]', activeColor: 'text-[#ff0055]', iconComponent: MotionIcon },
        { id: 'lucide', name: 'Lucide', desc: isEs ? 'Set de iconos vectoriales consistentes y hermosos.' : 'Consistent and beautiful vector icon set.', hoverColor: 'group-hover/btn:text-[#f43f5e]', activeColor: 'text-[#f43f5e]', iconComponent: LucideIcon },
        { id: 'svgl', name: 'SVGL', desc: isEs ? 'Biblioteca de logotipos SVG para tecnología moderna.' : 'SVG logo library for modern tech stack.', hoverColor: 'group-hover/btn:text-[#38bdf8]', activeColor: 'text-[#38bdf8]', iconComponent: SvglIcon },
      ]
    },
    {
      key: 'payments',
      label: isEs ? 'Pagos' : 'Payments',
      step: isEs ? '09 / MONETIZACIÓN' : '09 / MONETIZATION',
      icon: CreditCard,
      colorClass: 'text-brand-secondary',
      options: [
        { id: 'none', name: isEs ? 'Sin Pagos' : 'No Payments', desc: isEs ? 'Sin pasarela de pagos configurada.' : 'No monetization system configured.', isNone: true, default: true },
        { id: 'stripe', name: 'Stripe', desc: isEs ? 'Infraestructura global de pagos y SDK.' : 'Global payment infrastructure SDK.', hoverColor: 'group-hover/btn:text-brand-secondary', activeColor: 'text-brand-secondary', iconComponent: SvglStripeLogo },
        { id: 'polar', name: 'Polar.sh', desc: isEs ? 'Monetización para desarrolladores y pagos SaaS.' : 'Developer monetization & SaaS payments.', hoverColor: 'group-hover/btn:text-[#1d9bf0]', activeColor: 'text-[#1d9bf0]', iconComponent: SvglPolarLogo },
      ]
    },
    {
      key: 'db',
      label: isEs ? 'Base de Datos' : 'Database',
      step: isEs ? '10 / ALMACENAMIENTO DE DATOS' : '10 / DATA STORAGE',
      icon: Database,
      colorClass: 'text-brand-primary',
      options: [
        { id: 'none', name: isEs ? 'Sin Base de Datos' : 'No Database', desc: isEs ? 'Omitir integración de base de datos' : 'Skip database integration', isNone: true },
        { id: 'sqlite', name: 'SQLite', desc: isEs ? 'Base de datos SQL basada en archivos' : 'File-based SQL database', hoverColor: 'group-hover/btn:text-brand-primary', activeColor: 'text-brand-primary', iconComponent: DrizzleIcon },
        { id: 'postgres', name: 'PostgreSQL', desc: isEs ? 'Base de datos SQL robusta y avanzada' : 'Advanced SQL database', hoverColor: 'group-hover/btn:text-brand-primary', activeColor: 'text-brand-primary', iconComponent: SvglPostgreSQLLogo, default: true },
        { id: 'mysql', name: 'MySQL', desc: isEs ? 'Base de datos relacional muy popular' : 'Popular relational database', hoverColor: 'group-hover/btn:text-brand-primary', activeColor: 'text-brand-primary', iconComponent: SvglPostgreSQLLogo },
        { id: 'mongodb', name: 'MongoDB', desc: isEs ? 'Base de datos NoSQL orientada a documentos' : 'NoSQL document database', hoverColor: 'group-hover/btn:text-[#47a248]', activeColor: 'text-[#47a248]', iconComponent: SvglMongoDBLogo },
      ]
    },
    {
      key: 'email',
      label: isEs ? 'Servicio de Correo' : 'Email Service',
      step: isEs ? '11 / SERVICIO DE CORREO' : '11 / EMAIL SERVICE',
      icon: Mail,
      colorClass: 'text-brand-primary',
      options: [
        { id: 'none', name: isEs ? 'Sin Correo' : 'No Email', desc: isEs ? 'Omitir integración de servicio de correo' : 'Skip email service integration', isNone: true, default: true },
        { id: 'resend', name: 'Resend', desc: isEs ? 'Plataforma de correo moderna para desarrolladores' : 'Modern email platform for developers', hoverColor: 'group-hover/btn:text-white', activeColor: 'text-white', iconComponent: SvglResendLogo },
        { id: 'brevo', name: 'Brevo', desc: isEs ? 'Plataforma de correo transaccional y automatización' : 'Transactional email and marketing automation platform', hoverColor: 'group-hover/btn:text-[#0B996F]', activeColor: 'text-[#0B996F]', iconComponent: SvglBrevoLogo }
      ]
    },
    {
      key: 'testing',
      label: isEs ? 'Framework de Testing' : 'Testing Framework',
      step: isEs ? '12 / FRAMEWORK DE TESTING' : '12 / TESTING FRAMEWORK',
      icon: TestTubeDiagonal,
      colorClass: 'text-brand-primary',
      options: [
        { id: 'none', name: isEs ? 'Sin Testing' : 'No Testing', desc: isEs ? 'Omitir configuración de pruebas automatizadas' : 'Skip automated testing framework', isNone: true, default: true },
        { id: 'vitest', name: 'Vitest', desc: isEs ? 'Framework de pruebas unitarias ultrarrápido y nativo de Vite.' : 'Blazing fast Vite-native unit testing framework.', activeColor: 'text-[#fcc72b]', iconComponent: SvglVitestLogo },
        { id: 'playwright', name: 'Playwright', desc: isEs ? 'Pruebas E2E modernas y confiables multidispositivo.' : 'Modern and reliable end-to-end testing across browsers.', activeColor: 'text-[#2e8555]', iconComponent: SvglPlaywrightLogo },
        { id: 'jest', name: 'Jest', desc: isEs ? 'Framework de pruebas maduro para JavaScript y TypeScript.' : 'Battle-tested test runner for JavaScript and TypeScript.', activeColor: 'text-[#c21325]', iconComponent: SvglJestLogo },
        { id: 'cypress', name: 'Cypress', desc: isEs ? 'Testing E2E interactivo centrado en el navegador.' : 'Interactive browser-centric end-to-end testing.', activeColor: 'text-[#69d3a7]', iconComponent: SvglCypressLogo },
        { id: 'pytest', name: 'Pytest', desc: isEs ? 'Framework de pruebas estándar y escalable para Python (FastAPI).' : 'Scalable and robust testing framework for Python backends.', activeColor: 'text-[#0a9edc]', iconComponent: '/logos/python.svg' }
      ]
    }
  ];
};

export const getInfrastructureOptions = (lang: string): InfraOption[] => {
  const isEs = lang === 'es';
  return [
    {
      id: 'docker',
      title: isEs ? 'Configuración de Docker Compose' : 'Docker Compose Setup',
      description: isEs ? 'Configurar contenedor Docker Compose local para la base de datos' : 'Configure local Docker Compose container for database',
      iconComponent: SvglDockerLogo,
      bindingKey: 'withDocker',
      default: true
    },
    {
      id: 'ci',
      title: isEs ? 'Flujo de GitHub Actions' : 'GitHub Actions',
      description: isEs ? 'Configurar workflows de GitHub Actions para CI/CD continuo' : 'Configure GitHub Actions workflows for continuous CI/CD',
      iconComponent: SvglGithubLogo,
      bindingKey: 'withCi'
    },
    {
      id: 'linter',
      title: isEs ? 'Linter y Formateador con Biome' : 'Biome Linter & Formatter',
      description: isEs ? 'Reglas de formateo y linting ultrarrápidas con Biome' : 'Ultra-fast formatting and linting rules with Biome',
      iconComponent: '/logos/biome.svg',
      bindingKey: 'withLinter',
      default: true
    },
    {
      id: 'turborepo',
      title: isEs ? 'Monorepo con Turborepo' : 'Turborepo Monorepo',
      description: isEs ? 'Configurar Turborepo para escala óptima de múltiples paquetes (Siempre activo)' : 'Turborepo configuration for multi-package monorepo scale (Always active)',
      iconComponent: SvglTurborepoLogo,
      bindingKey: 'withTurborepo',
      default: true,
      isLocked: true
    }
  ];
};

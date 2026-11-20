export interface LocalizedString {
  es: string;
  en: string;
}

export interface FeatureCardData {
  id: string;
  colSpan: 'md:col-span-2' | 'md:col-span-3';
  accentColor: string;
  glowGradient: string;
  borderHoverColor: string;
  shadowHoverColor: string;
  title: LocalizedString;
  description: LocalizedString;
  badge?: LocalizedString;
}

export const featuresData: Record<string, FeatureCardData> = {
  mcp: {
    id: 'mcp-skills',
    colSpan: 'md:col-span-2',
    accentColor: 'brand-primary',
    glowGradient: 'from-brand-primary/8 via-brand-secondary/4 to-transparent',
    borderHoverColor: 'hover:border-brand-primary/40',
    shadowHoverColor: 'hover:shadow-brand-primary/10',
    title: {
      es: 'MCP + Ecosistema de Agentes',
      en: 'MCP + Agent Ecosystem',
    },
    description: {
      es: 'Conecta Cursor, Claude y Copilot con Figma, Linear y bases de datos a través del protocolo MCP nativo de Koko. Orquesta herramientas y esquemas vivos en tiempo real.',
      en: "Bridge Cursor, Claude, and Copilot with Figma, Linear, and databases via Koko's native MCP protocol. Orchestrate live schemas and tools in real time.",
    },
  },
  addons: {
    id: 'addons-orbit',
    colSpan: 'md:col-span-2',
    accentColor: 'brand-secondary',
    glowGradient: 'from-brand-primary/8 via-transparent to-brand-secondary/6',
    borderHoverColor: 'hover:border-brand-secondary/40',
    shadowHoverColor: 'hover:shadow-brand-secondary/10',
    title: {
      es: 'Add-Ons Modulares',
      en: 'Modular Add-Ons',
    },
    description: {
      es: 'Evoluciona tu arquitectura en cualquier momento del ciclo de vida. Inyecta Docker, autenticación, base de datos o CI/CD con un solo comando sin alterar tu stack existente.',
      en: 'Evolve your architecture throughout your project lifecycle. Inject Docker, authentication, databases, or CI/CD with a single command without disrupting your existing stack.',
    },
  },
  db: {
    id: 'koko-db',
    colSpan: 'md:col-span-2',
    accentColor: 'brand-secondary',
    glowGradient: 'from-brand-secondary/8 via-brand-primary/4 to-transparent',
    borderHoverColor: 'hover:border-brand-secondary/40',
    shadowHoverColor: 'hover:shadow-brand-secondary/10',
    title: {
      es: 'Koko DB',
      en: 'Koko DB',
    },
    description: {
      es: 'Aprovisionamiento automatizado de PostgreSQL, MySQL y MongoDB en contenedores Docker locales, sincronizados al instante con Drizzle, Prisma, SQLx y Alembic.',
      en: 'Automated provisioning for PostgreSQL, MySQL, and MongoDB via local Docker containers, seamlessly synchronized with Drizzle, Prisma, SQLx, and Alembic.',
    },
  },
  metrics: {
    id: 'performance-benchmark',
    colSpan: 'md:col-span-3',
    accentColor: 'brand-secondary',
    glowGradient: 'from-brand-secondary/6 via-brand-primary/4 to-transparent',
    borderHoverColor: 'hover:border-brand-secondary/40',
    shadowHoverColor: 'hover:shadow-brand-secondary/10',
    title: {
      es: 'Koko Métricas',
      en: 'Koko Metrics',
    },
    description: {
      es: 'Rendimiento nativo en ensamblador de Go con arranque en 1.2ms y ~1.5MB de RAM. Generación y scaffolding hasta 100x más rápido y ligero que herramientas en Node.js.',
      en: 'Native Go assembly performance with 1.2ms startup and ~1.5MB RAM. Scaffolding and build generation up to 100x faster and lighter than legacy Node.js tools.',
    },
  },
  doctor: {
    id: 'pipeline-stepper',
    colSpan: 'md:col-span-3',
    accentColor: 'emerald-500',
    glowGradient: 'from-emerald-500/6 via-brand-primary/4 to-transparent',
    borderHoverColor: 'hover:border-emerald-500/40',
    shadowHoverColor: 'hover:shadow-emerald-500/10',
    title: {
      es: 'Koko Doctor',
      en: 'Koko Doctor',
    },
    description: {
      es: 'Auditoría proactiva y auto-reparación contra el drift arquitectónico. Detecta inconsistencias en esquemas, dependencias y servicios Docker con resolución inmediata vía --fix.',
      en: 'Proactive audit and self-healing against architecture drift. Detects schema, dependency, and Docker service discrepancies with instant automated --fix repair.',
    },
  },
};

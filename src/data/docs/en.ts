import type { DocSection } from './types';

export const enDocsData: DocSection[] = [
    // ==========================================
    // CATEGORY: INTRODUCTION
    // ==========================================
    {
      id: 'quick-start',
      title: 'Quick Start',
      category: 'Introduction',
      isHighlighted: true,
      content: [
        {
          anchorId: 'philosophy',
          title: 'Koko CLI Philosophy',
          body: [
            '• Millisecond Cold-Start: Built with Go as a standalone native binary that launches instantly with zero runtime configuration overhead.',
            '• Premium Interactive TUI: Gorgeous terminal interface powered by Bubble Tea and Lipgloss featuring real-time spinner benchmarks and visual step indicators.',
            '• Monorepo Workspaces Out-of-the-Box: Automatically scaffolds Turborepo pipelines, pnpm workspaces, unified TypeScript configs, and ESLint/Prettier.',
            '• Smart Cross-Validation Engine: Active compatibility rules prevent creating broken or conflicting tech combinations in real-time.',
            '• Master Dependency Catalog: Centrally pinned package versions to guarantee reproducible builds and zero configuration drift.'
          ]
        },
        {
          anchorId: 'prerequisites',
          title: 'Prerequisites & Installation',
          body: [
            'You can run Koko CLI directly via Node.js/NPX or download the native Go binary for your operating system:'
          ],
          bullets: [
            'Node.js (LTS v18 or newer) - Recommended to run and build the generated JavaScript/TypeScript codebases.',
            'Docker & Docker Compose - Optional but recommended for local relational and NoSQL databases (PostgreSQL, MongoDB, MySQL).',
            'Go 1.21+ / Python 3.11+ - Required only if you scaffold pure Go Chi or Python FastAPI backends.'
          ],
          pre: '# Option 1: Run directly with NPX (No installation required)\nnpx koko-app init\n\n# Option 2: Global installation via npm/pnpm\nnpm install -g koko-app\nkoko init'
        },
        {
          anchorId: 'native-binaries',
          title: 'Native Binaries (GitHub Releases)',
          body: [
            'If you prefer not to depend on global Node.js, download the pre-compiled binary matching your platform from our GitHub Releases page:'
          ],
          nestedBlocks: [
            {
              anchorId: 'bin-windows',
              title: 'Windows (PowerShell or CMD)',
              body: ['Download koko-windows-amd64.exe, rename to koko.exe, and run directly:'],
              pre: '.\\koko.exe init'
            },
            {
              anchorId: 'bin-unix',
              title: 'macOS & Linux',
              body: ['Download the executable for your architecture, grant execution permissions, and run:'],
              pre: 'chmod +x koko\n./koko init'
            }
          ]
        },
        {
          anchorId: 'init-modes',
          title: 'Initialization Modes',
          body: [
            'Koko CLI features two distinct interactive modes tailored for maximum developer agility:',
            '• Quick Setup (Production Recipes): Pick a pre-configured production blueprint (SaaS Starter, Java Spring Boot, Enterprise NestJS, MERN, PERN, or FastAPI + React) and start building in under 2 seconds.',
            '• Manual Configuration (Step-by-Step): Customize your architecture layer by layer selecting Frontend, Backend, Database, ORM, Addons, and Git with live validation checks.'
          ]
        },
        {
          anchorId: 'builder-integration',
          title: 'Web Stack Builder Integration',
          body: [
            '• You can also use our interactive web builder at /en/builder to visually mix and match technologies via interactive cards.',
            '• The builder compiles your selections into the exact CLI command with all corresponding flags for 1-click terminal execution.'
          ]
        },
        {
          anchorId: 'quick-commands',
          title: 'Command Shortcuts & Quick Flags',
          body: [
            'Headless one-liners to bootstrap applications immediately skipping interactive terminal questions:'
          ],
          pre: '# Bootstrap default production recipe (SaaS Starter with Next.js + Drizzle + Better-Auth)\nkoko init my-saas -d\n\n# Bootstrap specific blueprint recipe\nkoko init my-app -r pern\n\n# Bootstrap custom manual stack with flags\nkoko init my-api -f none -b express --database postgres --orm drizzle -p pnpm --git yes'
        }
      ]
    },
    {
      id: 'tech-stack',
      title: 'Supported Tech Stack',
      category: 'Introduction',
      content: [
        {
          anchorId: 'overview',
          title: 'Technology Ecosystem (v2.0.0)',
          body: [
            'Koko CLI supports a diverse, modern catalog of client frameworks, backend runtimes, and database engines:'
          ]
        },
        {
          anchorId: 'frontend-layer',
          title: 'Frontend Frameworks',
          body: [
            '• Next.js (App Router): High-performance full-stack React framework with React Server Components (RSC), Server Actions, and asset optimization.',
            '• React + Vite: Ultra-fast Single Page Application (SPA) powered by Vite with instant Hot Module Replacement (HMR).',
            '• Nuxt (Vue 3): Fullstack Vue framework with the Nitro engine and hybrid SSR/SSG rendering.',
            '• Svelte (Svelte 5): Modern, reactive, compiler-driven web applications with minimal footprint.',
            '• None: Headless configuration for standalone backend APIs and microservices.'
          ]
        },
        {
          anchorId: 'backend-layer',
          title: 'Backend Runtimes & Frameworks',
          body: [
            '• Node.js / Express: Classic REST API architecture with strict TypeScript, middleware support, and modular routing.',
            '• NestJS: Enterprise-grade modular framework featuring controllers, services, dependency injection, and decorators.',
            '• Hono: Ultrafast, lightweight web framework built for TypeScript and edge runtime execution.',
            '• Go / Chi Router: High-performance Go web server with strict typing, minimal latency, and zero memory bloat.',
            '• Python / FastAPI: Async Python API framework with Pydantic v2 data validation and automatic interactive OpenAPI/Swagger docs.',
            '• None: For client applications utilizing Next.js Server Actions or Backend as a Service (BaaS).'
          ]
        },
        {
          anchorId: 'database-layer',
          title: 'Databases & ORMs',
          body: [
            'Koko cleanly separates database servers from Object-Relational Mappers for maximum flexibility:',
            '• PostgreSQL: Battle-tested relational database with first-class Drizzle ORM and Prisma support.',
            '• MongoDB: Document-based NoSQL database with elegant schema modeling via Mongoose or Prisma.',
            '• MySQL / MariaDB: Industry-standard SQL database engine.',
            '• SQLite: Embedded lightweight database, ideal for prototypes and zero-container local development.',
            '• GORM (Go): Feature-rich ORM for Go backends with automatic migrations and query builders.',
            '• SQLAlchemy / SQLModel (Python): The standard ORM ecosystem for Python with native async support.'
          ]
        },
        {
          anchorId: 'package-managers',
          title: 'Package Managers & Addons',
          body: [
            '• Package Managers: pnpm (recommended for monorepos and disk-efficient dependency deduplication), npm, bun, go_mod (Go), and pip/uv (Python).',
            '• Docker Compose: Local container orchestration for relational and document databases with persistent volumes.',
            '• GitHub Actions CI: Automated CI workflows for linting, typechecking, and testing.'
          ]
        }
      ]
    },

    // ==========================================
    // CATEGORY: CLI
    // ==========================================
    {
      id: 'tui-wizard',
      title: 'Interactive TUI Wizard',
      category: 'CLI',
      content: [
        {
          anchorId: 'tui-experience',
          title: 'Console Experience with Bubble Tea',
          body: [
            'Koko CLI leverages The Elm Architecture (TEA) in the terminal using Bubble Tea and Lipgloss styling.',
            '• Clean terminal rendering: no flickering or scattered stdout messages; the interface renders a solid, stateful dashboard.',
            '• Intuitive navigation: use arrow keys [↑/↓] or Vim bindings [k/j] to move the cursor, [Enter] to confirm, and [Esc] to navigate back.'
          ]
        },
        {
          anchorId: 'modes-explained',
          title: 'Selection Modes: Quick Setup vs Manual',
          body: [
            'Upon running `koko init`, the wizard prompts you with two distinct paths:'
          ],
          nestedBlocks: [
            {
              anchorId: 'quick-flow',
              title: 'Path 1: Quick Setup',
              body: [
                '1. Enter your project name (e.g. `my-saas`).',
                '2. Select "Quick Setup".',
                '3. Pick one of the official production recipes: ⚡ SaaS Starter, ☕ Java Spring Boot, 🏢 Enterprise NestJS, 💻 MERN Stack, 🚀 PERN Stack, 🐍 FastAPI + React, or 📱 Mobile Expo.',
                '4. Koko scaffolds files, initializes Git, and generates the manifest in less than a second.'
              ]
            },
            {
              anchorId: 'manual-flow',
              title: 'Path 2: Manual Configuration',
              body: [
                '1. Frontend Framework: Choose between Next.js, React + Vite, Nuxt, Svelte, or None.',
                '2. Backend Runtime: Choose between Express, FastAPI, Go Chi, NestJS, Hono, or None.',
                '3. Package Manager: Choose pnpm, npm, bun (or go_mod / pip for pure backends).',
                '4. Database: Choose PostgreSQL, MongoDB, MySQL, SQLite, or None.',
                '5. ORM / Query Builder: Options dynamically filtered according to DB and backend choices.',
                '6. Addons & Tooling: Docker Compose, GitHub Actions CI, or both.',
                '7. Git: Automatic Git repository initialization with tailored .gitignore.'
              ]
            }
          ]
        },
        {
          anchorId: 'live-validation-tui',
          title: 'Dynamic Disabling with Descriptive Reasons',
          body: [
            'The TUI evaluates cross-compatibility on every keystroke. If an option conflicts with previous choices, it is rendered in muted gray with an explicit explanation:',
            '• Example: Selecting `React + Vite` (SPA) and `None` for Backend automatically disables all Database options with: "Incompatible: Client-side SPA (react) cannot connect directly to DBs without a backend".'
          ]
        },
        {
          anchorId: 'runner-animation',
          title: 'Animated Runner Benchmarks',
          body: [
            'During physical file generation, Koko displays an animated progress spinner reporting Virtual File System (VFS) creation, disk writes, Git setup, and `koko.config.json` generation with precise timing benchmarks in seconds.'
          ]
        },
        {
          anchorId: 'keyboard-controls',
          title: 'Keyboard Shortcuts & Navigation Controls',
          body: [
            'The terminal interface is engineered for high-speed keyboard operations with first-class Vim and standard navigation shortcuts:'
          ],
          bullets: [
            '↑ / ↓ or k / j - Navigate up and down across the options menu.',
            'Enter - Confirm current selection and advance to next configuration step.',
            'Space - Toggle individual addon checkboxes in multi-select prompts.',
            'Esc - Go back to previous step without terminating execution.',
            'Ctrl + C - Safely cancel and terminate wizard execution.'
          ]
        }
      ]
    },
    {
      id: 'cli-commands',
      title: 'Commands & Flags',
      category: 'CLI',
      content: [
        {
          anchorId: 'command-init',
          title: 'The koko init Command',
          body: [
            'The primary command to scaffold a new workspace on your local machine:',
            'Syntax: `koko init [project-name] [flags]`'
          ],
          pre: 'koko init my-project'
        },
        {
          anchorId: 'flags-reference',
          title: 'Complete Flags Reference',
          body: [
            'All supported flags for automating project generation without interactive prompts:'
          ],
          bullets: [
            '-d, --default - Instantly bootstraps using the default recipe (SaaS Starter with Next.js + Drizzle + Better-Auth).',
            '-r, --recipie <name> - Chooses a production blueprint recipe: saas, pern, mern, fastapi_react, enterprise_nestjs, java_spring, mobile_expo.',
            '-f, --frontend <framework> - Frontend framework: nextjs, react, nuxt, svelte, astro, native, none.',
            '-b, --backend <runtime> - Backend runtime: express, hono, fastapi, go_chi, spring_boot, nestjs, self, none.',
            '--api <layer> - Typed API layer: trpc, orpc, none.',
            '-p, --package-manager <pm> - Package manager: pnpm, npm, bun, go_mod, pip, uv, mvn, gradle.',
            '--database <engine> - Database server: postgres, mongodb, mysql, sqlite, none.',
            '--orm <tool> - ORM or query tool: drizzle, prisma, mongoose, sqlalchemy, gorm, jpa, none.',
            '--auth <provider> - Authentication provider: better-auth, clerk, next-auth, none.',
            '--addons <tools> - Comma-separated addons: shadcn, lucide, svgl, motion, stripe, polar, resend, brevo, zod, docker, github_actions.',
            '--git <yes|no> - Initialize local Git repository (default: no in headless CLI mode).'
          ]
        },
        {
          anchorId: 'scripting-examples',
          title: 'CI/CD & Scripting Examples',
          body: [
            'Integrate Koko CLI into bash scripts, Makefiles, or CI/CD pipelines for automated scaffolding:'
          ],
          nestedBlocks: [
            {
              anchorId: 'ex-mern',
              title: 'Scaffold Complete MERN Stack',
              body: ['Scaffold a monorepo with React SPA, Express TS API, MongoDB, and Docker Compose:'],
              pre: 'koko init app-mern -r mern'
            },
            {
              anchorId: 'ex-fastapi-react',
              title: 'Scaffold FastAPI + React Vite',
              body: ['Scaffold React client and Python FastAPI backend with async support:'],
              pre: 'koko init app-python -r fastapi_react'
            },
            {
              anchorId: 'ex-go-api',
              title: 'Scaffold Pure Go Chi REST API',
              body: ['Scaffold a modular Go backend with PostgreSQL and GORM:'],
              pre: 'koko init api-go -f none -b go_chi --database postgres --orm gorm -p go_mod'
            }
          ]
        },
        {
          anchorId: 'command-add',
          title: 'Dynamic Addon Injection (koko add)',
          body: [
            'The `koko add <addon>` subcommand allows you to inject payment, authentication, email, or UI services into an existing Koko workspace weeks or months after creation, without manual wiring.',
            '• Context & Idempotency Check: Koko inspects the local `koko.config.json` manifest. If the service is already configured, it alerts you gracefully without duplicating code.',
            '• Official Dependencies Catalog: Queries Koko Master Catalog and installs exact versions in the appropriate workspace (`apps/web`, `apps/api`, or root).',
            '• Safe Environment Injection (.env): Safely appends required secret and publishable keys to `.env` and `.env.example` without overwriting existing variables.'
          ],
          bullets: [
            'stripe - Global payment processing with Stripe (injects STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY).',
            'polar - Developer-first payment integration with Polar.sh.',
            'resend - Transactional email delivery powered by Resend SDK.',
            'brevo - Marketing and transactional email engine with Brevo.',
            'shadcn - Base UI component primitives and Tailwind CSS utilities.',
            'lucide - Official Lucide Icons icon pack.',
            'zod - Strict runtime validation and type-safety with Zod.',
            'docker - Containerized developer infrastructure via docker-compose.yml.',
            'github_actions - CI/CD pipeline workflows for linting, testing, and integrity checks.'
          ],
          pre: '# Example: Inject Stripe payments into an existing project\nkoko add stripe\n\n# Example: Add transactional email service with Resend\nkoko add resend\n\n# Example: Incorporate shadcn/ui components\nkoko add shadcn'
        },
        {
          anchorId: 'command-doctor',
          title: 'The koko doctor Command',
          body: [
            'Diagnoses project architecture, detects discrepancies and drift against koko.config.json, and synchronizes manifest automatically. For an extensive deep-dive with CI/CD recipes, explore our dedicated Diagnostics guide.',
            '• 1-Click Manifest Healing: Run --fix to update configuration and align dependency versions.',
            '• Early Conflict Detection: Identifies Docker database port clashes and outdated packages before compilation.'
          ],
          bullets: [
            '-f, --fix - Automatically apply detected fixes and update koko.config.json.',
            '-d, --dir <path> - Target project directory to analyze (default: .).',
            '-v, --verbose - Output comprehensive diagnostic trace for each module.',
            '--json - Structured machine-readable output for automated CI/CD pipelines.'
          ],
          pre: '# Run project diagnostics\nkoko doctor\n\n# Diagnose and auto-repair koko.config.json\nkoko doctor --fix'
        },
        {
          anchorId: 'command-version',
          title: 'The koko version Command',
          body: [
            'Prints detailed build information, semantic version, operating system, architecture, and Go runtime version:'
          ],
          pre: 'koko version'
        }
      ]
    },
    {
      id: 'doctor',
      title: 'Diagnostics (koko doctor)',
      category: 'CLI',
      content: [
        {
          anchorId: 'doctor-overview',
          title: 'Diagnostics & Architecture Integrity',
          body: [
            'The `koko doctor` command is the built-in introspection and drift-control engine of Koko CLI. As codebases grow and engineering teams add dependencies, environment flags, and background services, original architectural conventions often suffer from silent configuration drift.',
            '• Sub-millisecond Execution: `koko doctor` audits your workspace directory tree, package managers, and container ports in under 20ms.',
            '• Active Drift Prevention: Verifies real file configurations against the single source of truth in `koko.config.json` and the Master Catalog.',
            '• Non-destructive Self-Healing: The `--fix` flag reconciles discrepancies and updates manifests automatically without breaking custom business logic.'
          ]
        },
        {
          anchorId: 'doctor-flags',
          title: 'Command Syntax & Flags Reference',
          body: [
            'Syntax: `koko doctor [flags]`',
            'All supported options for local developer audits and automated CI/CD quality gates:'
          ],
          bullets: [
            '-f, --fix - Automatically apply detected fixes and update koko.config.json.',
            '-d, --dir <path> - Target project directory to analyze (default: current directory .).',
            '-v, --verbose - Output verbose validation traces for all packages and configs.',
            '--json - Output machine-readable JSON summary for CI/CD pipelines and webhooks.'
          ],
          pre: '# Standard interactive audit\nkoko doctor\n\n# Diagnose and auto-repair workspace drift\nkoko doctor --fix\n\n# Analyze specific subdirectory with verbose trace\nkoko doctor --dir ./apps/web --verbose\n\n# JSON output for CI/CD status checks\nkoko doctor --json'
        },
        {
          anchorId: 'doctor-checks',
          title: 'The 5 Diagnostic Health Pillars',
          body: [
            'During execution, `koko doctor` runs five core diagnostic verifications across your codebase:',
            '• 1. Manifest Schema Validation: Validates that `koko.config.json` exists at the workspace root and strictly conforms to official JSON Schema specifications.',
            '• 2. Monorepo & Workspaces Mapping: For Turborepo and pnpm monorepos, verifies that `apps/*` and `packages/*` cross-links and TypeScript path aliases resolve cleanly.',
            '• 3. Dependency Catalog Drift: Compares installed package versions in `package.json`, `go.mod`, or `requirements.txt` against the Master Catalog to prevent outdated or vulnerable libraries.',
            '• 4. Docker Database Port Health: Probes database container ports declared in `docker-compose.yml` (PostgreSQL 5432, MongoDB 27017, MySQL 3306) to warn about host port collisions.',
            '• 5. Linter & Tooling Alignment: Checks that TypeScript (`tsconfig.json`), ESLint, Prettier, or Biome configurations adhere to recommended best practices.'
          ]
        },
        {
          anchorId: 'doctor-autofix',
          title: 'Self-Healing Mode (--fix)',
          body: [
            'Running `koko doctor --fix` executes a transactional reconciliation routine in four distinct phases:',
            '1. In-Memory Virtual Staging: Evaluates required adjustments inside the Virtual File System (VFS) before writing to disk.',
            '2. Manifest Re-alignment: Updates `koko.config.json` registering any untracked addons or modules.',
            '3. Script Reconciliation: Restores missing root development scripts (`dev`, `build`, `lint`) in `package.json`.',
            '4. Summary Benchmark: Reports all applied patches with execution time in milliseconds.'
          ],
          pre: '$ koko doctor --fix\n\n[✓] koko.config.json schema: OK\n[✓] Monorepo workspace mapping: OK\n[!] Dependency Drift: @auth/core version out of sync\n    -> Applying fix: updated koko.config.json to v2.0.0 catalog standard\n[✓] Docker container ports: No conflicts detected\n\n✓ Diagnostics passed. 1 auto-fix applied successfully in 18ms.'
        },
        {
          anchorId: 'doctor-cicd',
          title: 'CI/CD Pipeline Integration (GitHub Actions)',
          body: [
            'Integrate `koko doctor` as an automated gatekeeper in your GitHub Actions workflows to ensure pull requests maintain architectural consistency:'
          ],
          pre: 'name: Architecture Integrity Check\n\non:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]\n\njobs:\n  audit:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Setup Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: 20\n          \n      - name: Install Koko CLI\n        run: npm install -g koko-app\n        \n      - name: Run Koko Doctor Audit\n        run: koko doctor'
        }
      ]
    },
    {
      id: 'validation-rules',
      title: 'Cross-Validation Safety Rules',
      category: 'CLI',
      content: [
        {
          anchorId: 'rules-overview',
          title: 'Real-Time Compatibility Engine',
          body: [
            'Unlike traditional scaffolding generators that generate broken templates when conflicting options are selected, Koko enforces strict validation rules via `internal/compatibility`. If invalid flags are passed via terminal or selected in the TUI, the CLI exits immediately with clear error diagnostics and recommended solutions.'
          ]
        },
        {
          anchorId: 'the-7-rules',
          title: 'The 7 Safety Rules',
          body: [
            '• Rule 1: Both Frontend and Backend set to None: A project cannot have both sides empty; at least one Frontend or Backend must be selected.',
            '• Rule 2: Client SPAs connecting to DBs without a Backend: Pure client-side SPAs (React + Vite or Svelte) cannot embed direct database drivers or ORMs without a server API.',
            '• Rule 3: Database vs ORM consistency: You cannot select an ORM if the database is set to "none".',
            '• Rule 4: Relational SQL vs NoSQL Document ORMs: Drizzle, SQLAlchemy, and GORM cannot be used with MongoDB. Mongoose cannot be used with SQL databases (PostgreSQL, MySQL, SQLite).',
            '• Rule 5: Language Runtime vs ORM Matrix: SQLAlchemy is exclusive to Python. GORM is exclusive to Go. Drizzle, Prisma, and Mongoose are exclusive to Node.js / TypeScript.',
            '• Rule 6: Package Manager Compatibility: Standalone Go backends require `go_mod`. Standalone Python backends require `pip` or `uv`.',
            '• Rule 7: Auth Provider Compatibility: Better-Auth requires a Node.js/TypeScript runtime. NextAuth.js requires Next.js as the frontend.'
          ]
        },
        {
          anchorId: 'error-example',
          title: 'Example Error Output',
          body: [
            'Running a conflicting command triggers informative diagnostic feedback:'
          ],
          pre: 'koko init my-app -f react -b none --database postgres --orm drizzle\n\n# CLI Output:\n# ✗ Incompatible stack error:\n#   Una aplicación SPA cliente (react) sin backend no puede conectarse directamente a la base de datos \'postgres\'\n#   Suggestion: Agrega un backend (como Express, Hono, FastAPI o Go Chi) o usa un framework fullstack (como Next.js o Nuxt)'
        }
      ]
    },

    // ==========================================
    // CATEGORY: PROJECT STRUCTURE
    // ==========================================
    {
      id: 'project-structure',
      title: 'Project Structure',
      category: 'Project Structure',
      content: [
        {
          anchorId: 'monorepo-layout',
          title: 'Monorepo Architecture (Workspaces + Turborepo)',
          body: [
            'When configuring decoupled frontend and backend services, Koko structures a clean monorepo powered by pnpm workspaces and Turborepo for high-speed parallel builds:'
          ],
          tree: [
            { name: 'my-project/', type: 'folder', depth: 0, description: 'Root monorepo workspace directory' },
            { name: 'apps/', type: 'folder', depth: 1, description: 'Executable applications and services' },
            { name: 'web/', type: 'folder', depth: 2, description: 'Frontend application (Next.js, React, etc.)' },
            { name: 'api/', type: 'folder', depth: 2, description: 'Backend API server (Express, Go Chi, FastAPI, etc.)' },
            { name: 'packages/', type: 'folder', depth: 1, description: 'Shared packages and configurations' },
            { name: 'db/', type: 'folder', depth: 2, description: 'Shared database client and ORM schemas' },
            { name: 'tsconfig/', type: 'folder', depth: 2, description: 'Shared base TypeScript configurations' },
            { name: 'docker-compose.yml', type: 'file', depth: 1, description: 'Local database and container services setup' },
            { name: 'koko.config.json', type: 'file', depth: 1, description: 'Koko workspace configuration manifest' },
            { name: 'package.json', type: 'file', depth: 1, description: 'Root configuration defining workspace packages' },
            { name: 'pnpm-workspace.yaml', type: 'file', depth: 1, description: 'pnpm package definitions' },
            { name: 'turbo.json', type: 'file', depth: 1, description: 'Turborepo build pipeline and cache rules' },
            { name: 'README.md', type: 'file', depth: 1, description: 'Project documentation and quickstart commands' }
          ]
        },
        {
          anchorId: 'saas-starter-layout',
          title: 'Standalone Layout: SaaS Starter (Next.js)',
          body: [
            'For the SaaS Starter recipe (Next.js App Router + Drizzle + Better-Auth), Koko structures a scalable fullstack architecture:'
          ],
          tree: [
            { name: 'my-saas/', type: 'folder', depth: 0, description: 'SaaS project root directory' },
            { name: 'src/', type: 'folder', depth: 1, description: 'Application source code' },
            { name: 'app/', type: 'folder', depth: 2, description: 'Next.js App Router pages and Server Actions' },
            { name: 'api/', type: 'folder', depth: 3, description: 'Auth endpoints and payment webhooks' },
            { name: 'page.tsx', type: 'file', depth: 3, description: 'Main landing page' },
            { name: 'layout.tsx', type: 'file', depth: 3, description: 'Root layout with theme and auth providers' },
            { name: 'components/', type: 'folder', depth: 2, description: 'UI component library (shadcn UI / Tailwind)' },
            { name: 'lib/', type: 'folder', depth: 2, description: 'Utilities, auth client, and database connection' },
            { name: 'db/', type: 'folder', depth: 3, description: 'Drizzle schema definitions and SQL migrations' },
            { name: 'docker-compose.yml', type: 'file', depth: 1, description: 'Local PostgreSQL container' },
            { name: 'koko.config.json', type: 'file', depth: 1, description: 'Koko configuration manifest' },
            { name: 'next.config.mjs', type: 'file', depth: 1, description: 'Next.js compiler configuration' }
          ]
        },
        {
          anchorId: 'go-backend-layout',
          title: 'Backend Layout: Go Chi Router',
          body: [
            'For Go-powered backends, Koko enforces standard Golang project layout conventions:'
          ],
          tree: [
            { name: 'api-go/', type: 'folder', depth: 0, description: 'Go server root folder' },
            { name: 'cmd/', type: 'folder', depth: 1, description: 'Executable build entrypoints' },
            { name: 'api/', type: 'folder', depth: 2 },
            { name: 'main.go', type: 'file', depth: 3, description: 'Chi router bootstrap and server startup' },
            { name: 'pkg/', type: 'folder', depth: 1, description: 'Application modules and business logic' },
            { name: 'handlers/', type: 'folder', depth: 2, description: 'HTTP route handlers' },
            { name: 'db/', type: 'folder', depth: 2, description: 'Database client connection and GORM models' },
            { name: 'go.mod', type: 'file', depth: 1, description: 'Go module dependencies manifest' },
            { name: 'go.sum', type: 'file', depth: 1, description: 'Go module checksums file' }
          ]
        }
      ]
    },
    {
      id: 'koko-config',
      title: 'The koko.config.json Manifest',
      category: 'Project Structure',
      content: [
        {
          anchorId: 'manifest-purpose',
          title: 'The koko.config.json Manifest',
          body: [
            'On project initialization, Koko creates a `koko.config.json` manifest at the root. This file acts as the immutable single source of truth for your architecture, allowing developer tools and future commands to inspect your tech stack without parsing config files manually.'
          ]
        },
        {
          anchorId: 'json-schema',
          title: 'JSON Schema Specification',
          body: [
            'The standardized schema published at `https://koko-cli.dev/schema.json` contains four main sections: `project`, `architecture`, `stack`, and `features`:'
          ],
          pre: '{\n  "$schema": "https://koko-cli.dev/schema.json",\n  "project": {\n    "name": "my-super-app",\n    "cliVersion": "v2.0.0",\n    "createdAt": "2026-09-01T12:00:00Z"\n  },\n  "architecture": {\n    "layout": "monorepo",\n    "packageManager": "pnpm"\n  },\n  "stack": {\n    "frontend": {\n      "framework": "nextjs",\n      "language": "typescript",\n      "styling": "tailwindcss"\n    },\n    "backend": {\n      "framework": "express",\n      "language": "typescript"\n    },\n    "database": {\n      "provider": "postgres",\n      "orm": "drizzle"\n    }\n  },\n  "features": {\n    "auth": {\n      "provider": "better-auth",\n      "status": "installed"\n    },\n    "infrastructure": {\n      "dockerCompose": true,\n      "ciCd": "github_actions"\n    }\n  }\n}'
        }
      ]
    },

    // ==========================================
    // CATEGORY: ADVANCED
    // ==========================================
    {
      id: 'recipes-deep-dive',
      title: 'Production Recipes',
      category: 'Advanced',
      content: [
        {
          anchorId: 'recipes-overview',
          title: 'Official Blueprint Architecture',
          body: [
            'Koko CLI recipes are production-ready templates with pinned dependencies from the Master Catalog, preconfigured linters, unit tests, and Docker container support.'
          ]
        },
        {
          anchorId: 'recipe-saas',
          title: '⚡ SaaS Starter (Fullstack Next.js)',
          body: [
            '• Stack: Next.js (App Router, React 19) + PostgreSQL + Prisma ORM + Better-Auth + Stripe + Resend + Docker.',
            '• Features: Complete authentication flow with secure sessions, PostgreSQL relational schema with migrations, Stripe subscription payments, and accessible UI components with Tailwind CSS.',
            '• Quick command: `koko init my-saas -r saas-next`'
          ]
        },
        {
          anchorId: 'recipe-java-spring',
          title: '☕ Enterprise Java Spring Boot (Spring Boot 3 + PostgreSQL)',
          body: [
            '• Stack: React SPA (or Angular) + Java Spring Boot 3 (JDK 21) + PostgreSQL + Spring Security + Docker Compose.',
            '• Features: High-concurrency enterprise multi-tier architecture, JPA/Hibernate PostgreSQL connection, production Docker Compose configuration, and JUnit 5 testing suite.',
            '• Quick command: `koko init my-enterprise-app -r java-spring`'
          ]
        },
        {
          anchorId: 'recipe-enterprise-nestjs',
          title: '🏢 Enterprise Full-Stack NestJS (NestJS + Next.js Monorepo)',
          body: [
            '• Stack: Next.js + NestJS + PostgreSQL + Prisma ORM + Better-Auth + Docker Compose + Turborepo.',
            '• Features: Clean Architecture / DDD modular architecture, strict dependency injection, Zod schema validation, and unified Turborepo monorepo workspace.',
            '• Quick command: `koko init my-corp-app -r enterprise-nestjs`'
          ]
        },
        {
          anchorId: 'recipe-mern',
          title: '💻 MERN Stack (MongoDB + Express + React + Node)',
          body: [
            '• Stack: React (Vite, TS) + Node.js Express (TS) + MongoDB + Mongoose + Docker.',
            '• Architecture: Monorepo workspace with ready-to-run MongoDB Docker container, typed Mongoose models, and schema validation.',
            '• Quick command: `koko init my-mern -r mern`'
          ]
        },
        {
          anchorId: 'recipe-pern',
          title: '🚀 PERN Stack (PostgreSQL + Express + React + Node)',
          body: [
            '• Stack: React (Vite, TS) + Node.js Express (TS) + PostgreSQL + Prisma ORM + Docker.',
            '• Architecture: Decoupled Turborepo monorepo, shared `packages/db` package for the generated Prisma client, and unified development scripts.',
            '• Quick command: `koko init my-pern -r pern`'
          ]
        },
        {
          anchorId: 'recipe-fastapi',
          title: '🐍 FastAPI + React (Python Async + Vite SPA)',
          body: [
            '• Stack: Python FastAPI + React (Vite) SPA + PostgreSQL + Pydantic v2 + Uvicorn.',
            '• Features: Asynchronous Python backend with preconfigured CORS for Vite client, interactive Swagger API docs at `/docs`, and dependency management via `requirements.txt`.',
            '• Quick command: `koko init my-python -r python-fastapi`'
          ]
        },
        {
          anchorId: 'recipe-mobile-expo',
          title: '📱 Mobile Cross-Platform Expo (Expo React Native + Express API)',
          body: [
            '• Stack: Expo (React Native, TS) + Node Express API + PostgreSQL + Supabase Auth + Turborepo.',
            '• Features: Cross-platform mobile application for iOS and Android sharing schemas and validation types with a Node.js backend.',
            '• Quick command: `koko init my-mobile-app -r mobile-expo`'
          ]
        }
      ]
    },
    {
      id: 'troubleshooting',
      title: 'Troubleshooting',
      category: 'Advanced',
      content: [
        {
          anchorId: 'docker-ports',
          title: 'Docker Port Allocation Conflicts',
          body: [
            'If you encounter `port is already allocated` when running `docker compose up -d` (port 5432 or 27017):',
            '• Cause: You have a local PostgreSQL or MongoDB instance running outside Docker.',
            '• Solution: Stop the local system service or edit `docker-compose.yml` to map host ports to an alternative number (e.g. `"5433:5432"`).'
          ]
        },
        {
          anchorId: 'unix-permissions',
          title: 'Execution Permissions on macOS & Linux',
          body: [
            'If you download native binaries directly from GitHub Releases and receive `permission denied` or Gatekeeper security prompts:',
            '• On Linux/macOS: Grant execution permissions using `chmod +x koko`.',
            '• On macOS (Gatekeeper): If the binary is quarantined, run `xattr -d com.apple.quarantine koko` or allow it via System Settings > Privacy & Security.'
          ]
        },
        {
          anchorId: 'pnpm-workspace-issues',
          title: 'Monorepo Workspace Linking (pnpm)',
          body: [
            'If local package symlinks in `packages/db` fail to resolve:',
            '• Make sure you have `pnpm` (v9 or newer) installed.',
            '• Run `pnpm install` from the project root so workspace symlinks are properly established.'
          ]
        }
      ]
    },
    {
      id: 'contributing',
      title: 'Contributing Guide',
      category: 'Advanced',
      content: [
        {
          anchorId: 'open-source',
          title: 'Open Source Community',
          body: [
            'Koko CLI is 100% open source under the MIT license. We actively welcome contributions including new templates, Go engine performance improvements, bug fixes, and documentation updates.'
          ]
        },
        {
          anchorId: 'local-setup',
          title: 'Local Development Environment Setup',
          body: [
            'Steps to clone, build, and test Koko CLI locally on your machine:'
          ],
          nestedBlocks: [
            {
              anchorId: 'step-clone',
              title: '1. Clone Repository',
              body: ['Clone the official GitHub repository and navigate to the directory:'],
              pre: 'git clone https://github.com/BlasVernazza06/koko-cli.git\ncd koko-cli'
            },
            {
              anchorId: 'step-run-go',
              title: '2. Run and Build in Go',
              body: ['Requires Go 1.21+. You can run the CLI directly from source or compile the binary:'],
              pre: '# Run directly from source\ngo run main.go init\n\n# Compile binary locally\ngo build -o koko main.go'
            },
            {
              anchorId: 'step-tests',
              title: '3. Run Test Suite',
              body: ['Execute the automated unit and compatibility test suite:'],
              pre: 'go test ./... -v'
            }
          ]
        },
        {
          anchorId: 'project-architecture-code',
          title: 'Go Codebase Architecture',
          body: [
            '• `cmd/`: Cobra CLI commands (`init.go`, `version.go`, `root.go`), Bubble Tea TUI state machine (`tui.go`), and Lipgloss views (`cmd/views/`).',
            '• `internal/compatibility/`: Real-time cross-validation engine and logical safety rules.',
            '• `internal/config/`: `koko.config.json` manifest builder and serializer.',
            '• `internal/scaffold/`: Scaffolding engine, template handlers, and Virtual File System (`vfs`).',
            '• `internal/catalog/`: Central master catalog for npm and external library package versions.'
          ]
        }
      ]
    },

    // ==========================================
    // CATEGORY: FAQ
    // ==========================================
    {
      id: 'faq',
      title: 'Frequently Asked Questions',
      category: 'FAQ',
      content: [
        {
          anchorId: 'why-go',
          title: 'Why is the Koko CLI written in Go?',
          body: [
            'Go enables us to compile a single, dependency-free binary for the end-user. This guarantees instant execution (sub-millisecond cold start) and removes the need to configure global Node.js setups or manage npm version conflicts just to scaffold a project.'
          ],
          tags: ['go', 'cli', 'performance']
        },
        {
          anchorId: 'offline-mode',
          title: 'Can I run Koko offline without an internet connection?',
          body: [
            'Absolutely! Once you have the Koko binary or package installed, the CLI generates all files, configurations, schemas, and scripts 100% locally on your machine without contacting external servers.'
          ],
          tags: ['offline', 'general', 'infrastructure']
        },
        {
          anchorId: 'monorepo-support',
          title: 'How does Koko handle Monorepo workspaces?',
          body: [
            'When you choose separate frontend and backend frameworks (or select recipes like PERN or MERN), Koko automatically scaffolds a monorepo workspace powered by pnpm workspaces and Turborepo (`turbo.json`). This enables shared database schemas (`packages/db`) and TypeScript configs with zero code duplication.'
          ],
          tags: ['monorepo', 'architecture', 'turborepo']
        },
        {
          anchorId: 'koko-doctor-drift',
          title: 'How does "koko doctor" detect and repair architecture drift?',
          body: [
            'koko doctor is Koko\'s introspection and diagnostic engine. In under 20ms, it analyzes your project tree, dependencies declared in package.json/go.mod/requirements.txt, and container configurations, comparing them against the koko.config.json manifest and the Master Catalog.',
            'If it detects outdated dependencies, Docker port collisions, or monorepo workspace inconsistencies, running `koko doctor --fix` automatically and safely reconciles the discrepancies.'
          ],
          tags: ['cli', 'doctor', 'architecture', 'performance']
        },
        {
          anchorId: 'quick-vs-manual',
          title: 'What is the difference between Quick Setup (Recipes) and Manual Configuration?',
          body: [
            'Quick Setup lets you initialize battle-tested, production-ready stacks in a single step (such as SaaS Starter with Next.js + Drizzle + Better-Auth + Stripe, Enterprise NestJS, Java Spring Boot, or FastAPI + React).',
            'Manual Configuration gives you granular control over every technological layer: choose your frontend, backend, package manager, database, ORM, auth provider, and DevOps tooling with real-time compatibility validation.'
          ],
          tags: ['templates', 'customization', 'cli', 'general']
        },
        {
          anchorId: 'auth-providers',
          title: 'Which authentication providers does Koko support and how are they configured?',
          body: [
            'Koko provides first-class support for Better-Auth, Clerk, and NextAuth (Auth.js). When selecting a provider, Koko generates the API routes (`/api/auth/[...all]`), database user/session schemas in your ORM, route protection middlewares, and client-side hooks out of the box.',
            'If your project does not require built-in authentication or relies on external BaaS solutions, you can select "none" in the wizard or pass the `--auth none` flag.'
          ],
          tags: ['modules', 'security', 'architecture']
        },
        {
          anchorId: 'database-migrations',
          title: 'How are database migrations handled with Drizzle or Prisma?',
          body: [
            'In monorepo setups, database schemas live in the shared `packages/db` package. Koko includes preconfigured scripts to streamline the workflow:',
            '• Drizzle ORM: Run `pnpm --filter @repo/db db:generate` to generate SQL migration files from your TypeScript schemas, and `pnpm --filter @repo/db db:migrate` (or `db:push`) to apply them.',
            '• Prisma: Run `pnpm --filter @repo/db db:migrate` to run migrations, or `pnpm --filter @repo/db db:studio` to open Prisma\'s visual data browser.'
          ],
          tags: ['databases', 'drizzle', 'prisma', 'architecture']
        },
        {
          anchorId: 'polyglot-support',
          title: 'How does TypeScript frontend integration work with Go or Python backends?',
          body: [
            'Koko scaffolds a clean monorepo layout with `apps/web` (Next.js or React Vite) and `apps/api` (Go Chi or Python FastAPI).',
            'The backend includes preconfigured CORS settings targeting your frontend port, strict JSON serialization schemas (via Pydantic v2 in Python or typed structs in Go), and root orchestrator scripts to run both services concurrently.'
          ],
          tags: ['go', 'python', 'fastapi', 'architecture']
        },
        {
          anchorId: 'package-managers',
          title: 'Why is pnpm recommended over npm or bun for monorepo architectures?',
          body: [
            'pnpm uses a content-addressable store with hard links, saving gigabytes of disk space and preventing phantom dependencies across workspace packages.',
            'Nevertheless, Koko fully supports bun for lightning-fast package installations and standard npm for broad compatibility in enterprise environments.'
          ],
          tags: ['cli', 'performance', 'packages']
        },
        {
          anchorId: 'docker-compose-default',
          title: 'Is Docker required to use Koko?',
          body: [
            'No, Docker is completely optional. If you prefer cloud-hosted database providers (such as Supabase, Neon, or MongoDB Atlas), you can set `--docker=false` or deselect Docker Compose during manual configuration.'
          ],
          tags: ['docker', 'databases', 'infrastructure']
        },
        {
          anchorId: 'deployment-options',
          title: 'How do you deploy Koko-generated projects to production?',
          body: [
            'Scaffolded projects strictly adhere to open web standards with zero vendor lock-in. Frontends can be deployed instantly to Vercel, Netlify, or Cloudflare Pages by connecting your Git repository.',
            'For backends and databases, Koko provides optimized multi-stage Dockerfiles ready for deployment on Railway, Fly.io, Render, AWS ECS, or any VPS via Docker Compose.'
          ],
          tags: ['infrastructure', 'docker', 'ci/cd']
        },
        {
          anchorId: 'ui-addons',
          title: 'How are UI libraries like shadcn/ui, Lucide, and Motion integrated?',
          body: [
            'When choosing UI addons via the CLI or Stack Builder, Koko preconfigures Tailwind CSS v4, optimized fonts, class utilities (clsx, tailwind-merge), and accessible shadcn/ui base components in `components/ui`.',
            'It also includes Lucide icons (@lucide/svelte or lucide-react) and fluid animations with Motion, fully typed and ready to use.'
          ],
          tags: ['templates', 'customization', 'frontend']
        },
        {
          anchorId: 'api-layers',
          title: 'What are the benefits of using tRPC or oRPC over traditional REST APIs?',
          body: [
            'tRPC and oRPC deliver end-to-end type safety between your frontend and backend without requiring manual code generation or intermediate OpenAPI compilation.',
            'If you change a server procedure or data model, TypeScript immediately flags compilation errors across your frontend client before hitting production, preventing contract mismatches.'
          ],
          tags: ['architecture', 'modules', 'api']
        },
        {
          anchorId: 'extend-after-creation',
          title: 'Can I add new modules or change databases after initial project creation?',
          body: [
            'Yes! Koko generates completely modular and decoupled architectures. You can add new applications under `apps/`, new shared libraries in `packages/`, or swap databases by updating `packages/db`.',
            'After making changes, run `koko doctor --fix` so Koko automatically updates `koko.config.json` and verifies dependency integrity.'
          ],
          tags: ['customization', 'configuration', 'general']
        },
        {
          anchorId: 'compatibility-safeguards',
          title: 'Why does the CLI prevent certain tech combinations (e.g., React SPA + direct ORM)?',
          body: [
            'To safeguard your application\'s security and architectural integrity. A client-side Single Page Application (SPA) running in user browsers cannot safely hold secret database credentials or connect directly to PostgreSQL or MongoDB.',
            'Koko\'s internal/compatibility engine intercepts these architectural pitfalls during configuration and suggests appropriate solutions like adding a backend API (Express, Hono, FastAPI, Go) or choosing a fullstack framework (Next.js, Nuxt).'
          ],
          tags: ['architecture', 'security', 'cli']
        },
        {
          anchorId: 'ci-cd-workflows',
          title: 'What automated checks does the generated GitHub Actions workflow perform?',
          body: [
            'The `.github/workflows/ci.yml` workflow generated by Koko runs three critical validation phases on every Pull Request and push to main:',
            '• 1. Strict type-checking with `tsc --noEmit` across all workspace packages.',
            '• 2. Linting and formatting checks with Biome or ESLint + Prettier to maintain code quality.',
            '• 3. Production build verification (`turbo build` or `npm run build`) and automated unit test execution.'
          ],
          tags: ['ci/cd', 'infrastructure', 'performance']
        },
        {
          anchorId: 'is-free',
          title: 'Is Koko open source and free for commercial use?',
          body: [
            'Yes, Koko is 100% open source under the MIT license. You can use it completely free of charge for personal projects, open-source work, and commercial production products.'
          ],
          tags: ['general', 'license', 'commercial']
        },
        {
          anchorId: 'supported-os',
          title: 'What operating systems are supported?',
          body: [
            'Koko is completely cross-platform and thoroughly tested on Windows (PowerShell, CMD, WSL2), macOS (Apple Silicon M1/M2/M3 and Intel x86_64), and all major Linux distributions.'
          ],
          tags: ['general', 'os', 'compatibility']
        },
        {
          anchorId: 'koko-add-workflow',
          title: 'How does "koko add" inject services into existing projects?',
          body: [
            'Starting in v2.0, Koko includes the `koko add <service|addon>` subcommand. If you started a project without payments or email and later need Stripe, Resend, or shadcn/ui components, you don\'t have to configure packages or variables manually.',
            'When executing `koko add stripe`, Koko atomically updates the `koko.config.json` manifest, injects npm packages into the relevant workspace, appends environment variables to `.env`, and copies required template files.'
          ],
          tags: ['cli', 'modules', 'customization', 'configuration']
        },
        {
          anchorId: 'universal-auto-wiring',
          title: 'What is Universal Go Template Auto-Wiring?',
          body: [
            'Koko v2.0 introduces conditional semantic helpers in its Go `text/template` engine using `[[` and `]]` delimiters (`hasAuth`, `hasPayment`, `hasEmail`, `isAPI`, `isORM`).',
            'This guarantees that generated source files only import and wire up providers (e.g., TRPCReactProvider, Stripe, AuthClient) for services you actually selected, eliminating orphan code and broken imports.'
          ],
          tags: ['go', 'templates', 'architecture']
        },
        {
          anchorId: 'decoupled-saas-services',
          title: 'Why are SaaS Payments (Stripe/Polar) and Email (Resend/Brevo) decoupled?',
          body: [
            'Unlike UI addons such as lucide or motion which are multi-selectable, SaaS infrastructure services like payments and transactional email require dedicated SDK initializations and webhook endpoints with single-select architecture.',
            'In Koko v2.0 they have dedicated steps in the interactive wizard and direct CLI flags (`--payments stripe` and `--email resend`).'
          ],
          tags: ['architecture', 'modules', 'saas']
        },
        {
          anchorId: 'crypto-secrets-env',
          title: 'How does Koko generate cryptographic secrets inside .env files?',
          body: [
            'Koko CLI leverages Go\'s native `crypto/rand` package to generate 32-byte Base64 URL-safe strings with genuine cryptographic entropy.',
            'Keys like `BETTER_AUTH_SECRET`, `NEXTAUTH_SECRET`, or `JWT_SECRET` no longer use static placeholders, securing your sessions and tokens from the first second without manual intervention.'
          ],
          tags: ['security', 'devops', 'configuration']
        }
      ]
    }
];

import type { DocSection } from './types';

export const enDocsData: DocSection[] = [
  {
    "id": "quick-start",
    "title": "Quick Start",
    "subtitle": "Quick guide to install Koko CLI and bootstrap your first production-ready monorepo in under 2 minutes.",
    "category": "Introduction",
    "isHighlighted": true,
    "content": [
      {
        "anchorId": "philosophy",
        "title": "Koko CLI Philosophy",
        "body": [
          "• Millisecond Cold-Start: Built with Go as a standalone native binary that launches instantly with zero runtime configuration overhead.",
          "• Premium Interactive TUI: Gorgeous terminal interface powered by Bubble Tea and Lipgloss featuring real-time spinner benchmarks and visual step indicators.",
          "• Monorepo Workspaces Out-of-the-Box: Automatically scaffolds Turborepo pipelines, pnpm workspaces, unified TypeScript configs, and ESLint/Prettier.",
          "• Smart Cross-Validation Engine: Active compatibility rules prevent creating broken or conflicting tech combinations in real-time.",
          "• Master Dependency Catalog: Centrally pinned package versions to guarantee reproducible builds and zero configuration drift."
        ]
      },
      {
        "anchorId": "prerequisites",
        "title": "Prerequisites & Installation",
        "body": [
          "You can run Koko CLI directly via Node.js/NPX or download the native Go binary for your operating system:"
        ],
        "bullets": [
          "Node.js (LTS v18 or newer) - Recommended to run and build the generated JavaScript/TypeScript codebases.",
          "Docker & Docker Compose - Optional but recommended for local relational and NoSQL databases (PostgreSQL, MongoDB, MySQL).",
          "Go 1.21+ / Python 3.11+ - Required only if you scaffold pure Go Chi or Python FastAPI backends."
        ],
        "pre": "# Option 1: Run directly with NPX (No installation required)\nnpx koko-app init\n\n# Option 2: Global installation via npm/pnpm\nnpm install -g koko-app\nkoko init"
      },
      {
        "anchorId": "native-binaries",
        "title": "Native Binaries (GitHub Releases)",
        "body": [
          "If you prefer not to depend on global Node.js, download the pre-compiled binary matching your platform from our [official GitHub Releases](https://github.com/BlasVernazza06/koko-cli/releases):"
        ],
        "nestedBlocks": [
          {
            "anchorId": "bin-windows",
            "title": "Windows (PowerShell or CMD)",
            "body": [
              "Download koko-windows-amd64.exe, rename to koko.exe, and run directly:"
            ],
            "pre": ".\\koko.exe init"
          },
          {
            "anchorId": "bin-unix",
            "title": "macOS & Linux",
            "body": [
              "Download the executable for your architecture, grant execution permissions, and run:"
            ],
            "pre": "chmod +x koko\n./koko init"
          }
        ]
      },
      {
        "anchorId": "init-modes",
        "title": "Initialization Modes",
        "body": [
          "Koko CLI features two distinct interactive modes tailored for maximum developer agility:",
          "• Quick Setup ([Production Recipes](/docs/recipes-deep-dive)): Pick a pre-configured production blueprint (SaaS Starter, Java Spring Boot, Enterprise NestJS, MERN, PERN, or FastAPI + React) and start building in under 2 seconds.",
          "• Manual Configuration (Step-by-Step): Customize your architecture layer by layer selecting Frontend, Backend, Database, ORM, Addons, and Git with live validation checks."
        ]
      },
      {
        "anchorId": "builder-integration",
        "title": "Web Stack Builder Integration",
        "body": [
          "• You can also use our interactive web builder at [/builder](/builder) to visually mix and match technologies via interactive cards.",
          "• The builder compiles your selections into the exact CLI command with all corresponding flags for 1-click terminal execution."
        ]
      },
      {
        "anchorId": "quick-commands",
        "title": "Command Shortcuts & Quick Flags",
        "body": [
          "Headless one-liners to bootstrap applications immediately skipping interactive terminal questions:"
        ],
        "pre": "# Bootstrap default production recipe (SaaS Starter with Next.js + Drizzle + Better-Auth)\nkoko init my-saas -d\n\n# Bootstrap specific blueprint recipe\nkoko init my-app -r pern\n\n# Bootstrap custom manual stack with flags\nkoko init my-api -f none -b express --database postgres --orm drizzle -p pnpm --git yes"
      }
    ],
    "badge": "Essential"
  },
  {
    "id": "whats-new-v21",
    "title": "What's New in v2.1",
    "subtitle": "Discover the latest native scaffolding capabilities, MCP server, dependency auto-healing, and testing.",
    "category": "Introduction",
    "badge": "v2.1",
    "isHighlighted": true,
    "content": [
      {
        "anchorId": "v21-overview",
        "title": "Koko CLI v2.1 — AI-Native Developer Platform",
        "callout": {
          "type": "new",
          "title": "Official Release v2.1.0",
          "text": "Koko takes a generational leap: evolving from a scaffolding CLI into an AI-native developer platform, introducing a native MCP server over stdio, official agent plugin ecosystem, unified database CLI (koko db), and an extended 5-module health doctor with auto-fix."
        },
        "body": [
          "• Native Go [MCP Server](/docs/mcp-server): Direct JSON-RPC 2.0 communication over stdio with Claude Desktop, Cursor, Antigravity, and Zed.",
          "• Official Agent Plugin: Slash commands (/koko:new, /koko:add, /koko:doctor) and specialized Stack Architect agent.",
          "• Unified Database CLI: [koko db](/docs/database-cli) command abstracting Drizzle, Prisma, SQLx, GORM, and Alembic under a unified interface.",
          "• 5-Module Health Doctor: Deep audit with [koko doctor](/docs/doctor) covering configuration drift, dependencies, Docker ports, environment variables, and DB connectivity with auto-fix.",
          "• Modular AI Skills Engine: Inject curated engineering rules and architecture directives (.agents/skills) directly into your workspace.",
          "• First-Class Testing Scaffolding: Native support for Vitest, Jest, Playwright, Cypress, and Pytest integrated across CLI flags and interactive TUI.",
          "• Global Persistent Settings: User preferences stored in ~/.koko/settings.json with smart resolution to ~/Desktop."
        ]
      },
      {
        "anchorId": "v21-comparison",
        "title": "Summary Comparison: v2.0 vs v2.1",
        "body": [
          "Key architectural and operational differences between platform releases:"
        ],
        "table": {
          "headers": [
            "Capability / Area",
            "Koko CLI v2.0",
            "Koko CLI v2.1"
          ],
          "rows": [
            [
              "AI Agent Integration",
              "Manual terminal instructions and flag guessing",
              "Native MCP Server (koko mcp) + Official Agent Plugin"
            ],
            [
              "Agent Protocol",
              "Standard shell execution (koko init)",
              "Typed JSON-RPC 2.0 Tools (mark3labs/mcp-go)"
            ],
            [
              "Database Workflow",
              "Independent manual commands per ORM",
              "Universal koko db wrapper (migrate, push, studio, seed)"
            ],
            [
              "Project Doctor",
              "Basic file and manifest diffing",
              "5-Module Deep Audit (Manifest, Deps, Docker, Env, DB) + --fix"
            ],
            [
              "Engineering Knowledge",
              "Static markdown documentation",
              "Modular AI Skills Engine (koko skills add)"
            ],
            [
              "Testing Setup",
              "Manual configuration after project creation",
              "First-class testing scaffolding (--testing vitest/playwright)"
            ],
            [
              "Default Target Path",
              "Current working directory (.)",
              "Smart resolution (~/.koko/settings.json → ~/Desktop)"
            ]
          ]
        }
      },
      {
        "anchorId": "v21-upgrade",
        "title": "Installation & Upgrade to v2.1",
        "body": [
          "Upgrade Koko CLI to version v2.1.0 via Go install or your package manager of choice:"
        ],
        "pre": "# Upgrade via Go install\ngo install github.com/BlasVernazza06/koko-cli/cmd/koko@v2.1.0\n\n# Verify installed version\nkoko --version\n# Output: koko version v2.1.0\n\n# Test Native MCP Server handshake\nkoko mcp"
      }
    ]
  },
  {
    "id": "tech-stack",
    "title": "Supported Tech Stack",
    "subtitle": "Explore all frameworks, runtimes, databases, and tooling officially supported by the Koko ecosystem.",
    "category": "Introduction",
    "content": [
      {
        "anchorId": "overview",
        "title": "Technology Ecosystem (v2.0.0)",
        "body": [
          "Koko CLI supports a diverse, modern catalog of client frameworks, backend runtimes, and database engines. You can also explore and combine these technologies in real-time with our [Stack Builder](/builder):"
        ]
      },
      {
        "anchorId": "frontend-layer",
        "title": "Frontend Frameworks",
        "body": [
          "• Next.js (App Router): High-performance full-stack React framework with React Server Components (RSC), Server Actions, and asset optimization.",
          "• React + Vite: Ultra-fast Single Page Application (SPA) powered by Vite with instant Hot Module Replacement (HMR).",
          "• Nuxt (Vue 3): Fullstack Vue framework with the Nitro engine and hybrid SSR/SSG rendering.",
          "• Svelte (Svelte 5): Modern, reactive, compiler-driven web applications with minimal footprint.",
          "• None: Headless configuration for standalone backend APIs and microservices."
        ]
      },
      {
        "anchorId": "backend-layer",
        "title": "Backend Runtimes & Frameworks",
        "body": [
          "• Node.js / Express: Classic REST API architecture with strict TypeScript, middleware support, and modular routing.",
          "• NestJS: Enterprise-grade modular framework featuring controllers, services, dependency injection, and decorators.",
          "• Hono: Ultrafast, lightweight web framework built for TypeScript and edge runtime execution.",
          "• Go / Chi Router: High-performance Go web server with strict typing, minimal latency, and zero memory bloat.",
          "• Python / FastAPI: Async Python API framework with Pydantic v2 data validation and automatic interactive OpenAPI/Swagger docs.",
          "• None: For client applications utilizing Next.js Server Actions or Backend as a Service (BaaS)."
        ]
      },
      {
        "anchorId": "database-layer",
        "title": "Databases & ORMs",
        "body": [
          "Koko cleanly separates database servers from Object-Relational Mappers for maximum flexibility:",
          "• PostgreSQL: Battle-tested relational database with first-class Drizzle ORM and Prisma support.",
          "• MongoDB: Document-based NoSQL database with elegant schema modeling via Mongoose or Prisma.",
          "• MySQL / MariaDB: Industry-standard SQL database engine.",
          "• SQLite: Embedded lightweight database, ideal for prototypes and zero-container local development.",
          "• GORM (Go): Feature-rich ORM for Go backends with automatic migrations and query builders.",
          "• SQLAlchemy / SQLModel (Python): The standard ORM ecosystem for Python with native async support."
        ]
      },
      {
        "anchorId": "package-managers",
        "title": "Package Managers & Addons",
        "body": [
          "• Package Managers: pnpm (recommended for monorepos and disk-efficient dependency deduplication), npm, bun, go_mod (Go), and pip/uv (Python).",
          "• Docker Compose: Local container orchestration for relational and document databases with persistent volumes.",
          "• GitHub Actions CI: Automated CI workflows for linting, typechecking, and testing."
        ]
      }
    ],
    "badge": "v2.1"
  },
  {
    "id": "tui-wizard",
    "title": "Interactive TUI Wizard",
    "subtitle": "Interactive step-by-step terminal wizard to configure and tailor your stack with live visual feedback.",
    "category": "CLI & Workflows",
    "content": [
      {
        "anchorId": "tui-experience",
        "title": "Console Experience with Bubble Tea",
        "body": [
          "Koko CLI leverages The Elm Architecture (TEA) in the terminal using Bubble Tea and Lipgloss styling.",
          "• Clean terminal rendering: no flickering or scattered stdout messages; the interface renders a solid, stateful dashboard.",
          "• Intuitive navigation: use arrow keys [↑/↓] or Vim bindings [k/j] to move the cursor, [Enter] to confirm, and [Esc] to navigate back."
        ]
      },
      {
        "anchorId": "modes-explained",
        "title": "Selection Modes: Quick Setup vs Manual",
        "body": [
          "Upon running `koko init`, the wizard prompts you with two distinct paths:"
        ],
        "nestedBlocks": [
          {
            "anchorId": "quick-flow",
            "title": "Path 1: Quick Setup",
            "body": [
              "1. Enter your project name (e.g. `my-saas`).",
              "2. Select \"Quick Setup\".",
              "3. Pick one of the official production recipes: ⚡ SaaS Starter, ☕ Java Spring Boot, 🏢 Enterprise NestJS, 💻 MERN Stack, 🚀 PERN Stack, 🐍 FastAPI + React, or 📱 Mobile Expo.",
              "4. Koko scaffolds files, initializes Git, and generates the manifest in less than a second."
            ]
          },
          {
            "anchorId": "manual-flow",
            "title": "Path 2: Manual Configuration",
            "body": [
              "1. Frontend Framework: Choose between Next.js, React + Vite, Nuxt, Svelte, or None.",
              "2. Backend Runtime: Choose between Express, FastAPI, Go Chi, NestJS, Hono, or None.",
              "3. Package Manager: Choose pnpm, npm, bun (or go_mod / pip for pure backends).",
              "4. Database: Choose PostgreSQL, MongoDB, MySQL, SQLite, or None.",
              "5. ORM / Query Builder: Options dynamically filtered according to DB and backend choices.",
              "6. Addons & Tooling: Docker Compose, GitHub Actions CI, or both.",
              "7. Git: Automatic Git repository initialization with tailored .gitignore."
            ]
          }
        ]
      },
      {
        "anchorId": "live-validation-tui",
        "title": "Dynamic Disabling with Descriptive Reasons",
        "body": [
          "The TUI evaluates cross-compatibility on every keystroke. If an option conflicts with previous choices, it is rendered in muted gray with an explicit explanation:",
          "• Example: Selecting `React + Vite` (SPA) and `None` for Backend automatically disables all Database options with: \"Incompatible: Client-side SPA (react) cannot connect directly to DBs without a backend\"."
        ]
      },
      {
        "anchorId": "runner-animation",
        "title": "Animated Runner Benchmarks",
        "body": [
          "During physical file generation, Koko displays an animated progress spinner reporting Virtual File System (VFS) creation, disk writes, Git setup, and `koko.config.json` generation with precise timing benchmarks in seconds."
        ]
      },
      {
        "anchorId": "keyboard-controls",
        "title": "Keyboard Shortcuts & Navigation Controls",
        "body": [
          "The terminal interface is engineered for high-speed keyboard operations with first-class Vim and standard navigation shortcuts:"
        ],
        "bullets": [
          "↑ / ↓ or k / j - Navigate up and down across the options menu.",
          "Enter - Confirm current selection and advance to next configuration step.",
          "Space - Toggle individual addon checkboxes in multi-select prompts.",
          "Esc - Go back to previous step without terminating execution.",
          "Ctrl + C - Safely cancel and terminate wizard execution."
        ]
      }
    ]
  },
  {
    "id": "database-cli",
    "title": "Database CLI (koko db)",
    "subtitle": "Automated database provisioning for PostgreSQL, MySQL, and MongoDB with ready-to-use Docker containers.",
    "category": "CLI & Workflows",
    "badge": "v2.1",
    "content": [
      {
        "anchorId": "db-overview",
        "title": "Universal ORM and Engine Abstraction",
        "callout": {
          "type": "tip",
          "title": "Zero Memory Friction",
          "text": "Never memorize distinct commands for drizzle-kit, prisma, sqlx, or alembic again. koko db inspects koko.config.json and executes the correct underlying command automatically."
        },
        "body": [
          "The `koko db` command acts as an intelligent abstraction layer over schema migrations, prototyping pushes, and database introspection.",
          "• Multi-ORM Support: Compatible out-of-the-box with Drizzle ORM, Prisma, SQLx (Go/Rust), GORM, Alembic (FastAPI), and Django ORM.",
          "• Automatic Detection: Reads the active workspace architecture and runs the corresponding binary or script in the right package."
        ]
      },
      {
        "anchorId": "db-commands",
        "title": "Available Subcommands",
        "body": [
          "Standardized command surface for all common database operations:"
        ],
        "table": {
          "headers": [
            "Command",
            "Action & Purpose",
            "Underlying Equivalent"
          ],
          "rows": [
            [
              "koko db migrate",
              "Applies pending schema migrations to the target database.",
              "drizzle-kit migrate | prisma migrate deploy | alembic upgrade head"
            ],
            [
              "koko db push",
              "Directly synchronizes schema definitions during rapid prototyping.",
              "drizzle-kit push | prisma db push"
            ],
            [
              "koko db generate",
              "Generates typed clients, query builders, and migration artifacts.",
              "drizzle-kit generate | prisma generate"
            ],
            [
              "koko db studio",
              "Launches a browser GUI to visually inspect and edit records.",
              "drizzle-kit studio | npx prisma studio"
            ],
            [
              "koko db seed",
              "Executes predefined database seeding scripts.",
              "pnpm seed | tsx prisma/seed.ts | python seed.py"
            ]
          ]
        }
      },
      {
        "anchorId": "db-examples",
        "title": "Terminal Examples",
        "body": [
          "Run schema updates and database browsers directly without leaving your flow:"
        ],
        "pre": "# Push updated schema definitions directly to local PostgreSQL\nkoko db push\n\n# Launch visual database browser in default web browser\nkoko db studio"
      }
    ]
  },
  {
    "id": "cli-commands",
    "title": "Commands & Flags",
    "subtitle": "Comprehensive reference of all commands, subcommands, arguments, and flags available in Koko.",
    "category": "CLI & Workflows",
    "content": [
      {
        "anchorId": "command-init",
        "title": "The koko init Command",
        "body": [
          "The primary command to scaffold a new workspace on your local machine:",
          "Syntax: `koko init [project-name] [flags]`"
        ],
        "pre": "koko init my-project"
      },
      {
        "anchorId": "flags-reference",
        "title": "Complete Flags Reference",
        "body": [
          "All supported flags for automating project generation without interactive prompts:"
        ],
        "bullets": [
          "-d, --default - Instantly bootstraps using the default recipe (SaaS Starter with Next.js + Drizzle + Better-Auth).",
          "-r, --recipie <name> - Chooses a production blueprint recipe: saas, pern, mern, fastapi_react, enterprise_nestjs, java_spring, mobile_expo.",
          "-f, --frontend <framework> - Frontend framework: nextjs, react, nuxt, svelte, astro, native, none.",
          "-b, --backend <runtime> - Backend runtime: express, hono, fastapi, go_chi, spring_boot, nestjs, self, none.",
          "--api <layer> - Typed API layer: trpc, orpc, none.",
          "-p, --package-manager <pm> - Package manager: pnpm, npm, bun, go_mod, pip, uv, mvn, gradle.",
          "--database <engine> - Database server: postgres, mongodb, mysql, sqlite, none.",
          "--orm <tool> - ORM or query tool: drizzle, prisma, mongoose, sqlalchemy, gorm, jpa, none.",
          "--auth <provider> - Authentication provider: better-auth, clerk, next-auth, none.",
          "--addons <tools> - Comma-separated addons: shadcn, lucide, svgl, motion, stripe, polar, resend, brevo, zod, docker, github_actions.",
          "--git <yes|no> - Initialize local Git repository (default: no in headless CLI mode)."
        ]
      },
      {
        "anchorId": "scripting-examples",
        "title": "CI/CD & Scripting Examples",
        "body": [
          "Integrate Koko CLI into bash scripts, Makefiles, or CI/CD pipelines for automated scaffolding:"
        ],
        "nestedBlocks": [
          {
            "anchorId": "ex-mern",
            "title": "Scaffold Complete MERN Stack",
            "body": [
              "Scaffold a monorepo with React SPA, Express TS API, MongoDB, and Docker Compose:"
            ],
            "pre": "koko init app-mern -r mern"
          },
          {
            "anchorId": "ex-fastapi-react",
            "title": "Scaffold FastAPI + React Vite",
            "body": [
              "Scaffold React client and Python FastAPI backend with async support:"
            ],
            "pre": "koko init app-python -r fastapi_react"
          },
          {
            "anchorId": "ex-go-api",
            "title": "Scaffold Pure Go Chi REST API",
            "body": [
              "Scaffold a modular Go backend with PostgreSQL and GORM:"
            ],
            "pre": "koko init api-go -f none -b go_chi --database postgres --orm gorm -p go_mod"
          }
        ]
      },
      {
        "anchorId": "command-add",
        "title": "Dynamic Addon Injection (koko add)",
        "body": [
          "The `koko add <addon>` subcommand allows you to inject payment, authentication, email, or UI services into an existing Koko workspace weeks or months after creation, without manual wiring.",
          "• Context & Idempotency Check: Koko inspects the local `koko.config.json` manifest. If the service is already configured, it alerts you gracefully without duplicating code.",
          "• Official Dependencies Catalog: Queries Koko Master Catalog and installs exact versions in the appropriate workspace (`apps/web`, `apps/api`, or root).",
          "• Safe Environment Injection (.env): Safely appends required secret and publishable keys to `.env` and `.env.example` without overwriting existing variables."
        ],
        "bullets": [
          "stripe - Global payment processing with Stripe (injects STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY).",
          "polar - Developer-first payment integration with Polar.sh.",
          "resend - Transactional email delivery powered by Resend SDK.",
          "brevo - Marketing and transactional email engine with Brevo.",
          "shadcn - Base UI component primitives and Tailwind CSS utilities.",
          "lucide - Official Lucide Icons icon pack.",
          "zod - Strict runtime validation and type-safety with Zod.",
          "docker - Containerized developer infrastructure via docker-compose.yml.",
          "github_actions - CI/CD pipeline workflows for linting, testing, and integrity checks."
        ],
        "pre": "# Example: Inject Stripe payments into an existing project\nkoko add stripe\n\n# Example: Add transactional email service with Resend\nkoko add resend\n\n# Example: Incorporate shadcn/ui components\nkoko add shadcn"
      },
      {
        "anchorId": "command-doctor",
        "title": "The koko doctor Command",
        "body": [
          "Diagnoses project architecture, detects discrepancies and drift against koko.config.json, and synchronizes manifest automatically. For an extensive deep-dive with CI/CD recipes, explore our dedicated Diagnostics guide.",
          "• 1-Click Manifest Healing: Run --fix to update configuration and align dependency versions.",
          "• Early Conflict Detection: Identifies Docker database port clashes and outdated packages before compilation."
        ],
        "bullets": [
          "-f, --fix - Automatically apply detected fixes and update koko.config.json.",
          "-d, --dir <path> - Target project directory to analyze (default: .).",
          "-v, --verbose - Output comprehensive diagnostic trace for each module.",
          "--json - Structured machine-readable output for automated CI/CD pipelines."
        ],
        "pre": "# Run project diagnostics\nkoko doctor\n\n# Diagnose and auto-repair koko.config.json\nkoko doctor --fix"
      },
      {
        "anchorId": "command-version",
        "title": "The koko version Command",
        "body": [
          "Prints detailed build information, semantic version, operating system, architecture, and Go runtime version:"
        ],
        "pre": "koko version"
      }
    ]
  },
  {
    "id": "doctor",
    "title": "Diagnostics & Auto-Fix (koko doctor)",
    "subtitle": "Diagnostic health checker for monorepos, drift detection, and automated port collision recovery.",
    "category": "CLI & Workflows",
    "content": [
      {
        "anchorId": "doctor-overview",
        "title": "System Diagnostics & Architecture Integrity",
        "callout": {
          "type": "new",
          "title": "5-Module Extended Diagnostic Engine",
          "text": "koko doctor evolves in v2.1 from a basic manifest check into an end-to-end telemetry system, environment validator, and cryptographic secret auto-generator with --fix."
        },
        "body": [
          "The `koko doctor` command is Koko CLI integrity watchdog. As projects evolve and teams add packages and environment variables, original architecture often suffers from silent configuration drift.",
          "• 5 Deep Modules: Audits Manifest, Dependencies, Docker Telemetry, Environment Parity, and Database Connectivity.",
          "• Drift Detection: Compares physical codebase state against the immutable `koko.config.json` manifest.",
          "• Safe Auto-Repair (--fix): Resolves discrepancies, generates secure random cryptographic secrets (crypto/rand), and syncs manifest atomically."
        ]
      },
      {
        "anchorId": "doctor-modules",
        "title": "The 5 Diagnostic Modules",
        "body": [
          "Granular inspections executed in milliseconds on every invocation:"
        ],
        "table": {
          "headers": [
            "Module",
            "Audit Scope",
            "Action with --fix"
          ],
          "rows": [
            [
              "1. Manifest Drift",
              "Compares disk code against koko.config.json to detect added or removed packages.",
              "Updates koko.config.json with active disk state."
            ],
            [
              "2. Dependencies Health",
              "Validates pnpm-workspace.yaml, lockfiles, and peer dependency alignments.",
              "Synchronizes versions against the Master Catalog."
            ],
            [
              "3. Docker & Telemetry",
              "Inspects docker-compose.yml services and checks port availability (5432, 6379).",
              "Warns about port collisions before launching containers."
            ],
            [
              "4. Environment Parity",
              "Compares .env against .env.example and detects missing required variables.",
              "Auto-generates missing secrets with cryptographically secure random values."
            ],
            [
              "5. Database Connectivity",
              "Performs live connection handshakes with configured databases.",
              "Verifies connectivity and latency metrics."
            ]
          ]
        }
      },
      {
        "anchorId": "doctor-flags",
        "title": "Command Syntax and Flags",
        "body": [
          "Syntax: `koko doctor [flags]`",
          "Available flags for local troubleshooting and automated CI/CD pipelines:"
        ],
        "bullets": [
          "-f, --fix - Automatically applies recommended repairs, generates secrets, and updates koko.config.json.",
          "-d, --dir <path> - Specifies target project root directory (defaults to current directory .).",
          "-v, --verbose - Prints detailed debugging information for each audit step.",
          "--json - Emits machine-readable JSON output for automated CI/CD runners."
        ]
      },
      {
        "anchorId": "doctor-output",
        "title": "Terminal Output Example",
        "body": [
          "Visual console output demonstrating all 5 diagnostic modules:"
        ],
        "pre": "┌  Koko Doctor · Comprehensive System Diagnostics\n│\n│  ◆  Configuration     ·  koko.config.json synchronized\n│  ◆  Package Manager   ·  pnpm workspace valid\n│  ◆  Services Telemetry·  Docker Compose healthy (Port 5432 accessible)\n│  ◆  Environment       ·  2 missing keys in .env\n│     ! [MISSING]  BETTER_AUTH_SECRET\n│     ! [MISSING]  STRIPE_SECRET_KEY\n│  ◆  Database Ping     ·  PostgreSQL handshake successful (3ms)\n│\n└  Run \"koko doctor --fix\" to auto-generate missing secrets and update manifest."
      }
    ],
    "badge": "v2.1"
  },
  {
    "id": "testing",
    "title": "Testing Frameworks",
    "subtitle": "Out-of-the-box test runner integration featuring Vitest, Jest, Playwright, Cypress, and Pytest.",
    "category": "CLI & Workflows",
    "badge": "v2.1",
    "content": [
      {
        "anchorId": "testing-overview",
        "title": "First-Class Testing Scaffolding",
        "callout": {
          "type": "tip",
          "title": "Ready-to-Run Test Suites",
          "text": "Projects generated with Koko no longer require post-scaffolding test setup. Koko injects scripts into package.json, configuration files (vitest.config.ts, playwright.config.ts), and functional sample tests from day one."
        },
        "body": [
          "Software quality is a first-class citizen in Koko v2.1. The `koko init` command includes the `--testing` flag and an interactive TUI step to configure unit, integration, and End-to-End (E2E) suites. You can also configure your testing framework visually using our [Stack Builder](/builder)."
        ]
      },
      {
        "anchorId": "testing-matrix",
        "title": "Supported Frameworks and Targets",
        "body": [
          "Framework compatibility and destination directories in the monorepo:"
        ],
        "table": {
          "headers": [
            "Framework",
            "Test Type",
            "Primary Ecosystem",
            "Destination Path",
            "CLI Flag"
          ],
          "rows": [
            [
              "Vitest",
              "Unit / Integration",
              "Node.js / TypeScript",
              "apps/web/ and apps/api/",
              "--testing vitest"
            ],
            [
              "Jest",
              "Unit / Integration",
              "Node.js / TypeScript",
              "apps/web/ and apps/api/",
              "--testing jest"
            ],
            [
              "Playwright",
              "End-to-End (E2E)",
              "Browser Automation",
              "apps/web/",
              "--testing playwright"
            ],
            [
              "Cypress",
              "End-to-End (E2E)",
              "Browser Automation",
              "apps/web/",
              "--testing cypress"
            ],
            [
              "Pytest",
              "Unit / Integration / API",
              "Python 3.11+ (FastAPI)",
              "apps/api/tests/test_main.py",
              "--testing pytest"
            ],
            [
              "Go Test",
              "Unit / Native Testing",
              "Go 1.21+ (Go Chi)",
              "apps/api/internal/..._test.go",
              "--testing go_test"
            ]
          ]
        }
      },
      {
        "anchorId": "testing-usage",
        "title": "Testing Initialization Example",
        "body": [
          "Scaffold a SaaS monorepo with Vitest and Playwright ready to run with `pnpm test`:"
        ],
        "pre": "# Initialize a SaaS monorepo with Vitest and Playwright\nkoko init enterprise-app -r saas-next --testing vitest,playwright --yes\n\n# Run tests inside apps/web\ncd enterprise-app\npnpm test"
      }
    ]
  },
  {
    "id": "mcp-server",
    "title": "Native MCP Server (koko mcp)",
    "subtitle": "Native Model Context Protocol integration to empower AI agent workflows directly inside your development loop.",
    "category": "AI & Agent Ecosystem",
    "badge": "v2.1",
    "content": [
      {
        "anchorId": "mcp-overview",
        "title": "Model Context Protocol over stdio in Pure Go",
        "callout": {
          "type": "tip",
          "title": "100% Self-Contained Binary",
          "text": "The MCP server is embedded inside Koko Go binary via mark3labs/mcp-go. Zero Node.js or Python runtime dependencies required to connect with Claude Desktop, Antigravity, Cursor, or Zed."
        },
        "body": [
          "Koko CLI v2.1 includes an embedded, high-performance **Model Context Protocol (MCP)** server over `stdio`. AI coding assistants can programmatically interact with Koko via typed JSON-RPC 2.0 rather than parsing unstructured terminal output.",
          "• Virtual File System (VFS) in RAM: Generates complete projects and monorepos in memory before committing atomically to disk.",
          "• Pre-Execution Compatibility Validation: Validates stack matrices before writing any files, guaranteeing zero broken setups."
        ]
      },
      {
        "anchorId": "mcp-config",
        "title": "AI Client Configuration",
        "body": [
          "Add Koko to your client configuration file (`claude_desktop_config.json`, `~/.gemini/config/mcp_config.json`, or `.cursor/mcp.json`):"
        ],
        "pre": "{\n  \"mcpServers\": {\n    \"koko\": {\n      \"command\": \"koko\",\n      \"args\": [\"mcp\"]\n    }\n  }\n}"
      },
      {
        "anchorId": "mcp-tools",
        "title": "Exposed MCP Tools Catalog",
        "body": [
          "The server exposes 7 strongly typed tools ready for any LLM agent:"
        ],
        "table": {
          "headers": [
            "MCP Tool",
            "Functional Description",
            "Primary Parameters"
          ],
          "rows": [
            [
              "koko_init_project",
              "Scaffolds full monorepos in memory and writes atomically to disk.",
              "projectName, recipe, frontend, backend, database, orm, auth, testing, targetDirectory"
            ],
            [
              "koko_get_options",
              "Discovers all supported recipes, framework options, databases, and addons.",
              "None"
            ],
            [
              "koko_validate_stack",
              "Validates stack compatibility matrices in memory before generation.",
              "frontend, backend, database, orm, testing"
            ],
            [
              "koko_add_service",
              "Injects services (stripe, resend, polar, brevo, docker, shadcn) into existing monorepos.",
              "serviceName, targetPath"
            ],
            [
              "koko_doctor",
              "Runs 5-module health diagnostic and applies automated repairs.",
              "autoFix (boolean), projectPath"
            ],
            [
              "koko_set_default_directory",
              "Persists user preferred project root directory in ~/.koko/settings.json.",
              "targetDirectory (string)"
            ],
            [
              "koko_get_default_directory",
              "Returns the active resolved target directory for project scaffolding.",
              "None"
            ]
          ]
        }
      },
      {
        "anchorId": "mcp-resources",
        "title": "Available MCP Resources",
        "body": [
          "Models can read immutable ecosystem registries without running shell commands:",
          "• `koko://catalog/versions`: Returns the centralized dependency version catalog in strict JSON format."
        ]
      }
    ]
  },
  {
    "id": "agent-plugins",
    "title": "Official Agent Plugin",
    "subtitle": "Extend Koko with official ecosystem plugins, provider connections, and developer automations.",
    "category": "AI & Agent Ecosystem",
    "badge": "v2.1",
    "content": [
      {
        "anchorId": "plugin-ecosystem",
        "title": "Native Claude Code, Cursor & Antigravity Support",
        "callout": {
          "type": "info",
          "title": "Open Agent Architecture",
          "text": "Koko plugin bundle adheres to industry agent standards (.claude-plugin/ and .agents/), empowering AI agents to operate as specialized Stack Architects."
        },
        "body": [
          "Koko CLI packages a full plugin bundle with official manifest (`.claude-plugin/marketplace.json` and `plugin.json`), slash commands, and specialized agent personas.",
          "• Atomic Zero-Staging Scaffolding: Projects are written directly to target destination without temporary folders or manual moves."
        ]
      },
      {
        "anchorId": "slash-commands",
        "title": "High-Speed Slash Commands",
        "body": [
          "Fast shortcuts integrated into AI chat interfaces:"
        ],
        "bullets": [
          "- /koko:new - Interactive or direct stack planning and project scaffolding.",
          "- /koko:add - Service, ORM, and auth injection post-scaffolding.",
          "- /koko:doctor - Comprehensive diagnostic audit and automated repair."
        ]
      },
      {
        "anchorId": "stack-architect",
        "title": "Specialized Persona: Stack Architect",
        "body": [
          "The bundle includes the `Stack Architect` persona (`plugin/agents/stack-architect.md`), trained to translate business requirements into optimal architecture flags.",
          "• Smart Recipe Deduplication: When selecting `saas-next` (which bundles Stripe, Better-Auth, and Drizzle), the agent never triggers redundant `koko add` calls.",
          "• Direct Desktop Resolution: Defaults to `~/Desktop` to keep agent workspaces and working directories clean."
        ]
      }
    ]
  },
  {
    "id": "ai-skills",
    "title": "Modular AI Skills Engine (koko skills)",
    "subtitle": "Modular AI capabilities designed to audit code, refactor architectures, and elevate team efficiency.",
    "category": "AI & Agent Ecosystem",
    "badge": "v2.1",
    "content": [
      {
        "anchorId": "skills-overview",
        "title": "Injecting Production Engineering Rules into Workspaces",
        "callout": {
          "type": "tip",
          "title": "Packaged Engineering Expertise",
          "text": "AI Skills are curated directive folders (SKILL.md, rules, validation scripts) that guide any AI assistant to write clean, secure, and production-tested code."
        },
        "body": [
          "Koko CLI v2.1 introduces `koko skills`, enabling engineers and AI assistants to install specialized engineering rules directly into `.agents/skills/`.",
          "• Code Governance: Prevents AI coding hallucinations, antipatterns, and security oversights.",
          "• Modular and Self-Contained: Each skill includes strict instructions, real-world examples, and domain guardrails."
        ]
      },
      {
        "anchorId": "skills-commands",
        "title": "CLI Skill Commands",
        "body": [
          "Manage skills directly from your terminal:"
        ],
        "bullets": [
          "- koko skills list - Displays available engineering skills and their descriptions.",
          "- koko skills add <skill-name> - Downloads and installs the chosen skill into .agents/skills/."
        ]
      },
      {
        "anchorId": "skills-catalog",
        "title": "Curated Built-in Skills Catalog",
        "body": [
          "Official engineering skills available for instant installation:"
        ],
        "table": {
          "headers": [
            "Skill",
            "Engineering Specialty",
            "Core Directives and Rules"
          ],
          "rows": [
            [
              "clean-architecture",
              "Software Architecture",
              "Domain-Driven Design (DDD), hexagonal boundaries, and isolated layers."
            ],
            [
              "tailwind-design-system",
              "Frontend & UI Crafting",
              "Semantic design tokens, APCA contrast, @theme directives, and zero text blur."
            ],
            [
              "database-indexing-optimization",
              "Databases & SQL",
              "Compound indexing strategy, EXPLAIN plan analysis, and N+1 query prevention."
            ],
            [
              "security-hardening",
              "Cybersecurity & OWASP",
              "OWASP Top 10 defenses, strict CSP headers, HttpOnly cookies, and rate limiting."
            ],
            [
              "api-error-handling",
              "APIs & Microservices",
              "RFC 7807 Problem Details, typed HTTP statuses, and structured error responses."
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "validation-rules",
    "title": "Cross-Validation Safety Rules",
    "subtitle": "Cross-stack compatibility rules preventing broken combinations before generating a single line of code.",
    "category": "Architecture & Config",
    "content": [
      {
        "anchorId": "rules-overview",
        "title": "Real-Time Compatibility Engine",
        "body": [
          "Unlike traditional scaffolding generators that generate broken templates when conflicting options are selected, Koko enforces strict validation rules via `internal/compatibility`. If invalid flags are passed via terminal or selected in the TUI, the CLI exits immediately with clear error diagnostics and recommended solutions."
        ]
      },
      {
        "anchorId": "the-7-rules",
        "title": "The 7 Safety Rules",
        "body": [
          "• Rule 1: Both Frontend and Backend set to None: A project cannot have both sides empty; at least one Frontend or Backend must be selected.",
          "• Rule 2: Client SPAs connecting to DBs without a Backend: Pure client-side SPAs (React + Vite or Svelte) cannot embed direct database drivers or ORMs without a server API.",
          "• Rule 3: Database vs ORM consistency: You cannot select an ORM if the database is set to \"none\".",
          "• Rule 4: Relational SQL vs NoSQL Document ORMs: Drizzle, SQLAlchemy, and GORM cannot be used with MongoDB. Mongoose cannot be used with SQL databases (PostgreSQL, MySQL, SQLite).",
          "• Rule 5: Language Runtime vs ORM Matrix: SQLAlchemy is exclusive to Python. GORM is exclusive to Go. Drizzle, Prisma, and Mongoose are exclusive to Node.js / TypeScript.",
          "• Rule 6: Package Manager Compatibility: Standalone Go backends require `go_mod`. Standalone Python backends require `pip` or `uv`.",
          "• Rule 7: Auth Provider Compatibility: Better-Auth requires a Node.js/TypeScript runtime. NextAuth.js requires Next.js as the frontend."
        ]
      },
      {
        "anchorId": "error-example",
        "title": "Example Error Output",
        "body": [
          "Running a conflicting command triggers informative diagnostic feedback:"
        ],
        "pre": "koko init my-app -f react -b none --database postgres --orm drizzle\n\n# CLI Output:\n# ✗ Incompatible stack error:\n#   Una aplicación SPA cliente (react) sin backend no puede conectarse directamente a la base de datos 'postgres'\n#   Suggestion: Agrega un backend (como Express, Hono, FastAPI o Go Chi) o usa un framework fullstack (como Next.js o Nuxt)"
      }
    ]
  },
  {
    "id": "project-structure",
    "title": "Project Structure",
    "subtitle": "Directory conventions, monorepo workspace configurations, and clean architecture separation.",
    "category": "Architecture & Config",
    "content": [
      {
        "anchorId": "monorepo-layout",
        "title": "Monorepo Architecture (Workspaces + Turborepo)",
        "body": [
          "When configuring decoupled frontend and backend services, Koko structures a clean monorepo powered by pnpm workspaces and Turborepo for high-speed parallel builds:"
        ],
        "tree": [
          {
            "name": "my-project/",
            "type": "folder",
            "depth": 0,
            "description": "Root monorepo workspace directory"
          },
          {
            "name": "apps/",
            "type": "folder",
            "depth": 1,
            "description": "Executable applications and services"
          },
          {
            "name": "web/",
            "type": "folder",
            "depth": 2,
            "description": "Frontend application (Next.js, React, etc.)"
          },
          {
            "name": "api/",
            "type": "folder",
            "depth": 2,
            "description": "Backend API server (Express, Go Chi, FastAPI, etc.)"
          },
          {
            "name": "packages/",
            "type": "folder",
            "depth": 1,
            "description": "Shared packages and configurations"
          },
          {
            "name": "db/",
            "type": "folder",
            "depth": 2,
            "description": "Shared database client and ORM schemas"
          },
          {
            "name": "tsconfig/",
            "type": "folder",
            "depth": 2,
            "description": "Shared base TypeScript configurations"
          },
          {
            "name": "docker-compose.yml",
            "type": "file",
            "depth": 1,
            "description": "Local database and container services setup"
          },
          {
            "name": "koko.config.json",
            "type": "file",
            "depth": 1,
            "description": "Koko workspace configuration manifest"
          },
          {
            "name": "package.json",
            "type": "file",
            "depth": 1,
            "description": "Root configuration defining workspace packages"
          },
          {
            "name": "pnpm-workspace.yaml",
            "type": "file",
            "depth": 1,
            "description": "pnpm package definitions"
          },
          {
            "name": "turbo.json",
            "type": "file",
            "depth": 1,
            "description": "Turborepo build pipeline and cache rules"
          },
          {
            "name": "README.md",
            "type": "file",
            "depth": 1,
            "description": "Project documentation and quickstart commands"
          }
        ]
      },
      {
        "anchorId": "saas-starter-layout",
        "title": "Standalone Layout: SaaS Starter (Next.js)",
        "body": [
          "For the SaaS Starter recipe (Next.js App Router + Drizzle + Better-Auth), Koko structures a scalable fullstack architecture:"
        ],
        "tree": [
          {
            "name": "my-saas/",
            "type": "folder",
            "depth": 0,
            "description": "SaaS project root directory"
          },
          {
            "name": "src/",
            "type": "folder",
            "depth": 1,
            "description": "Application source code"
          },
          {
            "name": "app/",
            "type": "folder",
            "depth": 2,
            "description": "Next.js App Router pages and Server Actions"
          },
          {
            "name": "api/",
            "type": "folder",
            "depth": 3,
            "description": "Auth endpoints and payment webhooks"
          },
          {
            "name": "page.tsx",
            "type": "file",
            "depth": 3,
            "description": "Main landing page"
          },
          {
            "name": "layout.tsx",
            "type": "file",
            "depth": 3,
            "description": "Root layout with theme and auth providers"
          },
          {
            "name": "components/",
            "type": "folder",
            "depth": 2,
            "description": "UI component library (shadcn UI / Tailwind)"
          },
          {
            "name": "lib/",
            "type": "folder",
            "depth": 2,
            "description": "Utilities, auth client, and database connection"
          },
          {
            "name": "db/",
            "type": "folder",
            "depth": 3,
            "description": "Drizzle schema definitions and SQL migrations"
          },
          {
            "name": "docker-compose.yml",
            "type": "file",
            "depth": 1,
            "description": "Local PostgreSQL container"
          },
          {
            "name": "koko.config.json",
            "type": "file",
            "depth": 1,
            "description": "Koko configuration manifest"
          },
          {
            "name": "next.config.mjs",
            "type": "file",
            "depth": 1,
            "description": "Next.js compiler configuration"
          }
        ]
      },
      {
        "anchorId": "go-backend-layout",
        "title": "Backend Layout: Go Chi Router",
        "body": [
          "For Go-powered backends, Koko enforces standard Golang project layout conventions:"
        ],
        "tree": [
          {
            "name": "api-go/",
            "type": "folder",
            "depth": 0,
            "description": "Go server root folder"
          },
          {
            "name": "cmd/",
            "type": "folder",
            "depth": 1,
            "description": "Executable build entrypoints"
          },
          {
            "name": "api/",
            "type": "folder",
            "depth": 2
          },
          {
            "name": "main.go",
            "type": "file",
            "depth": 3,
            "description": "Chi router bootstrap and server startup"
          },
          {
            "name": "pkg/",
            "type": "folder",
            "depth": 1,
            "description": "Application modules and business logic"
          },
          {
            "name": "handlers/",
            "type": "folder",
            "depth": 2,
            "description": "HTTP route handlers"
          },
          {
            "name": "db/",
            "type": "folder",
            "depth": 2,
            "description": "Database client connection and GORM models"
          },
          {
            "name": "go.mod",
            "type": "file",
            "depth": 1,
            "description": "Go module dependencies manifest"
          },
          {
            "name": "go.sum",
            "type": "file",
            "depth": 1,
            "description": "Go module checksums file"
          }
        ]
      }
    ]
  },
  {
    "id": "koko-config",
    "title": "The koko.config.json Manifest",
    "subtitle": "Specification of the manifest file used to track dependencies, stack configurations, and prevent drift.",
    "category": "Architecture & Config",
    "content": [
      {
        "anchorId": "manifest-purpose",
        "title": "The koko.config.json Manifest",
        "body": [
          "On project initialization, Koko creates a `koko.config.json` manifest at the root. This file acts as the immutable single source of truth for your architecture, allowing developer tools and future commands to inspect your tech stack without parsing config files manually."
        ]
      },
      {
        "anchorId": "json-schema",
        "title": "JSON Schema Specification",
        "body": [
          "The standardized schema published at `https://koko-cli.dev/schema.json` contains four main sections: `project`, `architecture`, `stack`, and `features`:"
        ],
        "pre": "{\n  \"$schema\": \"https://koko-cli.dev/schema.json\",\n  \"project\": {\n    \"name\": \"my-super-app\",\n    \"cliVersion\": \"v2.0.0\",\n    \"createdAt\": \"2026-09-01T12:00:00Z\"\n  },\n  \"architecture\": {\n    \"layout\": \"monorepo\",\n    \"packageManager\": \"pnpm\"\n  },\n  \"stack\": {\n    \"frontend\": {\n      \"framework\": \"nextjs\",\n      \"language\": \"typescript\",\n      \"styling\": \"tailwindcss\"\n    },\n    \"backend\": {\n      \"framework\": \"express\",\n      \"language\": \"typescript\"\n    },\n    \"database\": {\n      \"provider\": \"postgres\",\n      \"orm\": \"drizzle\"\n    }\n  },\n  \"features\": {\n    \"auth\": {\n      \"provider\": \"better-auth\",\n      \"status\": \"installed\"\n    },\n    \"infrastructure\": {\n      \"dockerCompose\": true,\n      \"ciCd\": \"github_actions\"\n    }\n  }\n}"
      },
      {
        "anchorId": "global-settings",
        "title": "Global Persistent Settings (~/.koko/settings.json)",
        "callout": {
          "type": "tip",
          "title": "Remembered Workspace Preferences",
          "text": "Koko v2.1 remembers your workflow preferences across terminals and AI agent sessions. Set your preferred directory once and all future projects scaffold there automatically."
        },
        "body": [
          "In addition to local project manifests, Koko stores global user preferences in `~/.koko/settings.json`:",
          "• Persistent Default Directory: Configurable via CLI or MCP tools (`koko_set_default_directory`).",
          "• Smart Non-Polluting Resolution: Defaults cleanly to `~/Desktop` when no path is given, preventing accidental root clutter."
        ],
        "pre": "{\n  \"defaultDirectory\": \"C:\\\\Projects\\\\Apps\",\n  \"telemetry\": false,\n  \"theme\": \"dark\"\n}"
      }
    ],
    "badge": "v2.1"
  },
  {
    "id": "recipes-deep-dive",
    "title": "Production Recipes",
    "subtitle": "In-depth breakdown of production-ready blueprints: SaaS Starter, Go Fiber, NestJS Enterprise, and more.",
    "category": "Architecture & Config",
    "content": [
      {
        "anchorId": "recipes-overview",
        "title": "Official Blueprint Architecture",
        "body": [
          "Koko CLI recipes are production-ready templates with pinned dependencies from the Master Catalog, preconfigured linters, unit tests, and Docker container support."
        ]
      },
      {
        "anchorId": "recipe-saas",
        "title": "⚡ SaaS Starter (Fullstack Next.js)",
        "body": [
          "• Stack: Next.js (App Router, React 19) + PostgreSQL + Prisma ORM + Better-Auth + Stripe + Resend + Docker.",
          "• Features: Complete authentication flow with secure sessions, PostgreSQL relational schema with migrations, Stripe subscription payments, and accessible UI components with Tailwind CSS.",
          "• Quick command: `koko init my-saas -r saas-next`"
        ]
      },
      {
        "anchorId": "recipe-java-spring",
        "title": "☕ Enterprise Java Spring Boot (Spring Boot 3 + PostgreSQL)",
        "body": [
          "• Stack: React SPA (or Angular) + Java Spring Boot 3 (JDK 21) + PostgreSQL + Spring Security + Docker Compose.",
          "• Features: High-concurrency enterprise multi-tier architecture, JPA/Hibernate PostgreSQL connection, production Docker Compose configuration, and JUnit 5 testing suite.",
          "• Quick command: `koko init my-enterprise-app -r java-spring`"
        ]
      },
      {
        "anchorId": "recipe-enterprise-nestjs",
        "title": "🏢 Enterprise Full-Stack NestJS (NestJS + Next.js Monorepo)",
        "body": [
          "• Stack: Next.js + NestJS + PostgreSQL + Prisma ORM + Better-Auth + Docker Compose + Turborepo.",
          "• Features: Clean Architecture / DDD modular architecture, strict dependency injection, Zod schema validation, and unified Turborepo monorepo workspace.",
          "• Quick command: `koko init my-corp-app -r enterprise-nestjs`"
        ]
      },
      {
        "anchorId": "recipe-mern",
        "title": "💻 MERN Stack (MongoDB + Express + React + Node)",
        "body": [
          "• Stack: React (Vite, TS) + Node.js Express (TS) + MongoDB + Mongoose + Docker.",
          "• Architecture: Monorepo workspace with ready-to-run MongoDB Docker container, typed Mongoose models, and schema validation.",
          "• Quick command: `koko init my-mern -r mern`"
        ]
      },
      {
        "anchorId": "recipe-pern",
        "title": "🚀 PERN Stack (PostgreSQL + Express + React + Node)",
        "body": [
          "• Stack: React (Vite, TS) + Node.js Express (TS) + PostgreSQL + Prisma ORM + Docker.",
          "• Architecture: Decoupled Turborepo monorepo, shared `packages/db` package for the generated Prisma client, and unified development scripts.",
          "• Quick command: `koko init my-pern -r pern`"
        ]
      },
      {
        "anchorId": "recipe-fastapi",
        "title": "🐍 FastAPI + React (Python Async + Vite SPA)",
        "body": [
          "• Stack: Python FastAPI + React (Vite) SPA + PostgreSQL + Pydantic v2 + Uvicorn.",
          "• Features: Asynchronous Python backend with preconfigured CORS for Vite client, interactive Swagger API docs at `/docs`, and dependency management via `requirements.txt`.",
          "• Quick command: `koko init my-python -r python-fastapi`"
        ]
      },
      {
        "anchorId": "recipe-mobile-expo",
        "title": "📱 Mobile Cross-Platform Expo (Expo React Native + Express API)",
        "body": [
          "• Stack: Expo (React Native, TS) + Node Express API + PostgreSQL + Supabase Auth + Turborepo.",
          "• Features: Cross-platform mobile application for iOS and Android sharing schemas and validation types with a Node.js backend.",
          "• Quick command: `koko init my-mobile-app -r mobile-expo`"
        ]
      }
    ]
  },
  {
    "id": "troubleshooting",
    "title": "Troubleshooting",
    "subtitle": "Step-by-step solutions for common setup issues, package manager conflicts, and environment variables.",
    "category": "FAQ",
    "content": [
      {
        "anchorId": "docker-ports",
        "title": "Docker Port Allocation Conflicts",
        "body": [
          "If you encounter `port is already allocated` when running `docker compose up -d` (port 5432 or 27017):",
          "• Cause: You have a local PostgreSQL or MongoDB instance running outside Docker.",
          "• Solution: Stop the local system service or edit `docker-compose.yml` to map host ports to an alternative number (e.g. `\"5433:5432\"`)."
        ]
      },
      {
        "anchorId": "unix-permissions",
        "title": "Execution Permissions on macOS & Linux",
        "body": [
          "If you download native binaries directly from GitHub Releases and receive `permission denied` or Gatekeeper security prompts:",
          "• On Linux/macOS: Grant execution permissions using `chmod +x koko`.",
          "• On macOS (Gatekeeper): If the binary is quarantined, run `xattr -d com.apple.quarantine koko` or allow it via System Settings > Privacy & Security."
        ]
      },
      {
        "anchorId": "pnpm-workspace-issues",
        "title": "Monorepo Workspace Linking (pnpm)",
        "body": [
          "If local package symlinks in `packages/db` fail to resolve:",
          "• Make sure you have `pnpm` (v9 or newer) installed.",
          "• Run `pnpm install` from the project root so workspace symlinks are properly established."
        ]
      }
    ]
  },
  {
    "id": "contributing",
    "title": "Contributing Guide",
    "subtitle": "How to contribute to Koko, submit bug reports, propose blueprints, and create pull requests.",
    "category": "FAQ",
    "content": [
      {
        "anchorId": "open-source",
        "title": "Open Source Community",
        "body": [
          "Koko CLI is 100% open source under the MIT license. We actively welcome contributions including new templates, Go engine performance improvements, bug fixes, and documentation updates."
        ]
      },
      {
        "anchorId": "local-setup",
        "title": "Local Development Environment Setup",
        "body": [
          "Steps to clone, build, and test Koko CLI locally on your machine:"
        ],
        "nestedBlocks": [
          {
            "anchorId": "step-clone",
            "title": "1. Clone Repository",
            "body": [
              "Clone the official GitHub repository and navigate to the directory:"
            ],
            "pre": "git clone https://github.com/BlasVernazza06/koko-cli.git\ncd koko-cli"
          },
          {
            "anchorId": "step-run-go",
            "title": "2. Run and Build in Go",
            "body": [
              "Requires Go 1.21+. You can run the CLI directly from source or compile the binary:"
            ],
            "pre": "# Run directly from source\ngo run main.go init\n\n# Compile binary locally\ngo build -o koko main.go"
          },
          {
            "anchorId": "step-tests",
            "title": "3. Run Test Suite",
            "body": [
              "Execute the automated unit and compatibility test suite:"
            ],
            "pre": "go test ./... -v"
          }
        ]
      },
      {
        "anchorId": "project-architecture-code",
        "title": "Go Codebase Architecture",
        "body": [
          "• `cmd/`: Cobra CLI commands (`init.go`, `version.go`, `root.go`), Bubble Tea TUI state machine (`tui.go`), and Lipgloss views (`cmd/views/`).",
          "• `internal/compatibility/`: Real-time cross-validation engine and logical safety rules.",
          "• `internal/config/`: `koko.config.json` manifest builder and serializer.",
          "• `internal/scaffold/`: Scaffolding engine, template handlers, and Virtual File System (`vfs`).",
          "• `internal/catalog/`: Central master catalog for npm and external library package versions."
        ]
      }
    ]
  },
  {
    "id": "faq",
    "title": "Frequently Asked Questions",
    "subtitle": "Direct answers to the most common questions about licensing, performance, architecture, and deployment.",
    "category": "FAQ",
    "content": [
      {
        "anchorId": "why-go",
        "title": "Why is the Koko CLI written in Go?",
        "body": [
          "Go enables us to compile a single, dependency-free binary for the end-user. This guarantees instant execution (sub-millisecond cold start) and removes the need to configure global Node.js setups or manage npm version conflicts just to scaffold a project."
        ],
        "tags": [
          "go",
          "cli",
          "performance"
        ]
      },
      {
        "anchorId": "offline-mode",
        "title": "Can I run Koko offline without an internet connection?",
        "body": [
          "Absolutely! Once you have the Koko binary or package installed, the CLI generates all files, configurations, schemas, and scripts 100% locally on your machine without contacting external servers."
        ],
        "tags": [
          "offline",
          "general",
          "infrastructure"
        ]
      },
      {
        "anchorId": "monorepo-support",
        "title": "How does Koko handle Monorepo workspaces?",
        "body": [
          "When you choose separate frontend and backend frameworks (or select recipes like PERN or MERN), Koko automatically scaffolds a monorepo workspace powered by pnpm workspaces and Turborepo (`turbo.json`). This enables shared database schemas (`packages/db`) and TypeScript configs with zero code duplication."
        ],
        "tags": [
          "monorepo",
          "architecture",
          "turborepo"
        ]
      },
      {
        "anchorId": "koko-doctor-drift",
        "title": "How does \"koko doctor\" detect and repair architecture drift?",
        "body": [
          "koko doctor is Koko's introspection and diagnostic engine. In under 20ms, it analyzes your project tree, dependencies declared in package.json/go.mod/requirements.txt, and container configurations, comparing them against the koko.config.json manifest and the Master Catalog.",
          "If it detects outdated dependencies, Docker port collisions, or monorepo workspace inconsistencies, running `koko doctor --fix` automatically and safely reconciles the discrepancies."
        ],
        "tags": [
          "cli",
          "doctor",
          "architecture",
          "performance"
        ]
      },
      {
        "anchorId": "quick-vs-manual",
        "title": "What is the difference between Quick Setup (Recipes) and Manual Configuration?",
        "body": [
          "Quick Setup lets you initialize battle-tested, production-ready stacks in a single step (such as SaaS Starter with Next.js + Drizzle + Better-Auth + Stripe, Enterprise NestJS, Java Spring Boot, or FastAPI + React).",
          "Manual Configuration gives you granular control over every technological layer: choose your frontend, backend, package manager, database, ORM, auth provider, and DevOps tooling with real-time compatibility validation."
        ],
        "tags": [
          "templates",
          "customization",
          "cli",
          "general"
        ]
      },
      {
        "anchorId": "auth-providers",
        "title": "Which authentication providers does Koko support and how are they configured?",
        "body": [
          "Koko provides first-class support for Better-Auth, Clerk, and NextAuth (Auth.js). When selecting a provider, Koko generates the API routes (`/api/auth/[...all]`), database user/session schemas in your ORM, route protection middlewares, and client-side hooks out of the box.",
          "If your project does not require built-in authentication or relies on external BaaS solutions, you can select \"none\" in the wizard or pass the `--auth none` flag."
        ],
        "tags": [
          "modules",
          "security",
          "architecture"
        ]
      },
      {
        "anchorId": "database-migrations",
        "title": "How are database migrations handled with Drizzle or Prisma?",
        "body": [
          "In monorepo setups, database schemas live in the shared `packages/db` package. Koko includes preconfigured scripts to streamline the workflow:",
          "• Drizzle ORM: Run `pnpm --filter @repo/db db:generate` to generate SQL migration files from your TypeScript schemas, and `pnpm --filter @repo/db db:migrate` (or `db:push`) to apply them.",
          "• Prisma: Run `pnpm --filter @repo/db db:migrate` to run migrations, or `pnpm --filter @repo/db db:studio` to open Prisma's visual data browser."
        ],
        "tags": [
          "databases",
          "drizzle",
          "prisma",
          "architecture"
        ]
      },
      {
        "anchorId": "polyglot-support",
        "title": "How does TypeScript frontend integration work with Go or Python backends?",
        "body": [
          "Koko scaffolds a clean monorepo layout with `apps/web` (Next.js or React Vite) and `apps/api` (Go Chi or Python FastAPI).",
          "The backend includes preconfigured CORS settings targeting your frontend port, strict JSON serialization schemas (via Pydantic v2 in Python or typed structs in Go), and root orchestrator scripts to run both services concurrently."
        ],
        "tags": [
          "go",
          "python",
          "fastapi",
          "architecture"
        ]
      },
      {
        "anchorId": "package-managers",
        "title": "Why is pnpm recommended over npm or bun for monorepo architectures?",
        "body": [
          "pnpm uses a content-addressable store with hard links, saving gigabytes of disk space and preventing phantom dependencies across workspace packages.",
          "Nevertheless, Koko fully supports bun for lightning-fast package installations and standard npm for broad compatibility in enterprise environments."
        ],
        "tags": [
          "cli",
          "performance",
          "packages"
        ]
      },
      {
        "anchorId": "docker-compose-default",
        "title": "Is Docker required to use Koko?",
        "body": [
          "No, Docker is completely optional. If you prefer cloud-hosted database providers (such as Supabase, Neon, or MongoDB Atlas), you can set `--docker=false` or deselect Docker Compose during manual configuration."
        ],
        "tags": [
          "docker",
          "databases",
          "infrastructure"
        ]
      },
      {
        "anchorId": "deployment-options",
        "title": "How do you deploy Koko-generated projects to production?",
        "body": [
          "Scaffolded projects strictly adhere to open web standards with zero vendor lock-in. Frontends can be deployed instantly to Vercel, Netlify, or Cloudflare Pages by connecting your Git repository.",
          "For backends and databases, Koko provides optimized multi-stage Dockerfiles ready for deployment on Railway, Fly.io, Render, AWS ECS, or any VPS via Docker Compose."
        ],
        "tags": [
          "infrastructure",
          "docker",
          "ci/cd"
        ]
      },
      {
        "anchorId": "ui-addons",
        "title": "How are UI libraries like shadcn/ui, Lucide, and Motion integrated?",
        "body": [
          "When choosing UI addons via the CLI or Stack Builder, Koko preconfigures Tailwind CSS v4, optimized fonts, class utilities (clsx, tailwind-merge), and accessible shadcn/ui base components in `components/ui`.",
          "It also includes Lucide icons (@lucide/svelte or lucide-react) and fluid animations with Motion, fully typed and ready to use."
        ],
        "tags": [
          "templates",
          "customization",
          "frontend"
        ]
      },
      {
        "anchorId": "api-layers",
        "title": "What are the benefits of using tRPC or oRPC over traditional REST APIs?",
        "body": [
          "tRPC and oRPC deliver end-to-end type safety between your frontend and backend without requiring manual code generation or intermediate OpenAPI compilation.",
          "If you change a server procedure or data model, TypeScript immediately flags compilation errors across your frontend client before hitting production, preventing contract mismatches."
        ],
        "tags": [
          "architecture",
          "modules",
          "api"
        ]
      },
      {
        "anchorId": "extend-after-creation",
        "title": "Can I add new modules or change databases after initial project creation?",
        "body": [
          "Yes! Koko generates completely modular and decoupled architectures. You can add new applications under `apps/`, new shared libraries in `packages/`, or swap databases by updating `packages/db`.",
          "After making changes, run `koko doctor --fix` so Koko automatically updates `koko.config.json` and verifies dependency integrity."
        ],
        "tags": [
          "customization",
          "configuration",
          "general"
        ]
      },
      {
        "anchorId": "compatibility-safeguards",
        "title": "Why does the CLI prevent certain tech combinations (e.g., React SPA + direct ORM)?",
        "body": [
          "To safeguard your application's security and architectural integrity. A client-side Single Page Application (SPA) running in user browsers cannot safely hold secret database credentials or connect directly to PostgreSQL or MongoDB.",
          "Koko's internal/compatibility engine intercepts these architectural pitfalls during configuration and suggests appropriate solutions like adding a backend API (Express, Hono, FastAPI, Go) or choosing a fullstack framework (Next.js, Nuxt)."
        ],
        "tags": [
          "architecture",
          "security",
          "cli"
        ]
      },
      {
        "anchorId": "ci-cd-workflows",
        "title": "What automated checks does the generated GitHub Actions workflow perform?",
        "body": [
          "The `.github/workflows/ci.yml` workflow generated by Koko runs three critical validation phases on every Pull Request and push to main:",
          "• 1. Strict type-checking with `tsc --noEmit` across all workspace packages.",
          "• 2. Linting and formatting checks with Biome or ESLint + Prettier to maintain code quality.",
          "• 3. Production build verification (`turbo build` or `npm run build`) and automated unit test execution."
        ],
        "tags": [
          "ci/cd",
          "infrastructure",
          "performance"
        ]
      },
      {
        "anchorId": "is-free",
        "title": "Is Koko open source and free for commercial use?",
        "body": [
          "Yes, Koko is 100% open source under the MIT license. You can use it completely free of charge for personal projects, open-source work, and commercial production products."
        ],
        "tags": [
          "general",
          "license",
          "commercial"
        ]
      },
      {
        "anchorId": "supported-os",
        "title": "What operating systems are supported?",
        "body": [
          "Koko is completely cross-platform and thoroughly tested on Windows (PowerShell, CMD, WSL2), macOS (Apple Silicon M1/M2/M3 and Intel x86_64), and all major Linux distributions."
        ],
        "tags": [
          "general",
          "os",
          "compatibility"
        ]
      },
      {
        "anchorId": "koko-add-workflow",
        "title": "How does \"koko add\" inject services into existing projects?",
        "body": [
          "Starting in v2.0, Koko includes the `koko add <service|addon>` subcommand. If you started a project without payments or email and later need Stripe, Resend, or shadcn/ui components, you don't have to configure packages or variables manually.",
          "When executing `koko add stripe`, Koko atomically updates the `koko.config.json` manifest, injects npm packages into the relevant workspace, appends environment variables to `.env`, and copies required template files."
        ],
        "tags": [
          "cli",
          "modules",
          "customization",
          "configuration"
        ]
      },
      {
        "anchorId": "universal-auto-wiring",
        "title": "What is Universal Go Template Auto-Wiring?",
        "body": [
          "Koko v2.0 introduces conditional semantic helpers in its Go `text/template` engine using `[[` and `]]` delimiters (`hasAuth`, `hasPayment`, `hasEmail`, `isAPI`, `isORM`).",
          "This guarantees that generated source files only import and wire up providers (e.g., TRPCReactProvider, Stripe, AuthClient) for services you actually selected, eliminating orphan code and broken imports."
        ],
        "tags": [
          "go",
          "templates",
          "architecture"
        ]
      },
      {
        "anchorId": "decoupled-saas-services",
        "title": "Why are SaaS Payments (Stripe/Polar) and Email (Resend/Brevo) decoupled?",
        "body": [
          "Unlike UI addons such as lucide or motion which are multi-selectable, SaaS infrastructure services like payments and transactional email require dedicated SDK initializations and webhook endpoints with single-select architecture.",
          "In Koko v2.0 they have dedicated steps in the interactive wizard and direct CLI flags (`--payments stripe` and `--email resend`)."
        ],
        "tags": [
          "architecture",
          "modules",
          "saas"
        ]
      },
      {
        "anchorId": "crypto-secrets-env",
        "title": "How does Koko generate cryptographic secrets inside .env files?",
        "body": [
          "Koko CLI leverages Go's native `crypto/rand` package to generate 32-byte Base64 URL-safe strings with genuine cryptographic entropy.",
          "Keys like `BETTER_AUTH_SECRET`, `NEXTAUTH_SECRET`, or `JWT_SECRET` no longer use static placeholders, securing your sessions and tokens from the first second without manual intervention."
        ],
        "tags": [
          "security",
          "devops",
          "configuration"
        ]
      }
    ]
  }
];

export default enDocsData;

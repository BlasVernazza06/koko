import type { DocSection } from './types';

export const esDocsData: DocSection[] = [
  {
    "id": "quick-start",
    "title": "Inicio Rápido",
    "subtitle": "Guía rápida para instalar Koko CLI y arrancar tu primer monorepo production-ready en menos de 2 minutos.",
    "category": "Introducción",
    "isHighlighted": true,
    "content": [
      {
        "anchorId": "philosophy",
        "title": "Filosofía de Koko CLI",
        "body": [
          "• Arranque Instantáneo en Milisegundos: Construido en Go con binario nativo que se ejecuta de inmediato sin sobrecargas de configuración previa.",
          "• TUI Interactiva Premium: Asistente visual en consola impulsado por Bubble Tea y Lipgloss con animaciones y spinners en tiempo real.",
          "• Monorepo y Workspaces por Defecto: Configuración automática de Turborepo, pnpm workspaces, TypeScript unificado y ESLint/Prettier.",
          "• Validación Cruzada Inteligente: Sistema de reglas que previene activamente la combinación de tecnologías incompatibles en tiempo de diseño.",
          "• Catálogo Maestro de Dependencias: Gestión centralizada de versiones para garantizar instalaciones reproducibles y código libre de drift."
        ]
      },
      {
        "anchorId": "prerequisites",
        "title": "Prerrequisitos e Instalación",
        "body": [
          "Puedes ejecutar Koko CLI directamente desde la nube usando Node.js o descargar el binario nativo compilado en Go según tu preferencia:"
        ],
        "bullets": [
          "Node.js (LTS v18 o superior) - Recomendado para ejecutar y compilar los proyectos generados en JavaScript/TypeScript.",
          "Docker & Docker Compose - Opcional pero recomendado para levantar bases de datos locales (PostgreSQL, MongoDB, MySQL).",
          "Go 1.21+ / Python 3.11+ - Necesarios únicamente si generas backends nativos en Go Chi o Python FastAPI."
        ],
        "pre": "# Opción 1: Ejecutar directamente con NPX (sin instalación permanente)\nnpx koko-app init\n\n# Opción 2: Instalación global con npm/pnpm\nnpm install -g koko-app\nkoko init"
      },
      {
        "anchorId": "native-binaries",
        "title": "Binarios Nativos (GitHub Releases)",
        "body": [
          "Si prefieres no depender de Node.js global, puedes descargar el ejecutable nativo de Koko para tu sistema operativo desde los [Releases oficiales de GitHub](https://github.com/BlasVernazza06/koko-cli/releases):"
        ],
        "nestedBlocks": [
          {
            "anchorId": "bin-windows",
            "title": "Windows (PowerShell o CMD)",
            "body": [
              "Descarga koko-windows-amd64.exe, renómbralo a koko.exe y ejecútalo directamente:"
            ],
            "pre": ".\\koko.exe init"
          },
          {
            "anchorId": "bin-unix",
            "title": "macOS y Linux",
            "body": [
              "Descarga el binario para tu arquitectura, otorga permisos de ejecución y lánzalo:"
            ],
            "pre": "chmod +x koko\n./koko init"
          }
        ]
      },
      {
        "anchorId": "init-modes",
        "title": "Modos de Inicialización",
        "body": [
          "Koko CLI ofrece dos modos de uso interactivo diseñados para maximizar tu productividad:",
          "• Quick Setup ([Recetas de Producción](/docs/recipes-deep-dive)): Selecciona un preset completo probado en producción (SaaS Starter, Java Spring Boot, Enterprise NestJS, MERN, PERN o FastAPI + React) y comienza a codificar en 2 segundos.",
          "• Manual Configuration (Configuración Paso a Paso): Diseña tu stack pieza por pieza eligiendo Frontend, Backend, Base de Datos, ORM, Addons y Git con validación en tiempo real."
        ]
      },
      {
        "anchorId": "builder-integration",
        "title": "Integración con Stack Builder Web",
        "body": [
          "• También puedes usar nuestro constructor visual interactivo en [/builder](/builder) para seleccionar tus tecnologías mediante tarjetas interactivas.",
          "• El constructor genera el comando CLI exacto con todos los flags correspondientes para que lo copies y ejecutes en tu terminal con un solo clic."
        ]
      },
      {
        "anchorId": "quick-commands",
        "title": "Resumen de Comandos y Flags",
        "body": [
          "Comandos rápidos para crear proyectos de inmediato omitiendo el asistente interactivo:"
        ],
        "pre": "# Crear con la receta predeterminada (SaaS Starter con Next.js + Drizzle + Better-Auth)\nkoko init mi-saas -d\n\n# Crear seleccionando una receta específica\nkoko init mi-app -r pern\n\n# Crear con stack manual por flags\nkoko init mi-api -f none -b express --database postgres --orm drizzle -p pnpm --git yes"
      }
    ],
  },
  {
    "id": "whats-new-v21",
    "title": "Novedades v2.1",
    "subtitle": "Nuevas capacidades de scaffolding nativo, servidor MCP, auto-healing de dependencias y testing integrado.",
    "category": "Introducción",
    "isHighlighted": true,
    "content": [
      {
        "anchorId": "v21-overview",
        "title": "Koko CLI v2.1 — Orquestador Inteligente AI-Native",
        "callout": {
          "type": "new",
          "title": "Lanzamiento Oficial v2.1.0",
          "text": "Koko da un salto generacional: evoluciona de un CLI de scaffolding a una plataforma para desarrolladores impulsada por IA, incorporando un servidor MCP nativo sobre stdio, plugin oficial para agentes, gestor de BD unificado (koko db) y un motor de diagnóstico en 5 módulos con auto-reparación."
        },
        "body": [
          "• [Servidor MCP](/docs/mcp-server) Nativo en Go: Comunicación directa mediante JSON-RPC 2.0 sobre stdio con Claude Desktop, Cursor, Antigravity y Zed.",
          "• Plugin Oficial de Agentes: Comandos slash (/koko:new, /koko:add, /koko:doctor) y el agente especializado Stack Architect.",
          "• Gestor Unificado de Base de Datos: Comando [koko db](/docs/database-cli) que abstrae Drizzle, Prisma, SQLx, GORM y Alembic en una misma interfaz.",
          "• Diagnóstico en 5 Módulos: Auditoría profunda con [koko doctor](/docs/doctor) de drift, dependencias, puertos Docker, variables de entorno y conectividad de BD con auto-fix.",
          "• Motor Modular de AI Skills: Inyección de directivas de arquitectura e ingeniería (.agents/skills) directamente en tu workspace.",
          "• Scaffolding de Testing de Primer Nivel: Soporte nativo para Vitest, Jest, Playwright, Cypress y Pytest integrado en el CLI y el TUI.",
          "• Configuración Global Persistente: Almacenamiento de preferencias en ~/.koko/settings.json con resolución inteligente a ~/Desktop."
        ]
      },
      {
        "anchorId": "v21-comparison",
        "title": "Comparativa de Capacidades: v2.0 vs v2.1",
        "body": [
          "Revisa las principales diferencias arquitectónicas y operativas entre ambas versiones de la plataforma:"
        ],
        "table": {
          "headers": [
            "Capacidad / Área",
            "Koko CLI v2.0",
            "Koko CLI v2.1"
          ],
          "rows": [
            [
              "Integración con Agentes IA",
              "Instrucciones y comandos manuales de consola",
              "Servidor MCP Nativo (koko mcp) + Plugin Oficial"
            ],
            [
              "Protocolo de Comunicación",
              "Ejecución en shell estándar (koko init)",
              "Herramientas tipadas JSON-RPC 2.0 (mark3labs/mcp-go)"
            ],
            [
              "Flujo de Base de Datos",
              "Comandos manuales independientes por cada ORM",
              "Wrapper universal koko db (migrate, push, studio, seed)"
            ],
            [
              "Project Doctor",
              "Diff básico de archivos y manifiesto",
              "Auditoría en 5 Módulos (Manifest, Deps, Docker, Env, DB) + --fix"
            ],
            [
              "Conocimiento y Reglas",
              "Documentación estática en Markdown",
              "Motor Modular de AI Skills (koko skills add)"
            ],
            [
              "Testing & Calidad",
              "Configuración manual post-scaffolding",
              "Scaffolding integrado de pruebas (--testing vitest/playwright)"
            ],
            [
              "Directorio por Defecto",
              "Directorio de trabajo actual (.)",
              "Resolución inteligente (~/.koko/settings.json → ~/Desktop)"
            ]
          ]
        }
      },
      {
        "anchorId": "v21-upgrade",
        "title": "Instalación y Actualización a v2.1",
        "body": [
          "Puedes actualizar Koko CLI a la versión v2.1.0 compilando el binario oficial desde el repositorio de Go o utilizando el gestor de paquetes de tu preferencia:"
        ],
        "pre": "# Actualizar vía Go install\ngo install github.com/BlasVernazza06/koko-cli/cmd/koko@v2.1.0\n\n# Verificar la versión instalada\nkoko --version\n# Salida esperada: koko version v2.1.0\n\n# Probar el handshake del Servidor MCP Nativo\nkoko mcp"
      }
    ]
  },
  {
    "id": "tech-stack",
    "title": "Stack Soportado",
    "subtitle": "Explora todos los frameworks, runtimes, bases de datos y herramientas soportadas oficialmente por el ecosistema Koko.",
    "category": "Introducción",
    "content": [
      {
        "anchorId": "overview",
        "title": "Ecosistema de Tecnologías (v2.0.0)",
        "body": [
          "Koko CLI soporta una amplia gama de frameworks modernos, entornos de ejecución y motores de bases de datos organizados modularmente. También puedes explorar y combinar estas tecnologías en tiempo real con nuestro [Stack Builder](/builder):"
        ]
      },
      {
        "anchorId": "frontend-layer",
        "title": "Capas de Frontend",
        "body": [
          "• Next.js (App Router): Framework React fullstack de alto rendimiento con Server Components, Server Actions y optimización de assets.",
          "• React + Vite: Single Page Application (SPA) ultrarrápida impulsada por Vite con Hot Module Replacement (HMR) instantáneo.",
          "• Nuxt (Vue 3): Framework fullstack para Vue con motor Nitro y renderizado híbrido SSR/SSG.",
          "• Svelte (Svelte 5): Aplicaciones web ultraligeras y reactivas sin virtual DOM.",
          "• None: Configuración headless para proyectos que únicamente requieren servidor backend o APIs REST."
        ]
      },
      {
        "anchorId": "backend-layer",
        "title": "Capas de Backend y Runtimes",
        "body": [
          "• Node.js / Express: Arquitectura clásica de API REST con TypeScript estricto, middlewares y routing modular.",
          "• NestJS: Arquitectura empresarial modular basada en controladores, servicios, inyección de dependencias y decoradores.",
          "• Hono: Servidor web ultrarrápido y liviano optimizado para TypeScript y arquitecturas edge.",
          "• Go / Chi Router: Servidor en Go de alto rendimiento con tipado estricto, baja latencia y consumo de memoria mínimo.",
          "• Python / FastAPI: Framework asíncrono en Python con validación de esquemas vía Pydantic v2 y documentación interactiva OpenAPI/Swagger automática.",
          "• None: Para proyectos cliente que utilizan Server Actions de Next.js o servicios Backend as a Service (BaaS)."
        ]
      },
      {
        "anchorId": "database-layer",
        "title": "Bases de Datos y ORMs",
        "body": [
          "Koko desacopla los motores de bases de datos y los mapeadores relacionales para máxima flexibilidad:",
          "• PostgreSQL: Base de datos relacional robusta con soporte para Drizzle ORM y Prisma.",
          "• MongoDB: Base de datos NoSQL documental con modelado elegante mediante Mongoose o Prisma.",
          "• MySQL / MariaDB: Motor SQL tradicional con esquemas tipados.",
          "• SQLite: Base de datos embebida ligera, ideal para prototipos rápidos y testing local sin contenedores.",
          "• GORM (Go): ORM con todas las funciones para proyectos con backend en Go.",
          "• SQLAlchemy / SQLModel (Python): ORM estándar de la industria para Python con soporte asíncrono."
        ]
      },
      {
        "anchorId": "package-managers",
        "title": "Gestores de Paquetes y Addons",
        "body": [
          "• Gestores de Paquetes: pnpm (recomendado para monorrepos y deduplicación de dependencias), npm, bun, go_mod (Go) y pip/uv (Python).",
          "• Docker Compose: Orquestación de contenedores locales para bases de datos (PostgreSQL, MySQL, MongoDB) con persistencia de volúmenes.",
          "• GitHub Actions CI: Workflows automatizados de integración continua para linting, type-checking y pruebas."
        ]
      }
    ],
  },
  {
    "id": "tui-wizard",
    "title": "Asistente TUI Interactivo",
    "subtitle": "Experiencia interactiva paso a paso en consola para configurar y personalizar tu arquitectura con feedback en tiempo real.",
    "category": "CLI & Flujos",
    "content": [
      {
        "anchorId": "tui-experience",
        "title": "Experiencia de Consola con Bubble Tea",
        "body": [
          "Koko CLI implementa The Elm Architecture (TEA) en la terminal gracias al framework Bubble Tea y estilos tipográficos con Lipgloss.",
          "• Sin parpadeos ni prompts caóticos: la interfaz dibuja un layout coherente y actualizado en tiempo real.",
          "• Navegación fluida: utiliza las teclas de flecha [↑/↓] o atajos estilo Vim [k/j] para desplazarte, [Enter] para confirmar y [Esc] para regresar al paso anterior."
        ]
      },
      {
        "anchorId": "modes-explained",
        "title": "Flujo de Selección: Quick vs Manual",
        "body": [
          "Al iniciar `koko init`, el asistente te presentará la pantalla principal con dos rutas:"
        ],
        "nestedBlocks": [
          {
            "anchorId": "quick-flow",
            "title": "Ruta 1: Quick Setup",
            "body": [
              "1. Ingresa el nombre de tu proyecto (ej: `my-saas`).",
              "2. Selecciona \"Quick Setup\".",
              "3. Elige una de las recetas oficiales de producción: ⚡ SaaS Starter, ☕ Java Spring Boot, 🏢 Enterprise NestJS, 💻 MERN Stack, 🚀 PERN Stack, 🐍 FastAPI + React o 📱 Mobile Expo.",
              "4. Koko genera automáticamente todos los archivos, inicializa Git y crea el manifiesto en menos de 1 segundo."
            ]
          },
          {
            "anchorId": "manual-flow",
            "title": "Ruta 2: Manual Configuration",
            "body": [
              "1. Frontend Framework: Elige entre Next.js, React + Vite, Nuxt, Svelte o None.",
              "2. Backend Runtime: Elige entre Express, FastAPI, Go Chi, NestJS, Hono o None.",
              "3. Package Manager: Elige pnpm, npm, bun (o go_mod / pip si es backend puro).",
              "4. Database: Elige PostgreSQL, MongoDB, MySQL, SQLite o None.",
              "5. ORM / Query Builder: Opciones filtradas dinámicamente según tu base de datos y backend.",
              "6. Addons & Tooling: Docker Compose, GitHub Actions CI o ambos.",
              "7. Git: Inicialización de repositorio Git con .gitignore adaptado."
            ]
          }
        ]
      },
      {
        "anchorId": "live-validation-tui",
        "title": "Deshabilitación Dinámica con Motivo",
        "body": [
          "El asistente TUI evalúa cada combinación en tiempo real. Si una opción es incompatible con tus selecciones previas, no solo aparecerá deshabilitada en gris oscuro, sino que mostrará la razón exacta:",
          "• Ejemplo: Si seleccionas `React + Vite` (SPA) y `None` en Backend, las opciones de Base de Datos se deshabilitarán con el mensaje: \"Incompatible: Client-side SPA (react) cannot connect directly to DBs without a backend\"."
        ]
      },
      {
        "anchorId": "runner-animation",
        "title": "Ejecución con Spinner y Métricas",
        "body": [
          "Durante la creación física de los archivos, Koko muestra un spinner animado paso a paso indicando la generación en memoria (Virtual File System), escritura segura en disco, inicialización de Git y creación del archivo `koko.config.json` con el tiempo total transcurrido en segundos."
        ]
      },
      {
        "anchorId": "keyboard-controls",
        "title": "Atajos de Teclado y Controles del Wizard",
        "body": [
          "La interfaz de terminal está diseñada para ser operada 100% mediante el teclado con soporte para ergonomía moderna y atajos estilo Vim:"
        ],
        "bullets": [
          "↑ / ↓ o k / j - Navegar verticalmente entre las opciones de la lista.",
          "Enter - Confirmar selección y avanzar a la siguiente etapa de configuración.",
          "Espacio (Space) - Alternar selección de addons múltiples (Multi-select).",
          "Esc - Volver a la pantalla o campo anterior sin cancelar el proceso.",
          "Ctrl + C - Cancelar y salir limpiamente del asistente de inicialización."
        ]
      }
    ]
  },
  {
    "id": "database-cli",
    "title": "Gestor de BD (koko db)",
    "subtitle": "Aprovisionamiento automatizado de PostgreSQL, MySQL y MongoDB con contenedores Docker listos para desarrollo.",
    "category": "CLI & Flujos",
    "content": [
      {
        "anchorId": "db-overview",
        "title": "Abstracción Universal de ORMs y Motores",
        "callout": {
          "type": "tip",
          "title": "Cero Fricción de Memoria",
          "text": "No necesitas recordar la sintaxis específica de drizzle-kit, prisma, sqlx o alembic. koko db detecta automáticamente el ORM configurado en koko.config.json y ejecuta el comando nativo equivalente."
        },
        "body": [
          "El comando `koko db` actúa como un wrapper inteligente sobre los comandos de migración, sincronización e introspección de base de datos de tu proyecto.",
          "• Soporte Multi-ORM: Compatible de fábrica con Drizzle ORM, Prisma, SQLx (Go/Rust), GORM, Alembic (FastAPI) y Django ORM.",
          "• Detección Automática: Lee la configuración activa de tu monorepo y ejecuta el script de paquete o binario adecuado en el workspace correspondiente."
        ]
      },
      {
        "anchorId": "db-commands",
        "title": "Subcomandos Disponibles",
        "body": [
          "Superficie de comandos estandarizada para todas las operaciones cotidianas de base de datos:"
        ],
        "table": {
          "headers": [
            "Comando",
            "Propósito y Acción",
            "Equivalente Subyacente"
          ],
          "rows": [
            [
              "koko db migrate",
              "Aplica las migraciones pendientes en la base de datos de destino.",
              "drizzle-kit migrate | prisma migrate deploy | alembic upgrade head"
            ],
            [
              "koko db push",
              "Sincroniza directamente el esquema en la base de datos para prototipado rápido.",
              "drizzle-kit push | prisma db push"
            ],
            [
              "koko db generate",
              "Genera clientes tipados, query builders y artefactos de migración.",
              "drizzle-kit generate | prisma generate"
            ],
            [
              "koko db studio",
              "Lanza la interfaz gráfica visual para explorar datos en el navegador.",
              "drizzle-kit studio | npx prisma studio"
            ],
            [
              "koko db seed",
              "Ejecuta los scripts predefinidos de sembrado de datos de prueba.",
              "pnpm seed | tsx prisma/seed.ts | python seed.py"
            ]
          ]
        }
      },
      {
        "anchorId": "db-examples",
        "title": "Ejemplos de Uso en Consola",
        "body": [
          "Comandos rápidos para aplicar cambios y explorar registros de base de datos sin cambiar de contexto:"
        ],
        "pre": "# Sincronizar esquemas modificados directamente con PostgreSQL local\nkoko db push\n\n# Abrir GUI interactiva en el navegador para editar tablas visualmente\nkoko db studio"
      }
    ]
  },
  {
    "id": "cli-commands",
    "title": "Comandos y Flags",
    "subtitle": "Referencia exhaustiva de comandos, subcomandos, argumentos y flags disponibles en el motor de Koko.",
    "category": "CLI & Flujos",
    "content": [
      {
        "anchorId": "command-init",
        "title": "Comando koko init",
        "body": [
          "El comando principal para inicializar un nuevo proyecto en tu disco local:",
          "Sintaxis: `koko init [nombre-del-proyecto] [flags]`"
        ],
        "pre": "koko init mi-proyecto"
      },
      {
        "anchorId": "flags-reference",
        "title": "Referencia Completa de Flags",
        "body": [
          "Todos los flags disponibles para automatizar la creación de proyectos sin interacción humana:"
        ],
        "bullets": [
          "-d, --default - Inicializa inmediatamente usando la receta predeterminada (SaaS Starter con Next.js + Drizzle + Better-Auth).",
          "-r, --recipie <nombre> - Elige una receta de producción: saas, pern, mern, fastapi_react, enterprise_nestjs, java_spring, mobile_expo.",
          "-f, --frontend <framework> - Framework frontend: nextjs, react, nuxt, svelte, astro, native, none.",
          "-b, --backend <runtime> - Framework backend: express, hono, fastapi, go_chi, spring_boot, nestjs, self, none.",
          "--api <capa> - Capa de API tipada: trpc, orpc, none.",
          "-p, --package-manager <pm> - Gestor de paquetes: pnpm, npm, bun, go_mod, pip, uv, mvn, gradle.",
          "--database <motor> - Base de datos: postgres, mongodb, mysql, sqlite, none.",
          "--orm <mapeador> - ORM o query builder: drizzle, prisma, mongoose, sqlalchemy, gorm, jpa, none.",
          "--auth <proveedor> - Proveedor de autenticación: better-auth, clerk, next-auth, none.",
          "--addons <herramientas> - Addons separados por coma: shadcn, lucide, svgl, motion, stripe, polar, resend, brevo, zod, docker, github_actions.",
          "--git <yes|no> - Inicializar repositorio Git local (por defecto: no)."
        ]
      },
      {
        "anchorId": "scripting-examples",
        "title": "Ejemplos para CI/CD y Scripts",
        "body": [
          "Puedes integrar Koko CLI en scripts bash, Makefiles o flujos de CI/CD para generar estructuras reproducibles:"
        ],
        "nestedBlocks": [
          {
            "anchorId": "ex-mern",
            "title": "Scaffold MERN Stack Completo",
            "body": [
              "Genera un monorepo con React SPA, Express TS API, MongoDB y Docker Compose:"
            ],
            "pre": "koko init app-mern -r mern"
          },
          {
            "anchorId": "ex-fastapi-react",
            "title": "Scaffold FastAPI + React Vite",
            "body": [
              "Genera frontend en React y backend en Python FastAPI con soporte asíncrono:"
            ],
            "pre": "koko init app-python -r fastapi_react"
          },
          {
            "anchorId": "ex-go-api",
            "title": "Scaffold API REST pura en Go Chi",
            "body": [
              "Genera un backend modular en Go con PostgreSQL y GORM:"
            ],
            "pre": "koko init api-go -f none -b go_chi --database postgres --orm gorm -p go_mod"
          }
        ]
      },
      {
        "anchorId": "command-add",
        "title": "Inyección Dinámica de Addons (koko add)",
        "body": [
          "El comando `koko add <addon>` te permite incorporar herramientas de infraestructura, pagos, autenticación o UI a un proyecto Koko existente semanas o meses después de su creación inicial, sin reconfiguración manual.",
          "• Verificación de Contexto e Idempotencia: Koko lee `koko.config.json` en la raíz. Si el servicio ya está configurado, te avisa cordialmente sin duplicar código ni corromper archivos.",
          "• Inyección de Dependencias Oficiales: Consulta el Catálogo Maestro de Koko y añade la versión exacta en los workspaces correspondientes (`apps/web`, `apps/api` o raíz).",
          "• Adición No Destructiva de Variables (.env): Agrega de forma segura los bloques de configuración requeridos en `.env` y `.env.example` respetando tus variables existentes."
        ],
        "bullets": [
          "stripe - Pagos globales con Stripe (añade STRIPE_SECRET_KEY y NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY).",
          "polar - Pagos y monetización de desarrolladores con Polar.sh.",
          "resend - Envío transaccional de correos electrónicos con SDK de Resend.",
          "brevo - Plataforma de marketing y emails transaccionales con Brevo.",
          "shadcn - Componentes base de UI y utilidades de Tailwind CSS.",
          "lucide - Paquete oficial de iconos optimizados Lucide Icons.",
          "zod - Tipado estricto y validación de esquemas en TypeScript.",
          "docker - Orquestación de contenedores y servicios con docker-compose.yml.",
          "github_actions - Workflows de CI/CD para compilación, testing y chequeos de integridad."
        ],
        "pre": "# Ejemplo: Inyectar pagos con Stripe en un proyecto existente\nkoko add stripe\n\n# Ejemplo: Agregar servicio de emails con Resend\nkoko add resend\n\n# Ejemplo: Incorporar componentes de shadcn/ui\nkoko add shadcn"
      },
      {
        "anchorId": "command-doctor",
        "title": "Comando koko doctor",
        "body": [
          "Diagnostica la arquitectura del proyecto, detecta discrepancias y desviaciones (drift) respecto al manifiesto koko.config.json y actualiza la configuración automáticamente. Para una guía exhaustiva con ejemplos de CI/CD, consulta la sección dedicada de Diagnóstico.",
          "• Sincronización en 1 clic: Utiliza --fix para actualizar el manifiesto y reparar inconsistencias de dependencias.",
          "• Detección temprana: Encuentra colisiones de puertos en Docker y dependencias desfasadas antes de compilar."
        ],
        "bullets": [
          "-f, --fix - Aplica automáticamente las correcciones y actualiza koko.config.json.",
          "-d, --dir <ruta> - Especifica la carpeta del proyecto a analizar (por defecto: .).",
          "-v, --verbose - Muestra la traza detallada de inspección de cada módulo y paquete.",
          "--json - Salida estructurada para pipelines automatizados de CI/CD."
        ],
        "pre": "# Diagnosticar estado del proyecto\nkoko doctor\n\n# Diagnosticar y sincronizar manifiesto automáticamente\nkoko doctor --fix"
      },
      {
        "anchorId": "command-version",
        "title": "Comando koko version",
        "body": [
          "Imprime en consola los detalles de la versión del CLI, sistema operativo, arquitectura de procesador y versión del compilador de Go con el que fue construido:"
        ],
        "pre": "koko version"
      }
    ]
  },
  {
    "id": "doctor",
    "title": "Diagnóstico y Auto-Fix (koko doctor)",
    "subtitle": "Herramienta de diagnóstico de salud de monorepos, detección de drift y resolución de conflictos de puertos.",
    "category": "CLI & Flujos",
    "content": [
      {
        "anchorId": "doctor-overview",
        "title": "Diagnóstico e Integridad Arquitectónica",
        "callout": {
          "type": "new",
          "title": "Motor Extendido en 5 Módulos",
          "text": "koko doctor evoluciona en v2.1 de una simple comparación de manifiesto a un sistema integral de telemetría, validación de variables de entorno y auto-reparación criptográfica de secretos con --fix."
        },
        "body": [
          "El comando `koko doctor` es el guardián de consistencia e introspección de Koko CLI. A medida que un proyecto evoluciona y múltiples desarrolladores incorporan dependencias, módulos y variables de entorno, es habitual que la configuración original sufra desviaciones silenciosas (architecture drift).",
          "• Introspección en 5 Módulos: Audita Manifiesto, Dependencias, Telemetría Docker, Paridad de Variables de Entorno y Ping de Base de Datos.",
          "• Detección de Desviación (Drift): Compara la arquitectura física real contra el manifiesto inmutable `koko.config.json` y el Catálogo Maestro de versiones.",
          "• Auto-Reparación Segura (--fix): Resuelve discrepancias, genera secretos criptográficos aleatorios (crypto/rand) y actualiza el manifiesto sin riesgo."
        ]
      },
      {
        "anchorId": "doctor-modules",
        "title": "Los 5 Módulos de Diagnóstico",
        "body": [
          "Inspección granular ejecutada en milisegundos en cada invocación:"
        ],
        "table": {
          "headers": [
            "Módulo",
            "Alcance de la Auditoría",
            "Capacidad con --fix"
          ],
          "rows": [
            [
              "1. Manifest Drift",
              "Compara código en disco contra koko.config.json para detectar paquetes agregados o eliminados.",
              "Actualiza koko.config.json con el estado real del disco."
            ],
            [
              "2. Dependencies Health",
              "Valida pnpm-workspace.yaml, package locks y alineación de dependencias cruzadas.",
              "Sincroniza versiones contra el Catálogo Maestro."
            ],
            [
              "3. Docker & Telemetry",
              "Inspecciona servicios en docker-compose.yml y verifica disponibilidad de puertos locales (5432, 6379).",
              "Alerta de colisiones de puertos antes de levantar contenedores."
            ],
            [
              "4. Environment Parity",
              "Compara .env contra .env.example y detecta claves faltantes.",
              "Auto-genera claves faltantes y genera secretos criptográficos seguros."
            ],
            [
              "5. Database Connectivity",
              "Ejecuta handshakes directos con las cadenas de conexión configuradas en el entorno.",
              "Verifica conectividad y reporta latencias de red."
            ]
          ]
        }
      },
      {
        "anchorId": "doctor-flags",
        "title": "Sintaxis y Flags del Comando",
        "body": [
          "Sintaxis: `koko doctor [flags]`",
          "Todos los parámetros disponibles para auditorías locales o integración con pipelines automatizados:"
        ],
        "bullets": [
          "-f, --fix - Aplica automáticamente las correcciones detectadas, genera secretos y actualiza koko.config.json.",
          "-d, --dir <ruta> - Especifica el directorio raíz del proyecto a diagnosticar (por defecto: carpeta actual .).",
          "-v, --verbose - Imprime información detallada de cada paso de validación y chequeo de paquetes.",
          "--json - Genera la salida en formato JSON estandarizado para su consumo en scripts CI/CD."
        ]
      },
      {
        "anchorId": "doctor-output",
        "title": "Ejemplo de Salida en Terminal",
        "body": [
          "Formato visual generado en consola mostrando el diagnóstico de los 5 módulos:"
        ],
        "pre": "┌  Koko Doctor · Comprehensive System Diagnostics\n│\n│  ◆  Configuration     ·  koko.config.json synchronized\n│  ◆  Package Manager   ·  pnpm workspace valid\n│  ◆  Services Telemetry·  Docker Compose healthy (Port 5432 accessible)\n│  ◆  Environment       ·  2 missing keys in .env\n│     ! [MISSING]  BETTER_AUTH_SECRET\n│     ! [MISSING]  STRIPE_SECRET_KEY\n│  ◆  Database Ping     ·  PostgreSQL handshake successful (3ms)\n│\n└  Run \"koko doctor --fix\" to auto-generate missing secrets and update manifest."
      }
    ],
  },
  {
    "id": "testing",
    "title": "Frameworks de Testing",
    "subtitle": "Configuración integrada de suites de pruebas unitarias y e2e con Vitest, Jest, Playwright, Cypress y Pytest.",
    "category": "CLI & Flujos",
    "content": [
      {
        "anchorId": "testing-overview",
        "title": "Scaffolding de Pruebas de Primer Nivel",
        "callout": {
          "type": "tip",
          "title": "Suites Listas para Correr",
          "text": "Los proyectos generados con Koko ya no requieren configuración manual de testing. Al seleccionar un framework, Koko inyecta scripts en package.json, archivos de configuración (vitest.config.ts, playwright.config.ts) y tests de ejemplo funcionales."
        },
        "body": [
          "La calidad de software es ciudadana de primer orden en Koko v2.1. El comando `koko init` incluye el flag `--testing` y un paso interactivo en el TUI para elegir frameworks de pruebas unitarias, de integración y end-to-end (E2E). También puedes configurarlo interactivamente desde nuestro [Stack Builder](/builder)."
        ]
      },
      {
        "anchorId": "testing-matrix",
        "title": "Frameworks Soportados y Destinos",
        "body": [
          "Matriz de compatibilidad y ubicación de archivos generados en la estructura del proyecto:"
        ],
        "table": {
          "headers": [
            "Framework",
            "Tipo de Prueba",
            "Ecosistema Primario",
            "Destino en el Monorepo",
            "Flag CLI"
          ],
          "rows": [
            [
              "Vitest",
              "Unitarias / Integración",
              "Node.js / TypeScript",
              "apps/web/ y apps/api/",
              "--testing vitest"
            ],
            [
              "Jest",
              "Unitarias / Integración",
              "Node.js / TypeScript",
              "apps/web/ y apps/api/",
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
              "Unitarias / Integración / API",
              "Python 3.11+ (FastAPI)",
              "apps/api/tests/test_main.py",
              "--testing pytest"
            ],
            [
              "Go Test",
              "Unitarias / Nativas",
              "Go 1.21+ (Go Chi)",
              "apps/api/internal/..._test.go",
              "--testing go_test"
            ]
          ]
        }
      },
      {
        "anchorId": "testing-usage",
        "title": "Ejemplo de Inicialización con Testing",
        "body": [
          "Genera un monorepo SaaS con suites de Vitest y Playwright configuradas y listas para ejecutar con `pnpm test`:"
        ],
        "pre": "# Inicialización de un monorepo con Vitest y Playwright\nkoko init enterprise-app -r saas-next --testing vitest,playwright --yes\n\n# Ejecutar pruebas dentro de apps/web\ncd enterprise-app\npnpm test"
      }
    ]
  },
  {
    "id": "mcp-server",
    "title": "Servidor MCP Nativo (koko mcp)",
    "subtitle": "Integración nativa con el Model Context Protocol para orquestar agentes de IA directamente en tu entorno.",
    "category": "Ecosistema IA & Agentes",
    "content": [
      {
        "anchorId": "mcp-overview",
        "title": "Model Context Protocol sobre stdio en Go Nativo",
        "callout": {
          "type": "tip",
          "title": "Binario 100% Autónomo",
          "text": "El servidor MCP está compilado dentro del ejecutable en Go de Koko mediante mark3labs/mcp-go. No requiere Node.js, Python ni wrappers adicionales para conectarse con Claude Desktop, Antigravity, Cursor o Zed."
        },
        "body": [
          "Koko CLI v2.1 incluye un servidor nativo del **Model Context Protocol (MCP)** sobre `stdio`. Esto permite que asistentes de codificación con IA interactúen directamente con Koko de manera programática mediante JSON-RPC 2.0, en lugar de intentar adivinar flags de terminal o interpretar texto sin estructurar.",
          "• Scaffolding en RAM (Virtual File System): Crea proyectos y monorepos completos en memoria antes de escribirlos atómicamente a disco.",
          "• Validación Previa en Memoria: Comprueba matrices de compatibilidad antes de generar archivos, garantizando stacks 100% válidos."
        ]
      },
      {
        "anchorId": "mcp-config",
        "title": "Configuración de Clientes AI",
        "body": [
          "Para habilitar Koko en Claude Desktop, Antigravity o Cursor, añade la siguiente entrada en tu archivo de configuración de MCP (`claude_desktop_config.json`, `~/.gemini/config/mcp_config.json` o `.cursor/mcp.json`):"
        ],
        "pre": "{\n  \"mcpServers\": {\n    \"koko\": {\n      \"command\": \"koko\",\n      \"args\": [\"mcp\"]\n    }\n  }\n}"
      },
      {
        "anchorId": "mcp-tools",
        "title": "Catálogo de Herramientas MCP Expuestas",
        "body": [
          "El servidor MCP expone 7 herramientas fuertemente tipadas listas para ser invocadas por cualquier LLM:"
        ],
        "table": {
          "headers": [
            "Herramienta MCP",
            "Descripción Funcional",
            "Parámetros Principales"
          ],
          "rows": [
            [
              "koko_init_project",
              "Genera un proyecto o monorepo completo en memoria y lo escribe atómicamente a disco.",
              "projectName, recipe, frontend, backend, database, orm, auth, testing, targetDirectory"
            ],
            [
              "koko_get_options",
              "Descubre todas las recetas, frameworks soportados, bases de datos y addons disponibles.",
              "Ninguno"
            ],
            [
              "koko_validate_stack",
              "Verifica matrices de compatibilidad en memoria antes de crear el proyecto.",
              "frontend, backend, database, orm, testing"
            ],
            [
              "koko_add_service",
              "Inyecta servicios adicionales (stripe, resend, polar, brevo, docker, shadcn) en monorepos existentes.",
              "serviceName, targetPath"
            ],
            [
              "koko_doctor",
              "Ejecuta la auditoría integral de salud y aplica correcciones automáticas.",
              "autoFix (boolean), projectPath"
            ],
            [
              "koko_set_default_directory",
              "Persiste la ruta preferida de proyectos del usuario en ~/.koko/settings.json.",
              "targetDirectory (string)"
            ],
            [
              "koko_get_default_directory",
              "Retorna la ruta resuelta activa para scaffolding de proyectos.",
              "Ninguno"
            ]
          ]
        }
      },
      {
        "anchorId": "mcp-resources",
        "title": "Recursos MCP Disponibles",
        "body": [
          "Los modelos pueden leer recursos inmutables del ecosistema sin ejecutar comandos:",
          "• `koko://catalog/versions`: Retorna el catálogo maestro de dependencias y versiones unificadas de Koko en formato JSON estricto."
        ]
      }
    ]
  },
  {
    "id": "agent-plugins",
    "title": "Plugin Oficial de Agentes",
    "subtitle": "Extiende las capacidades de Koko con integraciones oficiales de proveedores y automatizaciones para desarrolladores.",
    "category": "Ecosistema IA & Agentes",
    "content": [
      {
        "anchorId": "plugin-ecosystem",
        "title": "Integración Nativa con Claude Code, Cursor y Antigravity",
        "callout": {
          "type": "info",
          "title": "Arquitectura Open Agent",
          "text": "El bundle de plugins de Koko sigue las especificaciones estándar de la industria (.claude-plugin/ y .agents/), permitiendo que cualquier agente inteligente actúe como Arquitecto de Stacks."
        },
        "body": [
          "Koko CLI distribuye un paquete completo de plugin con manifiesto oficial (`.claude-plugin/marketplace.json` y `plugin.json`), comandos slash y agentes especializados.",
          "• Generación Atómica sin Basura: El agente escribe el proyecto directamente en el directorio final sin carpetas intermedias ni pasos manuales de reubicación."
        ]
      },
      {
        "anchorId": "slash-commands",
        "title": "Comandos Slash de Alta Velocidad",
        "body": [
          "Atajos integrados en la interfaz de chat para orquestar proyectos sin salir del flujo de trabajo:"
        ],
        "bullets": [
          "- /koko:new - Planificación interactiva o directa de stacks y scaffolding de monorepos.",
          "- /koko:add - Inyección de servicios adicionales, proveedores de auth y componentes.",
          "- /koko:doctor - Diagnóstico integral de dependencias, drift y auto-reparación."
        ]
      },
      {
        "anchorId": "stack-architect",
        "title": "Agente Especializado: Stack Architect",
        "body": [
          "El plugin incluye la personalidad `Stack Architect` (`plugin/agents/stack-architect.md`), diseñada para traducir requerimientos de negocio en lenguaje natural a la combinación arquitectónica perfecta.",
          "• Deduplicación Inteligente de Recetas: Si el usuario solicita un SaaS con pagos y se elige la receta `saas-next` (que ya incluye Stripe, Better-Auth y Drizzle), el agente evitará invocar llamadas redundantes a `koko add`.",
          "• Resolución Directa a Escritorio: Scaffolding configurado por defecto en `~/Desktop` para proteger workspaces del agente de contaminación accidental."
        ]
      }
    ]
  },
  {
    "id": "ai-skills",
    "title": "Motor de AI Skills (koko skills)",
    "subtitle": "Habilidades modulares de inteligencia artificial para auditar código, refactorizar arquitecturas y optimizar flujos.",
    "category": "Ecosistema IA & Agentes",
    "content": [
      {
        "anchorId": "skills-overview",
        "title": "Inyección de Reglas de Ingeniería en el Repositorio",
        "callout": {
          "type": "tip",
          "title": "Conocimiento Experto Empaquetado",
          "text": "Las AI Skills son carpetas de directivas estructuradas (SKILL.md, reglas, scripts de validación) que enseñan a cualquier agente cómo escribir código siguiendo los estándares más rigurosos de tu stack."
        },
        "body": [
          "Koko CLI v2.1 incorpora el motor `koko skills`, permitiendo a desarrolladores y asistentes descargar e instalar paquetes de instrucciones de ingeniería directamente en `.agents/skills/`.",
          "• Gobernanza de Código: Evita que los agentes cometan errores comunes de seguridad, arquitectura o nombrado.",
          "• Auto-contenidas y Modulares: Cada habilidad incluye lineamientos claros, ejemplos reales y patrones probados en producción."
        ]
      },
      {
        "anchorId": "skills-commands",
        "title": "Comandos del CLI para Skills",
        "body": [
          "Gestión de habilidades desde la terminal:"
        ],
        "bullets": [
          "- koko skills list - Muestra el catálogo de habilidades de ingeniería disponibles y su descripción.",
          "- koko skills add <skill-name> - Descarga e instala la habilidad seleccionada dentro de .agents/skills/."
        ]
      },
      {
        "anchorId": "skills-catalog",
        "title": "Catálogo Curado de Skills Built-in",
        "body": [
          "Habilidades oficiales listas para inyectar en tus proyectos:"
        ],
        "table": {
          "headers": [
            "Habilidad",
            "Dominio de Ingeniería",
            "Directivas y Reglas Clave"
          ],
          "rows": [
            [
              "clean-architecture",
              "Arquitectura de Software",
              "Domain-Driven Design (DDD), capas hexagonales y separación estricta de dominios."
            ],
            [
              "tailwind-design-system",
              "Frontend & UI Crafting",
              "Tokens de diseño, contraste APCA, directivas @theme y cero blur en tipografía."
            ],
            [
              "database-indexing-optimization",
              "Bases de Datos & SQL",
              "Diseño de índices compuestos, análisis de planes EXPLAIN y prevención de N+1."
            ],
            [
              "security-hardening",
              "Ciberseguridad & OWASP",
              "Defensas OWASP Top 10, cabeceras seguras CSP, cookies HttpOnly y rate limiting."
            ],
            [
              "api-error-handling",
              "APIs & Microservicios",
              "Estándar RFC 7807 (Problem Details), códigos HTTP tipados y serializadores de error."
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "validation-rules",
    "title": "Reglas de Validación y Seguridad",
    "subtitle": "Matriz de compatibilidad y restricciones cruzadas que previenen arquitecturas rotas antes de generar código.",
    "category": "Arquitectura & Config",
    "content": [
      {
        "anchorId": "rules-overview",
        "title": "Motor de Compatibilidad en Tiempo Real",
        "body": [
          "A diferencia de otros generadores que crean código roto al combinar opciones incompatibles, Koko cuenta con un motor de validación estricto en `internal/compatibility`. Si pasas flags inválidos por terminal o intentas elegirlos en el TUI, el CLI abortará con un mensaje de error explicativo y sugerencias de corrección."
        ]
      },
      {
        "anchorId": "the-7-rules",
        "title": "Las 7 Reglas de Seguridad",
        "body": [
          "• Regla 1: Frontend y Backend simultáneos en None: Un proyecto no puede tener ambos extremos vacíos; debe seleccionarse al menos un Frontend o un Backend.",
          "• Regla 2: SPAs sin backend conectadas a Base de Datos: Una SPA pura de cliente (React + Vite o Svelte) no puede incluir credenciales de base de datos ni ORMs sin un servidor intermedio.",
          "• Regla 3: Consistencia DB vs ORM: No es posible seleccionar un ORM si la base de datos está marcada como \"none\".",
          "• Regla 4: ORMs Relacionales (SQL) vs Documentales (NoSQL): Drizzle, SQLAlchemy y GORM no pueden usarse con MongoDB. Mongoose no puede usarse con PostgreSQL, MySQL o SQLite.",
          "• Regla 5: Ecosistema de Lenguaje vs ORM: SQLAlchemy solo es compatible con Python. GORM solo es compatible con Go. Drizzle, Prisma y Mongoose solo son compatibles con Node.js / TypeScript.",
          "• Regla 6: Gestor de Paquetes por Lenguaje: Un backend puro en Go solo admite `go_mod`. Un backend puro en Python solo admite `pip` o `uv`.",
          "• Regla 7: Proveedores de Autenticación: Better-Auth requiere un entorno TypeScript (Next.js, Express o Hono). NextAuth.js requiere específicamente Next.js como frontend."
        ]
      },
      {
        "anchorId": "error-example",
        "title": "Ejemplo de Diagnóstico de Error",
        "body": [
          "Si intentas ejecutar un comando con tecnologías incompatibles:"
        ],
        "pre": "koko init my-app -f react -b none --database postgres --orm drizzle\n\n# Salida del CLI:\n# ✗ Incompatible stack error:\n#   Una aplicación SPA cliente (react) sin backend no puede conectarse directamente a la base de datos 'postgres'\n#   Sugerencia: Agrega un backend (como Express, Hono, FastAPI o Go Chi) o usa un framework fullstack (como Next.js o Nuxt)"
      }
    ]
  },
  {
    "id": "project-structure",
    "title": "Estructuras Generadas",
    "subtitle": "Convenciones de directorios, configuración de workspaces monorepo y separación de responsabilidades.",
    "category": "Arquitectura & Config",
    "content": [
      {
        "anchorId": "monorepo-layout",
        "title": "Arquitectura Monorepo (Workspaces + Turborepo)",
        "body": [
          "Cuando configuras un proyecto con Frontend y Backend desacoplados, Koko genera un monorepo profesional configurado con pnpm workspaces y Turborepo para compilaciones en paralelo ultrarrápidas:"
        ],
        "tree": [
          {
            "name": "my-project/",
            "type": "folder",
            "depth": 0,
            "description": "Directorio raíz del monorepo"
          },
          {
            "name": "apps/",
            "type": "folder",
            "depth": 1,
            "description": "Aplicaciones y servicios ejecutables"
          },
          {
            "name": "web/",
            "type": "folder",
            "depth": 2,
            "description": "Aplicación frontend (Next.js, React, etc.)"
          },
          {
            "name": "api/",
            "type": "folder",
            "depth": 2,
            "description": "Servidor backend (Express, Go Chi, FastAPI, etc.)"
          },
          {
            "name": "packages/",
            "type": "folder",
            "depth": 1,
            "description": "Paquetes y configuraciones compartidas"
          },
          {
            "name": "db/",
            "type": "folder",
            "depth": 2,
            "description": "Cliente de base de datos y esquemas de ORM"
          },
          {
            "name": "tsconfig/",
            "type": "folder",
            "depth": 2,
            "description": "Configuraciones base de TypeScript compartidas"
          },
          {
            "name": "docker-compose.yml",
            "type": "file",
            "depth": 1,
            "description": "Orquestación de base de datos local y servicios"
          },
          {
            "name": "koko.config.json",
            "type": "file",
            "depth": 1,
            "description": "Manifiesto descriptivo del stack generado"
          },
          {
            "name": "package.json",
            "type": "file",
            "depth": 1,
            "description": "Configuración raíz con definición de workspaces"
          },
          {
            "name": "pnpm-workspace.yaml",
            "type": "file",
            "depth": 1,
            "description": "Definición de paquetes pnpm"
          },
          {
            "name": "turbo.json",
            "type": "file",
            "depth": 1,
            "description": "Pipeline de compilación y cache de Turborepo"
          },
          {
            "name": "README.md",
            "type": "file",
            "depth": 1,
            "description": "Guía de inicio y comandos del proyecto"
          }
        ]
      },
      {
        "anchorId": "saas-starter-layout",
        "title": "Estructura Standalone: SaaS Starter (Next.js)",
        "body": [
          "Para la receta SaaS Starter (Next.js App Router + Drizzle + Better-Auth), Koko organiza un layout limpio y escalable:"
        ],
        "tree": [
          {
            "name": "my-saas/",
            "type": "folder",
            "depth": 0,
            "description": "Raíz del proyecto SaaS"
          },
          {
            "name": "src/",
            "type": "folder",
            "depth": 1,
            "description": "Código fuente de la aplicación"
          },
          {
            "name": "app/",
            "type": "folder",
            "depth": 2,
            "description": "Rutas de Next.js App Router y Server Actions"
          },
          {
            "name": "api/",
            "type": "folder",
            "depth": 3,
            "description": "Endpoints de autenticación y webhooks"
          },
          {
            "name": "page.tsx",
            "type": "file",
            "depth": 3,
            "description": "Landing page principal"
          },
          {
            "name": "layout.tsx",
            "type": "file",
            "depth": 3,
            "description": "Layout raíz con providers"
          },
          {
            "name": "components/",
            "type": "folder",
            "depth": 2,
            "description": "Componentes UI reutilizables (shadcn UI / Tailwind)"
          },
          {
            "name": "lib/",
            "type": "folder",
            "depth": 2,
            "description": "Utilidades, configuración de auth y base de datos"
          },
          {
            "name": "db/",
            "type": "folder",
            "depth": 3,
            "description": "Esquemas de Drizzle y migraciones SQL"
          },
          {
            "name": "docker-compose.yml",
            "type": "file",
            "depth": 1,
            "description": "Contenedor local de PostgreSQL"
          },
          {
            "name": "koko.config.json",
            "type": "file",
            "depth": 1,
            "description": "Registro de configuración Koko"
          },
          {
            "name": "next.config.mjs",
            "type": "file",
            "depth": 1,
            "description": "Configuración del compilador Next.js"
          }
        ]
      },
      {
        "anchorId": "go-backend-layout",
        "title": "Estructura Backend: Go Chi Router",
        "body": [
          "Para proyectos con backend en Go, Koko implementa la arquitectura recomendada por los estándares oficiales de Golang:"
        ],
        "tree": [
          {
            "name": "api-go/",
            "type": "folder",
            "depth": 0,
            "description": "Raíz del servidor en Go"
          },
          {
            "name": "cmd/",
            "type": "folder",
            "depth": 1,
            "description": "Puntos de entrada de compilación"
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
            "description": "Punto de inicio e instanciación del router Chi"
          },
          {
            "name": "pkg/",
            "type": "folder",
            "depth": 1,
            "description": "Módulos y lógica de negocio"
          },
          {
            "name": "handlers/",
            "type": "folder",
            "depth": 2,
            "description": "Controladores HTTP y rutas"
          },
          {
            "name": "db/",
            "type": "folder",
            "depth": 2,
            "description": "Conexión a base de datos y modelos GORM"
          },
          {
            "name": "go.mod",
            "type": "file",
            "depth": 1,
            "description": "Manifiesto de dependencias del módulo Go"
          },
          {
            "name": "go.sum",
            "type": "file",
            "depth": 1,
            "description": "Checksums de seguridad de dependencias"
          }
        ]
      }
    ]
  },
  {
    "id": "koko-config",
    "title": "Manifiesto koko.config.json",
    "subtitle": "Especificación del manifiesto de configuración para auditar dependencias, stacks y prevenir drift técnico.",
    "category": "Arquitectura & Config",
    "content": [
      {
        "anchorId": "manifest-purpose",
        "title": "El Archivo koko.config.json",
        "body": [
          "Al inicializar un proyecto, Koko crea el archivo `koko.config.json` en la raíz. Este archivo actúa como el registro de verdad inmutable de la arquitectura seleccionada y permite que futuras herramientas reconozcan tu stack automáticamente sin analizar archivos de configuración manualmente."
        ]
      },
      {
        "anchorId": "json-schema",
        "title": "Especificación JSON Schema",
        "body": [
          "El esquema estándar publicado en `https://koko-cli.dev/schema.json` incluye cuatro bloques principales: `project`, `architecture`, `stack` y `features`:"
        ],
        "pre": "{\n  \"$schema\": \"https://koko-cli.dev/schema.json\",\n  \"project\": {\n    \"name\": \"my-super-app\",\n    \"cliVersion\": \"v2.0.0\",\n    \"createdAt\": \"2026-09-01T12:00:00Z\"\n  },\n  \"architecture\": {\n    \"layout\": \"monorepo\",\n    \"packageManager\": \"pnpm\"\n  },\n  \"stack\": {\n    \"frontend\": {\n      \"framework\": \"nextjs\",\n      \"language\": \"typescript\",\n      \"styling\": \"tailwindcss\"\n    },\n    \"backend\": {\n      \"framework\": \"express\",\n      \"language\": \"typescript\"\n    },\n    \"database\": {\n      \"provider\": \"postgres\",\n      \"orm\": \"drizzle\"\n    }\n  },\n  \"features\": {\n    \"auth\": {\n      \"provider\": \"better-auth\",\n      \"status\": \"installed\"\n    },\n    \"infrastructure\": {\n      \"dockerCompose\": true,\n      \"ciCd\": \"github_actions\"\n    }\n  }\n}"
      },
      {
        "anchorId": "global-settings",
        "title": "Configuración Global Persistente (~/.koko/settings.json)",
        "callout": {
          "type": "tip",
          "title": "Preferencia de Directorio Recordada",
          "text": "Koko v2.1 recuerda tus preferencias de trabajo entre sesiones y terminales. Puedes definir un directorio fijo para que todos tus proyectos futuros se generen allí automáticamente."
        },
        "body": [
          "Además del manifiesto local del proyecto, Koko almacena configuraciones globales en `~/.koko/settings.json`:",
          "• Directorio por Defecto Persistente: Configurable mediante el CLI o herramientas MCP (`koko_set_default_directory`).",
          "• Resolución Inteligente sin Anidamiento: Si no se especifica ruta, Koko resuelve automáticamente a `~/Desktop`, protegiendo el directorio del agente de contaminaciones accidentales."
        ],
        "pre": "{\n  \"defaultDirectory\": \"C:\\\\Projects\\\\Apps\",\n  \"telemetry\": false,\n  \"theme\": \"dark\"\n}"
      }
    ],
  },
  {
    "id": "recipes-deep-dive",
    "title": "Recetas de Producción",
    "subtitle": "Análisis detallado de las plantillas preconfiguradas: SaaS Starter, Go Fiber, NestJS Enterprise y más.",
    "category": "Arquitectura & Config",
    "content": [
      {
        "anchorId": "recipes-overview",
        "title": "Arquitectura de las Recetas Oficiales",
        "body": [
          "Las recetas de Koko CLI son plantillas completas listas para producción, con dependencias fijadas en el Catálogo Maestro y configuraciones de linters, testing y contenedores Docker listos para trabajar."
        ]
      },
      {
        "anchorId": "recipe-saas",
        "title": "⚡ SaaS Starter (Fullstack Next.js)",
        "body": [
          "• Stack: Next.js (App Router, React 19) + PostgreSQL + Prisma ORM + Better-Auth + Stripe + Resend + Docker.",
          "• Características: Autenticación completa configurada con sesiones seguras, esquema relacional en PostgreSQL con migraciones, integración de pagos con Stripe y componentes accesibles con Tailwind CSS.",
          "• Comando rápido: `koko init my-saas -r saas-next`"
        ]
      },
      {
        "anchorId": "recipe-java-spring",
        "title": "☕ Enterprise Java Spring Boot (Spring Boot 3 + PostgreSQL)",
        "body": [
          "• Stack: React SPA (o Angular) + Java Spring Boot 3 (JDK 21) + PostgreSQL + Spring Security + Docker Compose.",
          "• Características: Arquitectura multicapa empresarial de alta concurrencia, JPA/Hibernate con conexión relacional a PostgreSQL, configuración Docker Compose y perfiles de testing con JUnit 5.",
          "• Comando rápido: `koko init my-enterprise-app -r java-spring`"
        ]
      },
      {
        "anchorId": "recipe-enterprise-nestjs",
        "title": "🏢 Enterprise Full-Stack NestJS (NestJS + Next.js Monorepo)",
        "body": [
          "• Stack: Next.js + NestJS + PostgreSQL + Prisma ORM + Better-Auth + Docker Compose + Turborepo.",
          "• Características: Arquitectura modular Clean Architecture / DDD, inyección de dependencias estricta, validación Zod y monorrepo unificado con Turborepo.",
          "• Comando rápido: `koko init my-corp-app -r enterprise-nestjs`"
        ]
      },
      {
        "anchorId": "recipe-mern",
        "title": "💻 MERN Stack (MongoDB + Express + React + Node)",
        "body": [
          "• Stack: React (Vite, TS) + Node.js Express (TS) + MongoDB + Mongoose + Docker.",
          "• Arquitectura: Configuración con contenedor Docker de MongoDB listo para usar, modelos Mongoose tipados y validación de esquemas.",
          "• Comando rápido: `koko init my-mern -r mern`"
        ]
      },
      {
        "anchorId": "recipe-pern",
        "title": "🚀 PERN Stack (PostgreSQL + Express + React + Node)",
        "body": [
          "• Stack: React (Vite, TS) + Node.js Express (TS) + PostgreSQL + Prisma ORM + Docker.",
          "• Arquitectura: Monorepo desacoplado con Turborepo, paquete compartido `packages/db` para el cliente de Prisma generado, y scripts unificados de desarrollo.",
          "• Comando rápido: `koko init my-pern -r pern`"
        ]
      },
      {
        "anchorId": "recipe-fastapi",
        "title": "🐍 FastAPI + React (Python Async + Vite SPA)",
        "body": [
          "• Stack: Python FastAPI + React (Vite) SPA + PostgreSQL + Pydantic v2 + Uvicorn.",
          "• Características: Backend asíncrono con CORS configurado para el frontend de Vite, documentación Swagger interactiva en `/docs`, y gestión de dependencias vía `requirements.txt`.",
          "• Comando rápido: `koko init my-python -r python-fastapi`"
        ]
      },
      {
        "anchorId": "recipe-mobile-expo",
        "title": "📱 Mobile Cross-Platform Expo (Expo React Native + Express API)",
        "body": [
          "• Stack: Expo (React Native, TS) + Node Express API + PostgreSQL + Supabase Auth + Turborepo.",
          "• Características: Aplicación móvil multiplataforma para iOS y Android compartiendo tipos y esquemas de base de datos con el backend en Node.js.",
          "• Comando rápido: `koko init my-mobile-app -r mobile-expo`"
        ]
      }
    ]
  },
  {
    "id": "troubleshooting",
    "title": "Solución de Problemas",
    "subtitle": "Resolución de errores comunes de instalación, dependencias de pnpm, puertos colisionados y variables de entorno.",
    "category": "Preguntas Frecuentes",
    "content": [
      {
        "anchorId": "docker-ports",
        "title": "Conflictos de Puertos en Docker",
        "body": [
          "Si al ejecutar `docker compose up -d` recibes el error `port is already allocated` (puerto 5432 o 27017 en uso):",
          "• Causa: Tienes otra instancia local de PostgreSQL o MongoDB ejecutándose en tu máquina fuera de Docker.",
          "• Solución: Detén el servicio local de PostgreSQL o edita el archivo `docker-compose.yml` para mapear el puerto del host a otro número (ej: `\"5433:5432\"`)."
        ]
      },
      {
        "anchorId": "unix-permissions",
        "title": "Permisos de Ejecución en macOS y Linux",
        "body": [
          "Si descargas el binario directamente desde GitHub Releases y obtienes `permission denied` o advertencias del sistema de seguridad:",
          "• En Linux/macOS: Otorga permisos de ejecución con `chmod +x koko`.",
          "• En macOS (Gatekeeper): Si el sistema bloquea el binario por no estar firmado, ejecuta `xattr -d com.apple.quarantine koko` o abre Preferencias del Sistema > Privacidad y Seguridad > Permitir de todos modos."
        ]
      },
      {
        "anchorId": "pnpm-workspace-issues",
        "title": "Resolución de Dependencias en Monorrepos (pnpm)",
        "body": [
          "Si experimentas problemas al enlazar paquetes locales en `packages/db`:",
          "• Asegúrate de estar usando `pnpm` (versión 9 o superior).",
          "• Ejecuta `pnpm install` desde la raíz del proyecto para que los enlaces simbólicos de los workspaces se resuelvan correctamente."
        ]
      }
    ]
  },
  {
    "id": "contributing",
    "title": "Guía de Contribución",
    "subtitle": "Cómo colaborar en el desarrollo de Koko, reportar incidencias, proponer recetas y enviar pull requests.",
    "category": "Preguntas Frecuentes",
    "content": [
      {
        "anchorId": "open-source",
        "title": "Desarrollo Open Source",
        "body": [
          "Koko CLI es un proyecto 100% de código abierto bajo la licencia MIT. Agradecemos contribuciones en forma de nuevas plantillas, mejoras en el motor en Go, corrección de errores o sugerencias en la documentación."
        ]
      },
      {
        "anchorId": "local-setup",
        "title": "Configuración del Entorno de Desarrollo Local",
        "body": [
          "Pasos para clonar, compilar y probar Koko CLI en tu máquina local:"
        ],
        "nestedBlocks": [
          {
            "anchorId": "step-clone",
            "title": "1. Clonar el Repositorio",
            "body": [
              "Clona el repositorio oficial de GitHub e ingresa al directorio:"
            ],
            "pre": "git clone https://github.com/BlasVernazza06/koko-cli.git\ncd koko-cli"
          },
          {
            "anchorId": "step-run-go",
            "title": "2. Ejecutar y Compilar en Go",
            "body": [
              "Requiere Go 1.21+. Puedes ejecutar el CLI directamente desde el código fuente o compilar el binario:"
            ],
            "pre": "# Ejecutar directamente\ngo run main.go init\n\n# Compilar binario local\ngo build -o koko main.go"
          },
          {
            "anchorId": "step-tests",
            "title": "3. Ejecutar la Suite de Pruebas",
            "body": [
              "Ejecuta las pruebas unitarias y de compatibilidad para verificar que no haya regresiones:"
            ],
            "pre": "go test ./... -v"
          }
        ]
      },
      {
        "anchorId": "project-architecture-code",
        "title": "Estructura Interna del Código en Go",
        "body": [
          "• `cmd/`: Comandos de Cobra CLI (`init.go`, `version.go`, `root.go`), máquina de estados TUI (`tui.go`) y vistas de Lipgloss (`cmd/views/`).",
          "• `internal/compatibility/`: Motor de validación cruzada y evaluación de reglas lógicas.",
          "• `internal/config/`: Generador y serializador del manifiesto `koko.config.json`.",
          "• `internal/scaffold/`: Motor de scaffolding, renderizadores de plantillas y generador de Virtual File System (`vfs`).",
          "• `internal/catalog/`: Catálogo maestro de versiones de dependencias de npm y librerías externas."
        ]
      }
    ]
  },
  {
    "id": "faq",
    "title": "Preguntas Frecuentes",
    "subtitle": "Respuestas directas a las dudas más comunes sobre licenciamiento, rendimiento, compatibilidad y despliegue.",
    "category": "Preguntas Frecuentes",
    "content": [
      {
        "anchorId": "why-go",
        "title": "¿Por qué el CLI de Koko está escrito en Go?",
        "body": [
          "Go nos permite compilar un único archivo binario nativo y autónomo sin dependencias locales para el usuario final. Esto asegura un arranque instantáneo (cold start en milisegundos) y que no requieras configurar Node.js globalmente o lidiar con versiones conflictivas de paquetes solo para crear tu scaffolding."
        ],
        "tags": [
          "go",
          "cli",
          "rendimiento"
        ]
      },
      {
        "anchorId": "offline-mode",
        "title": "¿Puedo utilizar Koko sin conexión a Internet?",
        "body": [
          "¡Totalmente! Si tienes el binario de Koko descargado o el paquete instalado, el CLI genera todos los archivos, configuraciones, esquemas y scripts de forma 100% local en tu disco sin enviar ni solicitar información a ningún servidor externo."
        ],
        "tags": [
          "offline",
          "general",
          "infraestructura"
        ]
      },
      {
        "anchorId": "monorepo-support",
        "title": "¿Cómo gestiona Koko los proyectos Monorepo?",
        "body": [
          "Cuando eliges un frontend y un backend independientes (o seleccionas recetas como PERN o MERN), Koko configura automáticamente una arquitectura monorepo basada en pnpm workspaces y Turborepo (`turbo.json`). Esto permite compartir esquemas de base de datos (`packages/db`) y configuraciones de TypeScript sin duplicar código."
        ],
        "tags": [
          "monorepo",
          "arquitectura",
          "turborepo"
        ]
      },
      {
        "anchorId": "koko-doctor-drift",
        "title": "¿Cómo funciona \"koko doctor\" para detectar y solucionar el architecture drift?",
        "body": [
          "koko doctor es la herramienta de introspección y diagnóstico de Koko. Analiza en menos de 20ms el árbol de tu proyecto, los paquetes instalados en package.json/go.mod/requirements.txt y la configuración de contenedores, comparándolos contra el manifiesto koko.config.json y el Catálogo Maestro.",
          "Si detecta dependencias desactualizadas, puertos de Docker en conflicto o inconsistencias en los workspaces del monorepo, puedes ejecutar `koko doctor --fix` para aplicar correcciones automáticas de forma segura y transaccional."
        ],
        "tags": [
          "cli",
          "doctor",
          "arquitectura",
          "rendimiento"
        ]
      },
      {
        "anchorId": "quick-vs-manual",
        "title": "¿Cuál es la diferencia entre Quick Setup (Recetas) y Configuración Manual?",
        "body": [
          "Quick Setup te permite inicializar stacks de producción completos y probados con un solo comando o selección (por ejemplo, SaaS Starter con Next.js + Drizzle + Better-Auth + Stripe, Enterprise NestJS, Java Spring Boot, o FastAPI + React).",
          "La Configuración Manual te da control granular total sobre cada capa tecnológica: eliges frontend, backend, gestor de paquetes, base de datos, ORM, proveedores de auth y herramientas de DevOps con validación de compatibilidad en tiempo real."
        ],
        "tags": [
          "plantillas",
          "personalización",
          "cli",
          "general"
        ]
      },
      {
        "anchorId": "auth-providers",
        "title": "¿Qué proveedores de autenticación soporta Koko y cómo se configuran?",
        "body": [
          "Koko soporta integración de primer nivel para Better-Auth, Clerk y NextAuth (Auth.js). Al seleccionar un proveedor, Koko genera las rutas de API (`/api/auth/[...all]`), las tablas o colecciones de usuarios y sesiones en tu ORM, los middlewares de protección de rutas y los hooks de cliente listos para usar.",
          "Para proyectos que no requieren autenticación previa o que usan soluciones BaaS externas, puedes seleccionar \"none\" en el asistente o pasar el flag `--auth none`."
        ],
        "tags": [
          "módulos",
          "seguridad",
          "arquitectura"
        ]
      },
      {
        "anchorId": "database-migrations",
        "title": "¿Cómo se gestionan las migraciones de base de datos con Drizzle o Prisma?",
        "body": [
          "En proyectos monorepo, los esquemas de base de datos residen en el paquete compartido `packages/db`. Koko incluye scripts npm/pnpm preconfigurados para facilitar el flujo:",
          "• Drizzle ORM: Ejecuta `pnpm --filter @repo/db db:generate` para crear archivos de migración SQL basados en tus esquemas TypeScript y `pnpm --filter @repo/db db:migrate` (o `db:push`) para aplicarlos a la base de datos.",
          "• Prisma: Ejecuta `pnpm --filter @repo/db db:migrate` para correr migraciones automáticas o `pnpm --filter @repo/db db:studio` para abrir el explorador visual de datos."
        ],
        "tags": [
          "bases de datos",
          "drizzle",
          "prisma",
          "arquitectura"
        ]
      },
      {
        "anchorId": "polyglot-support",
        "title": "¿Cómo funciona la integración de frontends TypeScript con backends en Go o Python?",
        "body": [
          "Koko organiza la estructura en un monorepo limpio con `apps/web` (Next.js o React Vite) y `apps/api` (Go Chi o Python FastAPI).",
          "El backend incluye configuración CORS automática con variables de entorno para apuntar al puerto del frontend, esquemas de serialización JSON estrictos (vía Pydantic v2 en Python o structs tipados en Go) y scripts unificados en la raíz para levantar ambos servicios concurrentemente."
        ],
        "tags": [
          "go",
          "python",
          "fastapi",
          "arquitectura"
        ]
      },
      {
        "anchorId": "package-managers",
        "title": "¿Por qué se recomienda pnpm sobre npm o bun en arquitecturas monorepo?",
        "body": [
          "pnpm utiliza un almacén de contenido direccionable (content-addressable store) mediante enlaces duros (hard links), lo que ahorra gigabytes de espacio en disco y elimina problemas de dependencias fantasma (phantom dependencies).",
          "Sin embargo, Koko también soporta plenamente bun para instalaciones ultrarrápidas y npm tradicional para máxima compatibilidad con entornos empresariales heredados."
        ],
        "tags": [
          "cli",
          "rendimiento",
          "paquetes"
        ]
      },
      {
        "anchorId": "docker-compose-default",
        "title": "¿Es obligatorio usar Docker con Koko?",
        "body": [
          "No es obligatorio. Si prefieres utilizar una base de datos alojada en la nube (como Supabase, Neon o MongoDB Atlas), puedes seleccionar la opción de Docker como `false` en los flags o desactivar los addons en la configuración manual."
        ],
        "tags": [
          "docker",
          "bases de datos",
          "infraestructura"
        ]
      },
      {
        "anchorId": "deployment-options",
        "title": "¿Cómo se despliegan a producción los proyectos generados por Koko?",
        "body": [
          "Los proyectos generados siguen estándares abiertos sin dependencias propietarias o vendor lock-in. Puedes desplegar el frontend en plataformas como Vercel, Netlify o Cloudflare Pages simplemente conectando tu repositorio de Git.",
          "Para backends y bases de datos, los proyectos incluyen Dockerfiles optimizados con compilación multi-etapa (multi-stage builds) listos para desplegar en Railway, Fly.io, Render, AWS ECS o cualquier VPS mediante Docker Compose."
        ],
        "tags": [
          "infraestructura",
          "docker",
          "ci/cd"
        ]
      },
      {
        "anchorId": "ui-addons",
        "title": "¿Cómo se integran librerías de UI como shadcn/ui, Lucide y Motion?",
        "body": [
          "Al seleccionar addons de UI en el CLI o en el Stack Builder, Koko configura Tailwind CSS v4, fuentes tipográficas optimizadas, utilidades de clases (clsx, tailwind-merge) y componentes base accesibles de shadcn/ui en `components/ui`.",
          "También incluye la librería de iconos Lucide (@lucide/svelte o lucide-react) y animaciones fluidas con Motion listas para usar con tipado estricto."
        ],
        "tags": [
          "plantillas",
          "personalización",
          "frontend"
        ]
      },
      {
        "anchorId": "api-layers",
        "title": "¿Qué ventajas ofrece tRPC u oRPC frente a una API REST tradicional?",
        "body": [
          "tRPC y oRPC proporcionan tipado de extremo a extremo (end-to-end type safety) entre tu frontend y backend sin necesidad de compilar o generar esquemas OpenAPI intermedios.",
          "Si modificas un procedimiento o tipo de datos en el servidor, TypeScript mostrará errores de compilación instantáneos en el cliente frontend antes de llegar a producción, eliminando desajustes de contratos de API."
        ],
        "tags": [
          "arquitectura",
          "módulos",
          "api"
        ]
      },
      {
        "anchorId": "extend-after-creation",
        "title": "¿Puedo añadir nuevos módulos o cambiar de base de datos tras inicializar el proyecto?",
        "body": [
          "¡Sí! La arquitectura generada por Koko es completamente modular y desacoplada. Puedes añadir nuevas aplicaciones a `apps/`, nuevos paquetes a `packages/`, o migrar de PostgreSQL a MongoDB cambiando el cliente en `packages/db`.",
          "Tras realizar cambios, puedes ejecutar `koko doctor --fix` para que Koko actualice automáticamente el archivo `koko.config.json` y verifique la integridad de las nuevas dependencias."
        ],
        "tags": [
          "personalización",
          "configuración",
          "general"
        ]
      },
      {
        "anchorId": "compatibility-safeguards",
        "title": "¿Por qué el CLI impide combinar ciertas tecnologías (ej. React SPA + ORM directo)?",
        "body": [
          "Para garantizar la seguridad y viabilidad de tus proyectos. Una aplicación Single Page Application (SPA) ejecutada en el navegador no debe contener credenciales secretas de base de datos ni conectarse directamente a PostgreSQL o MongoDB.",
          "El motor internal/compatibility de Koko previene estos errores arquitectónicos en tiempo de diseño y te sugiere alternativas como incorporar una API backend (Express, Hono, FastAPI, Go) o migrar a un framework fullstack (Next.js, Nuxt)."
        ],
        "tags": [
          "arquitectura",
          "seguridad",
          "cli"
        ]
      },
      {
        "anchorId": "ci-cd-workflows",
        "title": "¿Qué comprobaciones automáticas realiza el workflow de GitHub Actions generado?",
        "body": [
          "El archivo `.github/workflows/ci.yml` generado por Koko ejecuta tres fases críticas en cada Pull Request y push a main:",
          "• 1. Type-checking estricto con `tsc --noEmit` en todos los paquetes del monorepo.",
          "• 2. Linting y formateo con Biome o ESLint + Prettier para garantizar consistencia de código.",
          "• 3. Compilación de prueba (`turbo build` o `npm run build`) y ejecución de suites de tests unitarios."
        ],
        "tags": [
          "ci/cd",
          "infraestructura",
          "rendimiento"
        ]
      },
      {
        "anchorId": "is-free",
        "title": "¿Es Koko de código abierto y gratuito para uso comercial?",
        "body": [
          "Sí, Koko es un proyecto 100% de código abierto bajo la licencia MIT. Puedes usarlo de forma totalmente gratuita para proyectos personales, de código abierto o productos comerciales en producción."
        ],
        "tags": [
          "general",
          "licencia",
          "comercial"
        ]
      },
      {
        "anchorId": "supported-os",
        "title": "¿Qué sistemas operativos son compatibles?",
        "body": [
          "Koko es totalmente multiplataforma y ha sido probado exhaustivamente en Windows (PowerShell, CMD y WSL2), macOS (arquitecturas Apple Silicon M1/M2/M3 y x86_64 Intel) y todas las distribuciones principales de Linux."
        ],
        "tags": [
          "general",
          "sistemas operativos",
          "compatibilidad"
        ]
      },
      {
        "anchorId": "koko-add-workflow",
        "title": "¿Cómo funciona \"koko add\" para inyectar servicios en proyectos existentes?",
        "body": [
          "A partir de la versión v2.0, Koko incluye el subcomando `koko add <servicio|addon>`. Si iniciaste un proyecto sin pagos o email y más adelante necesitas Stripe, Resend o componentes de shadcn/ui, no necesitas configurar paquetes ni variables a mano.",
          "Al ejecutar `koko add stripe`, Koko actualiza atómicamente el manifiesto `koko.config.json`, inyecta los paquetes npm en el workspace correspondiente, añade las variables de entorno a `.env` y copia los archivos de plantilla necesarios."
        ],
        "tags": [
          "cli",
          "módulos",
          "personalización",
          "configuración"
        ]
      },
      {
        "anchorId": "universal-auto-wiring",
        "title": "¿Qué es el Universal Auto-Wiring de plantillas en Go?",
        "body": [
          "Koko v2.0 introduce helpers semánticos condicionales en su motor `text/template` con delimitadores `[[` y `]]` (`hasAuth`, `hasPayment`, `hasEmail`, `isAPI`, `isORM`).",
          "Esto garantiza que los archivos generados solo importen y envuelvan en proveedores (ej. TRPCReactProvider, Stripe, AuthClient) los servicios reales que seleccionaste, eliminando imports rotos y código huérfano."
        ],
        "tags": [
          "go",
          "plantillas",
          "arquitectura"
        ]
      },
      {
        "anchorId": "decoupled-saas-services",
        "title": "¿Por qué Pagos (Stripe/Polar) y Email (Resend/Brevo) están desacoplados?",
        "body": [
          "A diferencia de addons de UI como lucide o motion que son multi-select, los servicios SaaS de pagos y correo transaccional requieren clientes dedicados y endpoints de webhooks con arquitecturas de selección única.",
          "En Koko v2.0 cuentan con pasos dedicados en el asistente interactivo y flags directos en CLI (`--payments stripe` y `--email resend`)."
        ],
        "tags": [
          "arquitectura",
          "módulos",
          "saas"
        ]
      },
      {
        "anchorId": "crypto-secrets-env",
        "title": "¿Cómo genera Koko secretos criptográficos seguros en el .env?",
        "body": [
          "Koko CLI utiliza el paquete nativo `crypto/rand` de Go para generar cadenas Base64 URL-safe de 32 bytes con entropía criptográfica real.",
          "Claves como `BETTER_AUTH_SECRET`, `NEXTAUTH_SECRET` o `JWT_SECRET` ya no usan textos genéricos de ejemplo, protegiendo tus sesiones y tokens desde el primer segundo sin pasos manuales."
        ],
        "tags": [
          "seguridad",
          "devops",
          "configuración"
        ]
      }
    ]
  }
];

export default esDocsData;

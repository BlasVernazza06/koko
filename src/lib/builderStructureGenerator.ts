export interface StructureNode {
  type: string;
  name: string;
  depth?: number;
  highlight?: string;
}

export interface StructureGeneratorOptions {
  projectName?: string;
  withTurborepo: boolean;
  selectedPackageManager: string;
  withDocker: boolean;
  withCi: boolean;
  withLinter: boolean;
  withTesting?: boolean;
  selectedTesting?: string;
  selectedFront: string;
  selectedNativeFront?: string;
  selectedBack: string;
  selectedDb: string;
  selectedOrm: string;
  selectedAuth: string;
  selectedTools: string;
  selectedPayments: string;
  selectedEmail: string;
}

export function generateStructurePreview(options: StructureGeneratorOptions): StructureNode[] {
  const {
    projectName,
    withTurborepo,
    selectedPackageManager,
    withDocker,
    withCi,
    withLinter,
    withTesting,
    selectedTesting,
    selectedFront,
    selectedNativeFront = 'none',
    selectedBack,
    selectedDb,
    selectedOrm,
    selectedAuth,
    selectedTools,
    selectedPayments,
    selectedEmail
  } = options;

  const testRootConfig: Record<string, string> = {
    vitest: 'vitest.config.ts',
    playwright: 'playwright.config.ts',
    jest: 'jest.config.ts',
    cypress: 'cypress.config.ts',
    pytest: 'pytest.ini'
  };
  const testingFramework = (selectedTesting && selectedTesting !== 'none')
    ? selectedTesting
    : (withTesting ? 'vitest' : null);

  const hasValidator = selectedTools.split(',').includes('zod') || selectedTools.split(',').includes('valibot');
  const tree: StructureNode[] = [
    { type: 'dir', depth: 0, name: `${projectName || 'my-koko-app'}/` }
  ];

  if (withTurborepo) {
    tree.push({ type: 'file', depth: 1, name: 'turbo.json', highlight: 'text-brand-primary font-bold' });
    tree.push({ type: 'file', depth: 1, name: 'package.json' });
    tree.push({ type: 'file', depth: 1, name: selectedPackageManager === 'pnpm' ? 'pnpm-workspace.yaml' : 'package-lock.json' });
    tree.push({ type: 'file', depth: 1, name: 'koko.config.json', highlight: 'text-brand-primary font-bold' });

    if (withDocker) {
      tree.push({ type: 'file', depth: 1, name: 'docker-compose.yml', highlight: 'text-brand-primary' });
    }
    if (withCi) {
      tree.push({ type: 'dir', depth: 1, name: '.github/' });
      tree.push({ type: 'dir', depth: 2, name: 'workflows/' });
      tree.push({ type: 'file', depth: 3, name: 'ci.yml' });
    }
    if (withLinter) {
      tree.push({ type: 'file', depth: 1, name: 'biome.json', highlight: 'text-brand-secondary' });
    }
    if (testingFramework && testRootConfig[testingFramework]) {
      tree.push({ type: 'file', depth: 1, name: testRootConfig[testingFramework] });
    }

    // ================= apps/ =================
    tree.push({ type: 'dir', depth: 1, name: 'apps/' });

    // Web Frontend
    if (selectedFront !== 'none') {
      tree.push({ type: 'dir', depth: 2, name: `web/ [${selectedFront}]` });
      tree.push({ type: 'file', depth: 3, name: 'package.json' });
      tree.push({ type: 'file', depth: 3, name: 'tsconfig.json' });

      if (selectedFront === 'next') {
        tree.push({ type: 'file', depth: 3, name: 'next.config.ts' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'dir', depth: 4, name: 'app/' });
        tree.push({ type: 'file', depth: 5, name: 'layout.tsx', highlight: 'text-brand-secondary' });
        tree.push({ type: 'file', depth: 5, name: 'page.tsx', highlight: 'text-brand-primary' });
        tree.push({ type: 'file', depth: 5, name: 'globals.css' });
        if (selectedBack === 'self') {
          tree.push({ type: 'dir', depth: 5, name: 'api/health/' });
          tree.push({ type: 'file', depth: 6, name: 'route.ts' });
        }
        tree.push({ type: 'dir', depth: 4, name: 'components/' });
        if (selectedTools.includes('shadcn')) {
          tree.push({ type: 'file', depth: 5, name: 'ui/button.tsx' });
        }
        tree.push({ type: 'file', depth: 5, name: 'Navbar.tsx' });
      } else if (selectedFront === 'tanstack-start') {
        tree.push({ type: 'file', depth: 3, name: 'app.config.ts' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'dir', depth: 4, name: 'routes/' });
        tree.push({ type: 'file', depth: 5, name: '__root.tsx', highlight: 'text-brand-secondary' });
        tree.push({ type: 'file', depth: 5, name: 'index.tsx', highlight: 'text-brand-primary' });
        if (selectedBack === 'self') {
          tree.push({ type: 'file', depth: 5, name: 'api.health.ts' });
        }
        tree.push({ type: 'dir', depth: 4, name: 'components/' });
      } else if (selectedFront === 'tanstack-router' || selectedFront === 'react-router') {
        tree.push({ type: 'file', depth: 3, name: 'vite.config.ts' });
        tree.push({ type: 'file', depth: 3, name: 'index.html' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'main.tsx' });
        tree.push({ type: 'file', depth: 4, name: 'App.tsx', highlight: 'text-brand-primary' });
        tree.push({ type: 'file', depth: 4, name: 'App.css' });
        tree.push({ type: 'dir', depth: 4, name: 'components/' });
        tree.push({ type: 'file', depth: 5, name: 'Header.tsx' });
      } else if (selectedFront === 'svelte') {
        if (selectedBack === 'self') {
          tree.push({ type: 'file', depth: 3, name: 'svelte.config.js' });
          tree.push({ type: 'dir', depth: 3, name: 'src/' });
          tree.push({ type: 'dir', depth: 4, name: 'routes/' });
          tree.push({ type: 'file', depth: 5, name: '+layout.svelte' });
          tree.push({ type: 'file', depth: 5, name: '+page.svelte', highlight: 'text-brand-primary' });
          tree.push({ type: 'dir', depth: 5, name: 'api/health/' });
          tree.push({ type: 'file', depth: 6, name: '+server.ts' });
          tree.push({ type: 'file', depth: 4, name: 'app.html' });
        } else {
          tree.push({ type: 'file', depth: 3, name: 'vite.config.ts' });
          tree.push({ type: 'dir', depth: 3, name: 'src/' });
          tree.push({ type: 'file', depth: 4, name: 'main.ts' });
          tree.push({ type: 'file', depth: 4, name: 'App.svelte', highlight: 'text-brand-primary' });
        }
      } else if (selectedFront === 'nuxt') {
        tree.push({ type: 'file', depth: 3, name: 'nuxt.config.ts' });
        tree.push({ type: 'file', depth: 3, name: 'app.vue', highlight: 'text-brand-primary' });
        tree.push({ type: 'dir', depth: 3, name: 'pages/' });
        tree.push({ type: 'file', depth: 4, name: 'index.vue' });
        if (selectedBack === 'self') {
          tree.push({ type: 'dir', depth: 3, name: 'server/api/' });
          tree.push({ type: 'file', depth: 4, name: 'health.ts' });
        }
      } else if (selectedFront === 'astro') {
        tree.push({ type: 'file', depth: 3, name: 'astro.config.mjs' });
        tree.push({ type: 'dir', depth: 3, name: 'src/pages/' });
        tree.push({ type: 'file', depth: 4, name: 'index.astro', highlight: 'text-brand-primary' });
        if (selectedBack === 'self') {
          tree.push({ type: 'file', depth: 4, name: 'api/health.ts' });
        }
      } else if (selectedFront === 'angular') {
        tree.push({ type: 'file', depth: 3, name: 'angular.json' });
        tree.push({ type: 'dir', depth: 3, name: 'src/app/' });
        tree.push({ type: 'file', depth: 4, name: 'app.component.ts', highlight: 'text-brand-primary' });
      }

      if (testingFramework === 'playwright' || testingFramework === 'cypress') {
        tree.push({ type: 'dir', depth: 3, name: 'tests/e2e/' });
        tree.push({ type: 'file', depth: 4, name: 'example.spec.ts' });
      } else if (testingFramework === 'vitest' || testingFramework === 'jest') {
        tree.push({ type: 'dir', depth: 3, name: 'tests/' });
        tree.push({ type: 'file', depth: 4, name: 'index.test.ts' });
      }
    }

    // Native Mobile Client
    if (selectedNativeFront && selectedNativeFront !== 'none') {
      tree.push({ type: 'dir', depth: 2, name: `mobile/ [${selectedNativeFront}]` });
      tree.push({ type: 'file', depth: 3, name: 'package.json' });
      tree.push({ type: 'file', depth: 3, name: 'app.json' });
      tree.push({ type: 'file', depth: 3, name: 'tsconfig.json' });
      tree.push({ type: 'dir', depth: 3, name: 'app/' });
      tree.push({ type: 'file', depth: 4, name: '_layout.tsx', highlight: 'text-brand-secondary' });
      tree.push({ type: 'file', depth: 4, name: 'index.tsx', highlight: 'text-brand-primary' });
      tree.push({ type: 'dir', depth: 3, name: 'components/' });
      tree.push({ type: 'file', depth: 4, name: 'ScreenView.tsx' });
    }

    // Backend API Service (dedicated servers only)
    if (selectedBack !== 'none' && selectedBack !== 'self') {
      let bname = selectedBack;
      if (selectedBack === 'go') bname = 'go-fiber';
      if (selectedBack === 'spring') bname = 'spring-boot';
      if (selectedBack === 'fastapi') bname = 'fastapi';
      if (selectedBack === 'nestjs') bname = 'nestjs';

      tree.push({ type: 'dir', depth: 2, name: `api/ [${bname}]` });

      if (selectedBack === 'spring') {
        tree.push({ type: 'file', depth: 3, name: 'pom.xml', highlight: 'text-brand-secondary font-bold' });
        tree.push({ type: 'dir', depth: 3, name: 'src/main/java/com/koko/api/' });
        tree.push({ type: 'file', depth: 4, name: 'Application.java', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'file', depth: 4, name: 'controller/ApiController.java' });
        tree.push({ type: 'file', depth: 4, name: 'service/UserService.java' });
        tree.push({ type: 'file', depth: 4, name: 'model/User.java' });
        tree.push({ type: 'dir', depth: 3, name: 'src/main/resources/' });
        tree.push({ type: 'file', depth: 4, name: 'application.yml' });
      } else if (selectedBack === 'go') {
        tree.push({ type: 'file', depth: 3, name: 'go.mod', highlight: 'text-brand-secondary font-bold' });
        tree.push({ type: 'file', depth: 3, name: 'go.sum' });
        tree.push({ type: 'dir', depth: 3, name: 'cmd/api/' });
        tree.push({ type: 'file', depth: 4, name: 'main.go', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'dir', depth: 3, name: 'pkg/handlers/' });
        tree.push({ type: 'file', depth: 4, name: 'routes.go' });
        tree.push({ type: 'file', depth: 4, name: 'middleware.go' });
      } else if (selectedBack === 'fastapi') {
        tree.push({ type: 'file', depth: 3, name: 'requirements.txt', highlight: 'text-brand-secondary' });
        tree.push({ type: 'file', depth: 3, name: 'main.py', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'dir', depth: 3, name: 'routers/' });
        tree.push({ type: 'file', depth: 4, name: 'users.py' });
        tree.push({ type: 'file', depth: 4, name: 'health.py' });
        tree.push({ type: 'dir', depth: 3, name: 'core/' });
        tree.push({ type: 'file', depth: 4, name: 'config.py' });
        if (testingFramework === 'pytest') {
          tree.push({ type: 'dir', depth: 3, name: 'tests/' });
          tree.push({ type: 'file', depth: 4, name: 'test_main.py' });
        }
      } else if (selectedBack === 'nestjs') {
        tree.push({ type: 'file', depth: 3, name: 'package.json' });
        tree.push({ type: 'file', depth: 3, name: 'tsconfig.json' });
        tree.push({ type: 'file', depth: 3, name: 'nest-cli.json' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'main.ts', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'file', depth: 4, name: 'app.module.ts' });
        tree.push({ type: 'file', depth: 4, name: 'app.controller.ts' });
        tree.push({ type: 'file', depth: 4, name: 'app.service.ts' });
      } else if (selectedBack === 'express' || selectedBack === 'node') {
        tree.push({ type: 'file', depth: 3, name: 'package.json' });
        tree.push({ type: 'file', depth: 3, name: 'tsconfig.json' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'index.ts', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'dir', depth: 4, name: 'routes/' });
        tree.push({ type: 'file', depth: 5, name: 'api.ts' });
        tree.push({ type: 'dir', depth: 4, name: 'middleware/' });
        tree.push({ type: 'file', depth: 5, name: 'auth.ts' });
      } else if (selectedBack === 'hono') {
        tree.push({ type: 'file', depth: 3, name: 'package.json' });
        tree.push({ type: 'file', depth: 3, name: 'tsconfig.json' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'index.ts', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'file', depth: 4, name: 'routes.ts' });
      } else if (selectedBack === 'fastify') {
        tree.push({ type: 'file', depth: 3, name: 'package.json' });
        tree.push({ type: 'file', depth: 3, name: 'tsconfig.json' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'server.ts', highlight: 'text-brand-primary font-bold' });
      } else if (selectedBack === 'elysia') {
        tree.push({ type: 'file', depth: 3, name: 'package.json' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'index.ts', highlight: 'text-brand-primary font-bold' });
      } else if (selectedBack === 'convex') {
        tree.push({ type: 'dir', depth: 3, name: 'convex/' });
        tree.push({ type: 'file', depth: 4, name: 'schema.ts', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'file', depth: 4, name: 'users.ts' });
      }

      if (selectedFront === 'none' && !['go', 'spring', 'fastapi'].includes(selectedBack)) {
        if (testingFramework === 'vitest' || testingFramework === 'jest') {
          tree.push({ type: 'dir', depth: 3, name: 'tests/' });
          tree.push({ type: 'file', depth: 4, name: 'api.test.ts' });
        }
      }
    }

    // ================= packages/ =================
    tree.push({ type: 'dir', depth: 1, name: 'packages/' });

    // Database Package
    if (selectedDb !== 'none' || selectedOrm !== 'none') {
      tree.push({ type: 'dir', depth: 2, name: 'db/' });
      tree.push({ type: 'file', depth: 3, name: 'package.json' });
      tree.push({ type: 'file', depth: 3, name: 'tsconfig.json' });

      if (selectedOrm === 'drizzle') {
        tree.push({ type: 'file', depth: 3, name: 'drizzle.config.ts', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'schema.ts', highlight: 'text-brand-secondary font-bold' });
        tree.push({ type: 'file', depth: 4, name: 'client.ts' });
        tree.push({ type: 'dir', depth: 4, name: 'migrations/' });
        tree.push({ type: 'file', depth: 5, name: '0001_initial.sql' });
      } else if (selectedOrm === 'prisma') {
        tree.push({ type: 'dir', depth: 3, name: 'prisma/' });
        tree.push({ type: 'file', depth: 4, name: 'schema.prisma', highlight: 'text-brand-secondary font-bold' });
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'client.ts' });
        tree.push({ type: 'file', depth: 4, name: 'index.ts' });
      } else if (selectedOrm === 'mongoose' || selectedDb === 'mongodb') {
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'models/user.model.ts', highlight: 'text-brand-secondary font-bold' });
        tree.push({ type: 'file', depth: 4, name: 'connection.ts' });
      } else {
        tree.push({ type: 'dir', depth: 3, name: 'src/' });
        tree.push({ type: 'file', depth: 4, name: 'schema.sql', highlight: 'text-brand-secondary' });
        tree.push({ type: 'file', depth: 4, name: 'pool.ts' });
      }
    }

    // Auth Package
    if (selectedAuth !== 'none') {
      tree.push({ type: 'dir', depth: 2, name: 'auth/' });
      tree.push({ type: 'file', depth: 3, name: 'package.json' });
      tree.push({ type: 'file', depth: 3, name: 'tsconfig.json' });
      tree.push({ type: 'dir', depth: 3, name: 'src/' });

      if (selectedAuth === 'better-auth') {
        tree.push({ type: 'file', depth: 4, name: 'auth.ts', highlight: 'text-emerald-700 dark:text-emerald-400 font-bold' });
        tree.push({ type: 'file', depth: 4, name: 'client.ts' });
      } else if (selectedAuth === 'clerk') {
        tree.push({ type: 'file', depth: 4, name: 'clerk.config.ts', highlight: 'text-emerald-700 dark:text-emerald-400 font-bold' });
      } else if (selectedAuth === 'authjs') {
        tree.push({ type: 'file', depth: 4, name: 'auth.config.ts', highlight: 'text-emerald-700 dark:text-emerald-400 font-bold' });
      } else if (selectedAuth === 'supabase') {
        tree.push({ type: 'file', depth: 4, name: 'supabase.client.ts', highlight: 'text-emerald-700 dark:text-emerald-400 font-bold' });
      }
    }

    // Validator Package
    if (hasValidator) {
      tree.push({ type: 'dir', depth: 2, name: 'validator/' });
      tree.push({ type: 'file', depth: 3, name: 'package.json' });
      tree.push({ type: 'file', depth: 3, name: 'tsconfig.json' });
      tree.push({ type: 'dir', depth: 3, name: 'src/' });

      if (selectedTools.includes('zod')) {
        tree.push({ type: 'file', depth: 4, name: 'schemas/user.schema.ts', highlight: 'text-brand-secondary font-bold' });
      }
      if (selectedTools.includes('valibot')) {
        tree.push({ type: 'file', depth: 4, name: 'schemas/user.valibot.ts', highlight: 'text-brand-secondary font-bold' });
      }
      tree.push({ type: 'file', depth: 4, name: 'index.ts' });
    }

    // Payments Package
    if (selectedPayments !== 'none') {
      tree.push({ type: 'dir', depth: 2, name: 'payments/' });
      tree.push({ type: 'file', depth: 3, name: 'package.json' });
      tree.push({ type: 'dir', depth: 3, name: 'src/' });
      if (selectedPayments === 'stripe') {
        tree.push({ type: 'file', depth: 4, name: 'stripe.ts', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'file', depth: 4, name: 'webhooks.ts' });
      } else if (selectedPayments === 'polar') {
        tree.push({ type: 'file', depth: 4, name: 'polar.ts', highlight: 'text-brand-primary font-bold' });
      }
    }

    // Email Package
    if (selectedEmail !== 'none') {
      tree.push({ type: 'dir', depth: 2, name: 'email/' });
      tree.push({ type: 'file', depth: 3, name: 'package.json' });
      tree.push({ type: 'dir', depth: 3, name: 'src/' });
      if (selectedEmail === 'brevo') {
        tree.push({ type: 'file', depth: 4, name: 'brevo.ts', highlight: 'text-brand-primary font-bold' });
      } else {
        tree.push({ type: 'file', depth: 4, name: 'resend.ts', highlight: 'text-brand-primary font-bold' });
      }
      tree.push({ type: 'file', depth: 4, name: 'templates/welcome.tsx' });
    }

    // Shared Config Package
    tree.push({ type: 'dir', depth: 2, name: 'config/' });
    tree.push({ type: 'file', depth: 3, name: 'tsconfig.base.json' });
    tree.push({ type: 'file', depth: 3, name: 'biome.json', highlight: 'text-brand-secondary' });

  } else {
    // Standalone Structure (Single package repo)
    tree.push({ type: 'file', depth: 1, name: 'package.json' });
    tree.push({ type: 'file', depth: 1, name: 'tsconfig.json' });
    tree.push({ type: 'file', depth: 1, name: 'koko.config.json', highlight: 'text-brand-primary font-bold' });

    if (withDocker) {
      tree.push({ type: 'file', depth: 1, name: 'docker-compose.yml', highlight: 'text-brand-primary' });
    }
    if (withLinter) {
      tree.push({ type: 'file', depth: 1, name: 'biome.json', highlight: 'text-brand-secondary' });
    }
    if (testingFramework && testRootConfig[testingFramework]) {
      tree.push({ type: 'file', depth: 1, name: testRootConfig[testingFramework] });
    }

    if (testingFramework === 'playwright' || testingFramework === 'cypress') {
      tree.push({ type: 'dir', depth: 1, name: 'tests/e2e/' });
      tree.push({ type: 'file', depth: 2, name: 'example.spec.ts' });
    } else if (testingFramework === 'vitest' || testingFramework === 'jest') {
      tree.push({ type: 'dir', depth: 1, name: 'tests/' });
      tree.push({ type: 'file', depth: 2, name: 'index.test.ts' });
    } else if (testingFramework === 'pytest') {
      tree.push({ type: 'dir', depth: 1, name: 'tests/' });
      tree.push({ type: 'file', depth: 2, name: 'test_main.py' });
    }

    tree.push({ type: 'dir', depth: 1, name: 'src/' });

    if (selectedFront !== 'none') {
      tree.push({ type: 'dir', depth: 2, name: 'components/' });
      tree.push({ type: 'file', depth: 3, name: 'Navbar.tsx' });
      tree.push({ type: 'file', depth: 3, name: 'Hero.tsx' });
    }

    if (selectedBack !== 'none') {
      tree.push({ type: 'dir', depth: 2, name: 'routes/' });
      tree.push({ type: 'file', depth: 3, name: 'api.ts' });
    }

    if (selectedDb !== 'none') {
      if (selectedOrm === 'drizzle') {
        tree.push({ type: 'file', depth: 1, name: 'drizzle.config.ts', highlight: 'text-brand-primary font-bold' });
        tree.push({ type: 'dir', depth: 2, name: 'db/' });
        tree.push({ type: 'file', depth: 3, name: 'schema.ts', highlight: 'text-brand-secondary font-bold' });
        tree.push({ type: 'file', depth: 3, name: 'client.ts' });
      } else if (selectedOrm === 'prisma') {
        tree.push({ type: 'dir', depth: 1, name: 'prisma/' });
        tree.push({ type: 'file', depth: 2, name: 'schema.prisma', highlight: 'text-brand-secondary font-bold' });
      } else if (selectedOrm === 'mongoose' || selectedDb === 'mongodb') {
        tree.push({ type: 'dir', depth: 2, name: 'models/' });
        tree.push({ type: 'file', depth: 3, name: 'user.model.ts', highlight: 'text-brand-secondary' });
      }
    }

    if (selectedAuth !== 'none') {
      tree.push({ type: 'file', depth: 2, name: `lib/auth.${selectedAuth === 'supabase' ? 'js' : 'ts'}`, highlight: 'text-emerald-700 dark:text-emerald-400 font-bold' });
    }

    if (selectedEmail !== 'none') {
      tree.push({ type: 'file', depth: 2, name: `lib/${selectedEmail}.ts`, highlight: 'text-brand-primary font-bold' });
    }

    if (hasValidator) {
      tree.push({ type: 'file', depth: 2, name: 'schemas/user.schema.ts', highlight: 'text-brand-secondary' });
    }
  }

  return tree;
}

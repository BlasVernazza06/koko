export interface BuilderStackState {
  selectedFront: string;
  selectedNativeFront?: string;
  selectedBack: string;
  selectedOrm: string;
  selectedApi: string;
  selectedPackageManager?: string;
  selectedTools: string;
  selectedPayments: string;
  selectedDb: string;
  selectedAuth: string;
  selectedEmail: string;
  selectedTesting?: string;
}

export const FULLSTACK_FRONTENDS = ['next', 'tanstack-start', 'nuxt', 'svelte', 'astro'];

export function isOptionDisabled(
  layerKey: string,
  optionId: string,
  state: BuilderStackState
): boolean {
  const { selectedFront, selectedBack, selectedOrm, selectedApi, selectedDb, selectedAuth } = state;
  const isNonJs = ['go', 'fastapi', 'spring'].includes(selectedBack);

  if (layerKey === 'frontend') {
    if (selectedBack === 'self' && !FULLSTACK_FRONTENDS.includes(optionId)) return true;
    if (selectedBack === 'self' && selectedAuth === 'clerk' && !['next', 'tanstack-start'].includes(optionId)) return true;
    if (selectedApi === 'trpc' && ['nuxt', 'svelte', 'astro', 'angular'].includes(optionId)) return true;
    if (selectedAuth === 'clerk' && ['nuxt', 'svelte', 'astro', 'angular'].includes(optionId)) return true;
  }

  if (layerKey === 'backend') {
    if (optionId === 'self') {
      if (!FULLSTACK_FRONTENDS.includes(selectedFront)) return true;
      if (selectedAuth === 'clerk' && !['next', 'tanstack-start'].includes(selectedFront)) return true;
    }
  }

  if (layerKey === 'orm') {
    if (selectedBack === 'none' && optionId !== 'none') return true;
    if (selectedDb === 'none' && optionId !== 'none') return true;
    if (optionId === 'mongoose' && selectedDb !== 'mongodb') return true;
    if (optionId === 'drizzle' && selectedDb === 'mongodb') return true;
  }

  if (layerKey === 'db') {
    if (selectedBack === 'none' && optionId !== 'none') return true;
    if (selectedOrm === 'mongoose' && optionId !== 'mongodb') return true;
    if (selectedOrm === 'drizzle' && optionId === 'mongodb') return true;
  }

  if (layerKey === 'api') {
    if (selectedBack === 'none' && optionId !== 'none') return true;
    if (isNonJs && optionId !== 'none') return true;
    if (optionId === 'trpc' && ['nuxt', 'svelte', 'astro', 'angular'].includes(selectedFront)) return true;
  }

  if (layerKey === 'auth') {
    if (selectedBack === 'none' && optionId !== 'none') return true;
    if (optionId === 'clerk') {
      if (['nuxt', 'svelte', 'astro', 'angular'].includes(selectedFront)) return true;
      if (selectedBack === 'self' && !['next', 'tanstack-start'].includes(selectedFront)) return true;
    }
  }

  if (layerKey === 'payments') {
    if (selectedBack === 'none' && optionId !== 'none') return true;
    if (selectedAuth === 'none' && optionId !== 'none') return true;
    if (optionId === 'polar' && selectedAuth !== 'better-auth') return true;
  }

  if (layerKey === 'email') {
    if (selectedBack === 'none' && optionId !== 'none') return true;
  }

  if (layerKey === 'tools') {
    if (optionId === 'shadcn' && selectedFront === 'none') return true;
  }

  if (layerKey === 'testing') {
    if (optionId === 'pytest') {
      if (selectedBack !== 'fastapi') return true;
    }
    if (['playwright', 'jest', 'vitest', 'cypress'].includes(optionId)) {
      const hasJsFrontend = selectedFront !== 'none' || (Boolean(state.selectedNativeFront) && state.selectedNativeFront !== 'none');
      const hasJsBackend = !['go', 'fastapi', 'spring', 'none'].includes(selectedBack);
      if (!hasJsFrontend && !hasJsBackend) return true;
    }
  }

  return false;
}

export function getDisabledReason(
  layerKey: string,
  optionId: string,
  state: BuilderStackState,
  lang: string = 'es'
): string {
  const isEs = lang === 'es';
  const { selectedFront, selectedBack, selectedOrm, selectedApi, selectedDb, selectedAuth } = state;
  const isNonJs = ['go', 'fastapi', 'spring'].includes(selectedBack);

  if (layerKey === 'frontend') {
    if (selectedBack === 'self' && !FULLSTACK_FRONTENDS.includes(optionId)) {
      return isEs ? 'El backend Monolítico (Self) requiere un framework fullstack' : 'Monolithic (Self) backend requires a fullstack framework';
    }
    if (selectedBack === 'self' && selectedAuth === 'clerk' && !['next', 'tanstack-start'].includes(optionId)) {
      return isEs ? 'Clerk en modo Self solo está soportado en Next.js y TanStack Start' : 'Clerk in Self mode is only supported in Next.js and TanStack Start';
    }
    if (selectedApi === 'trpc' && ['nuxt', 'svelte', 'astro', 'angular'].includes(optionId)) {
      return isEs ? 'tRPC requiere un frontend en el ecosistema React' : 'tRPC requires a React ecosystem frontend';
    }
    if (selectedAuth === 'clerk' && ['nuxt', 'svelte', 'astro', 'angular'].includes(optionId)) {
      return isEs ? 'Clerk requiere un frontend en el ecosistema React' : 'Clerk requires a React ecosystem frontend';
    }
  }

  if (layerKey === 'backend') {
    if (optionId === 'self') {
      if (!FULLSTACK_FRONTENDS.includes(selectedFront)) {
        return isEs ? 'El modo Self requiere un frontend fullstack (Next.js, TanStack Start, Nuxt, Svelte o Astro)' : 'Self mode requires a fullstack frontend (Next.js, TanStack Start, Nuxt, Svelte or Astro)';
      }
      if (selectedAuth === 'clerk' && !['next', 'tanstack-start'].includes(selectedFront)) {
        return isEs ? 'Clerk en modo Self requiere Next.js o TanStack Start' : 'Clerk in Self mode requires Next.js or TanStack Start';
      }
    }
  }

  if (layerKey === 'orm') {
    if (selectedBack === 'none' && optionId !== 'none') {
      return isEs ? 'Sin backend configurado' : 'No backend configured';
    }
    if (selectedDb === 'none' && optionId !== 'none') {
      return isEs ? 'Requiere una base de datos activa' : 'Requires an active database';
    }
    if (optionId === 'mongoose' && selectedDb !== 'mongodb') {
      return isEs ? 'Mongoose requiere base de datos MongoDB' : 'Mongoose requires MongoDB database';
    }
    if (optionId === 'drizzle' && selectedDb === 'mongodb') {
      return isEs ? 'Drizzle no soporta MongoDB (usa Postgres, MySQL o SQLite)' : 'Drizzle does not support MongoDB (use Postgres, MySQL or SQLite)';
    }
  }

  if (layerKey === 'db') {
    if (selectedBack === 'none' && optionId !== 'none') {
      return isEs ? 'Sin backend configurado' : 'No backend configured';
    }
    if (selectedOrm === 'mongoose' && optionId !== 'mongodb') {
      return isEs ? 'Mongoose solo es compatible con MongoDB' : 'Mongoose only works with MongoDB';
    }
    if (selectedOrm === 'drizzle' && optionId === 'mongodb') {
      return isEs ? 'Drizzle requiere una base de datos relacional SQL' : 'Drizzle requires a relational SQL database';
    }
  }

  if (layerKey === 'api') {
    if (selectedBack === 'none' && optionId !== 'none') {
      return isEs ? 'Sin backend configurado' : 'No backend configured';
    }
    if (isNonJs && optionId !== 'none') {
      return isEs ? 'Requiere un backend en TypeScript' : 'Requires a TypeScript backend';
    }
    if (optionId === 'trpc' && ['nuxt', 'svelte', 'astro', 'angular'].includes(selectedFront)) {
      return isEs ? 'tRPC requiere un frontend en el ecosistema React' : 'tRPC requires a React ecosystem frontend';
    }
  }

  if (layerKey === 'auth') {
    if (selectedBack === 'none' && optionId !== 'none') {
      return isEs ? 'Sin backend configurado' : 'No backend configured';
    }
    if (optionId === 'clerk') {
      if (['nuxt', 'svelte', 'astro', 'angular'].includes(selectedFront)) {
        return isEs ? 'Clerk requiere un frontend en el ecosistema React' : 'Clerk requires a React ecosystem frontend';
      }
      if (selectedBack === 'self' && !['next', 'tanstack-start'].includes(selectedFront)) {
        return isEs ? 'Clerk en modo Self requiere Next.js o TanStack Start' : 'Clerk in Self mode requires Next.js or TanStack Start';
      }
    }
  }

  if (layerKey === 'payments') {
    if (selectedBack === 'none' && optionId !== 'none') {
      return isEs ? 'Sin backend configurado' : 'No backend configured';
    }
    if (selectedAuth === 'none' && optionId !== 'none') {
      return isEs ? 'Requiere configurar autenticación' : 'Requires authentication configured';
    }
    if (optionId === 'polar' && selectedAuth !== 'better-auth') {
      return isEs ? 'Polar requiere autenticación con Better-Auth' : 'Polar requires Better-Auth authentication';
    }
  }

  if (layerKey === 'email') {
    if (selectedBack === 'none' && optionId !== 'none') {
      return isEs ? 'Sin backend configurado' : 'No backend configured';
    }
  }

  if (layerKey === 'tools') {
    if (optionId === 'shadcn' && selectedFront === 'none') {
      return isEs ? 'shadcn requiere un framework frontend' : 'shadcn requires a frontend framework';
    }
  }

  if (layerKey === 'testing') {
    if (optionId === 'pytest' && selectedBack !== 'fastapi') {
      return isEs
        ? 'Pytest requiere un backend en Python (FastAPI)'
        : 'Pytest requires a Python backend (FastAPI)';
    }
    if (['playwright', 'jest', 'vitest', 'cypress'].includes(optionId)) {
      const hasJsFrontend = selectedFront !== 'none' || (Boolean(state.selectedNativeFront) && state.selectedNativeFront !== 'none');
      const hasJsBackend = !['go', 'fastapi', 'spring', 'none'].includes(selectedBack);
      if (!hasJsFrontend && !hasJsBackend) {
        return isEs
          ? 'Requiere un entorno en JavaScript o TypeScript'
          : 'Requires a JavaScript or TypeScript environment';
      }
    }
  }

  return '';
}

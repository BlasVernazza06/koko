# Matriz de Compatibilidad y Reglas de Testing Frameworks

Este documento define las reglas de compatibilidad, validaciones cruzadas y destinos de scaffolding implementados para los nuevos frameworks de pruebas incorporados en el ecosistema **Koko** (CLI y Visual Builder).

---

## 1. Visión General de Frameworks Soportados

| Framework | Tipo de Prueba | Ecosistema Primario | Destino de Scaffold | Flag CLI |
| :--- | :--- | :--- | :--- | :--- |
| **`vitest`** | Unit / Integración | Node.js / TypeScript | `apps/web/` y/o `apps/api/` | `--testing vitest` |
| **`jest`** | Unit / Integración | Node.js / TypeScript | `apps/web/` y/o `apps/api/` | `--testing jest` |
| **`playwright`** | End-to-End (E2E) | Node.js / TypeScript (Navegador) | `apps/web/` | `--testing playwright` |
| **`cypress`** | End-to-End (E2E) | Node.js / TypeScript (Navegador) | `apps/web/` | `--testing cypress` |
| **`pytest`** | Unit / Integración / API | Python 3.11+ | `apps/api/` | `--testing pytest` |
| **`none`** | N/A | Todos los entornos | Ninguno | `--testing none` |

---

## 2. Matriz de Compatibilidad Stack vs Framework

| Frontend Seleccionado | Backend Seleccionado | `vitest` | `jest` | `playwright` | `cypress` | `pytest` |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Next.js / React / Nuxt / Svelte / Astro** | **Node.js (`express`, `hono`, `nestjs`)** | ✅ | ✅ | ✅ | ✅ | ❌ |
| **Next.js / Nuxt / Svelte / Astro** | **`self` (Fullstack Monolítico)** | ✅ | ✅ | ✅ | ✅ | ❌ |
| **Cualquier Frontend Web** | **`fastapi` (Python)** | ✅ *(Frontend)* | ✅ *(Frontend)* | ✅ | ✅ | ✅ *(Backend)* |
| **Cualquier Frontend Web** | **`go_chi` (Go) / `spring_boot` (Java)** | ✅ *(Frontend)* | ✅ *(Frontend)* | ✅ | ✅ | ❌ |
| **`none` (Sin Frontend / Solo API)** | **Node.js (`express`, `hono`, `nestjs`)** | ✅ *(Backend)* | ✅ *(Backend)* | ❌ *(Sin UI)* | ❌ *(Sin UI)* | ❌ |
| **`none` (Sin Frontend / Solo API)** | **`fastapi` (Python)** | ❌ | ❌ | ❌ | ❌ | ✅ |
| **`none` (Sin Frontend / Solo API)** | **`go_chi` (Go) / `spring_boot` (Java)** | ❌ | ❌ | ❌ | ❌ | ❌ |

---

## 3. Reglas Técnicas Específicas por Framework

### A. Pytest (`pytest`)
* **Regla Estricta:** Exclusivo para backends basados en Python (`fastapi`).
* **Condición de Validación (`IsPythonBackend`):**
  * `backend === "fastapi"`
* **Validación en CLI (`ValidateConfig`):**
  * **Error:** `Pytest requiere un backend en Python (FastAPI)`
  * **Sugerencia:** `Selecciona FastAPI como backend o cambia el framework de testing a Vitest, Jest, Playwright, Cypress o none`
* **Comportamiento TUI (`StepTesting`):** Si el backend no es Python, la opción se muestra deshabilitada con:
  > *"Incompatible: Pytest requiere un backend Python (FastAPI)"*
* **Inyección y Scaffolding:**
  * Tests generados en: `apps/api/tests/test_main.py`
  * Dependencias en `requirements.txt`: `pytest`, `pytest-asyncio`, `httpx`

---

### B. Vitest (`vitest`) y Jest (`jest`)
* **Regla Estricta:** Requieren que el proyecto pertenezca al ecosistema Node.js / TypeScript (`IsNodeEcosystem`).
* **Condición de Validación (`IsNodeEcosystem`):**
  * Backend es Node (`express`, `nestjs`, `hono`), O
  * Backend es `self` con un frontend fullstack (`nextjs`, `nuxt`, `svelte`, `astro`), O
  * Frontend es JS/TS (`nextjs`, `react`, `native`, `nuxt`, `svelte`, `astro`) cuando el backend es `none` o externo.
* **Validación en CLI (`ValidateConfig`):**
  * **Error:** `El framework de testing '<fw>' requiere un entorno JavaScript / TypeScript`
  * **Sugerencia:** `Selecciona un frontend o backend basado en JavaScript/TypeScript o marca testing como 'none'`
* **Comportamiento TUI (`StepTesting`):** Si se configura un backend puro en Go o Java sin frontend JS, la opción se deshabilita con:
  > *"Incompatible: Este framework de testing requiere el ecosistema JavaScript/TypeScript"*
* **Inyección y Scaffolding:**
  * **Si hay backend Node (`express`, `hono`, `nestjs`):**
    * Inyecta configuración y tests en `apps/api/tests/health.test.ts`.
    * Inyecta script en `apps/api/package.json`:
      * Vitest: `"test": "vitest run"`
      * Jest: `"test": "jest"`
  * **Si hay frontend (`nextjs`, `react`, `vue/nuxt`, `svelte`):**
    * Inyecta configuración (`vitest.config.ts` o `jest.config.ts`) y tests unitarios en `apps/web/tests/App.test.tsx` o `example.test.ts`.
    * Inyecta script en `apps/web/package.json`:
      * Vitest: `"test": "vitest run"`
      * Jest: `"test": "jest"`

---

### C. Playwright (`playwright`) y Cypress (`cypress`)
* **Regla Estricta:** Diseñados para pruebas End-to-End sobre interfaces web ejecutadas en navegadores reales.
* **Condición de Validación:**
  * Requiere un entorno frontend activo (`nextjs`, `react`, `vue`, `svelte`).
  * Incompatible con proyectos sin frontend (`frontend: none`) o APIs headless puras.
* **Comportamiento TUI (`StepTesting`):** Deshabilitado si no hay ecosistema JS/TS activo en el stack.
* **Inyección y Scaffolding:**
  * **Playwright:**
    * Inyecta `apps/web/playwright.config.ts` y `apps/web/tests/e2e/example.spec.ts`.
    * Dependencia en `devDependencies`: `@playwright/test`.
    * Scripts inyectados en `apps/web/package.json`:
      * `"test:e2e": "playwright test"`
      * `"test": "playwright test"`
  * **Cypress:**
    * Inyecta `apps/web/cypress.config.ts` y `apps/web/cypress/e2e/spec.cy.ts`.
    * Dependencia en `devDependencies`: `cypress`.
    * Scripts inyectados en `apps/web/package.json`:
      * `"test:e2e": "cypress run"`
      * `"cypress:open": "cypress open"`
      * `"test": "cypress run"`

---

## 4. Scripts y Orquestación en Monorepo (`package.json` raíz)

Cuando se selecciona cualquier framework de testing distinto de `none`, el procesador de templates inyecta automáticamente el runner correspondiente en el `package.json` de la raíz del monorepo, adaptado al gestor de paquetes elegido:

| Package Manager | Script Raíz Inyectado |
| :--- | :--- |
| **PNPM** | `"test": "pnpm -r test"` |
| **NPM** | `"test": "npm run test --workspaces --if-present"` |
| **Bun** | `"test": "bun run --filter '*' test"` |

---

## 5. Referencias de Código Fuente

* **Motor de Validación de Compatibilidad:** [`internal/engine/compatibility/compatibility.go`](file:///c:/Users/USUARIO/Desktop/Programacion/Proyects/KokoProject/Koko-cli/internal/engine/compatibility/compatibility.go#L378-L398)
* **Suite de Pruebas Unitarias de Compatibilidad:** [`internal/engine/compatibility/compatibility_test.go`](file:///c:/Users/USUARIO/Desktop/Programacion/Proyects/KokoProject/Koko-cli/internal/engine/compatibility/compatibility_test.go#L707-L743)
* **Enrutador de Plantillas de Testing:** [`internal/engine/scaffold/handlers/handler_testing.go`](file:///c:/Users/USUARIO/Desktop/Programacion/Proyects/KokoProject/Koko-cli/internal/engine/scaffold/handlers/handler_testing.go)
* **Procesador de Inyección de Dependencias y Scripts:** [`internal/engine/scaffold/processors/package_json.go`](file:///c:/Users/USUARIO/Desktop/Programacion/Proyects/KokoProject/Koko-cli/internal/engine/scaffold/processors/package_json.go)

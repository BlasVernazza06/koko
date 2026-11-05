import { describe, it, expect } from 'vitest';
import { isOptionDisabled, getDisabledReason } from '@/lib/builderConstraints';

describe('Builder Constraints Suite', () => {
  const baseState = {
    selectedFront: 'next',
    selectedNativeFront: 'none',
    selectedBack: 'hono',
    selectedOrm: 'drizzle',
    selectedApi: 'trpc',
    selectedPackageManager: 'pnpm',
    selectedTools: 'zod',
    selectedPayments: 'stripe',
    selectedDb: 'postgres',
    selectedAuth: 'better-auth',
    selectedEmail: 'resend',
  };

  it('should prevent selecting Drizzle with MongoDB', () => {
    const state = { ...baseState, selectedDb: 'mongodb' };
    expect(isOptionDisabled('orm', 'drizzle', state)).toBe(true);
    expect(getDisabledReason('orm', 'drizzle', state, 'es')).toContain('Drizzle no soporta MongoDB');
  });

  it('should allow Drizzle with PostgreSQL', () => {
    const state = { ...baseState, selectedDb: 'postgres' };
    expect(isOptionDisabled('orm', 'drizzle', state)).toBe(false);
  });

  it('should disallow tRPC with non-React frontends like Svelte or Nuxt', () => {
    const state = { ...baseState, selectedFront: 'svelte' };
    expect(isOptionDisabled('api', 'trpc', state)).toBe(true);
    expect(getDisabledReason('api', 'trpc', state, 'es')).toContain('tRPC requiere un frontend en el ecosistema React');
  });

  it('should disallow Monolithic (self) backend if frontend is not fullstack', () => {
    const state = { ...baseState, selectedFront: 'react-router' };
    expect(isOptionDisabled('backend', 'self', state)).toBe(true);
  });

  describe('Testing layer constraints', () => {
    it('should disallow pytest if backend is not fastapi', () => {
      const stateWithHono = { ...baseState, selectedBack: 'hono' };
      expect(isOptionDisabled('testing', 'pytest', stateWithHono)).toBe(true);
      expect(getDisabledReason('testing', 'pytest', stateWithHono, 'es')).toContain('Pytest requiere un backend en Python (FastAPI)');
    });

    it('should allow pytest when backend is fastapi', () => {
      const stateWithFastApi = { ...baseState, selectedBack: 'fastapi' };
      expect(isOptionDisabled('testing', 'pytest', stateWithFastApi)).toBe(false);
    });

    it('should disallow JS test runners (vitest, playwright, jest, cypress) in non-JS stack without frontend', () => {
      const nonJsState = {
        ...baseState,
        selectedFront: 'none',
        selectedNativeFront: 'none',
        selectedBack: 'go'
      };

      for (const runner of ['vitest', 'playwright', 'jest', 'cypress']) {
        expect(isOptionDisabled('testing', runner, nonJsState)).toBe(true);
        expect(getDisabledReason('testing', runner, nonJsState, 'es')).toContain('Requiere un entorno en JavaScript o TypeScript');
      }
    });

    it('should allow JS test runners when frontend or JS backend is present', () => {
      // With JS frontend (Next.js) even with Go backend
      const stateWithFront = {
        ...baseState,
        selectedFront: 'next',
        selectedBack: 'go'
      };
      expect(isOptionDisabled('testing', 'vitest', stateWithFront)).toBe(false);
      expect(isOptionDisabled('testing', 'playwright', stateWithFront)).toBe(false);

      // With JS backend (Hono) even without web frontend
      const stateWithBack = {
        ...baseState,
        selectedFront: 'none',
        selectedNativeFront: 'none',
        selectedBack: 'hono'
      };
      expect(isOptionDisabled('testing', 'vitest', stateWithBack)).toBe(false);
    });

    it('should always allow none option in testing', () => {
      const nonJsState = {
        ...baseState,
        selectedFront: 'none',
        selectedNativeFront: 'none',
        selectedBack: 'go'
      };
      expect(isOptionDisabled('testing', 'none', nonJsState)).toBe(false);
    });
  });
});

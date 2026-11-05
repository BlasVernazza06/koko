import { describe, it, expect } from 'vitest';
import { generateCliCommand } from '@/lib/builderCommandGenerator';

describe('Builder CLI Command Generator Suite', () => {
  it('should generate accurate npx command with flags', () => {
    const cmd = generateCliCommand({
      projectName: 'my-app',
      selectedCommandType: 'wrapper',
      selectedPackageManager: 'pnpm',
      selectedFront: 'next',
      selectedBack: 'hono',
      selectedApi: 'trpc',
      selectedDb: 'postgres',
      selectedOrm: 'drizzle',
      selectedAuth: 'better-auth',
      selectedTools: 'zod,shadcn',
      selectedPayments: 'stripe',
      selectedEmail: 'resend',
      withDocker: true,
      withCi: true,
    });

    expect(cmd).toContain('pnpm dlx koko-app init my-app');
    expect(cmd).toContain('--frontend nextjs');
    expect(cmd).toContain('--backend hono');
    expect(cmd).toContain('--database postgres');
    expect(cmd).toContain('--orm drizzle');
    expect(cmd).toContain('--addons');
    expect(cmd).toContain('docker');
    expect(cmd).toContain('github_actions');
  });

  it('should generate binary command format when binary selected', () => {
    const cmd = generateCliCommand({
      projectName: 'saas-core',
      selectedCommandType: 'binary',
      selectedPackageManager: 'npm',
      selectedFront: 'astro',
      selectedBack: 'none',
      selectedApi: 'none',
      selectedDb: 'none',
      selectedOrm: 'none',
      selectedAuth: 'none',
      selectedTools: 'none',
      selectedPayments: 'none',
      selectedEmail: 'none',
      withDocker: false,
      withCi: false,
    });

    expect(cmd.startsWith('koko init saas-core')).toBe(true);
    expect(cmd).toContain('--frontend astro');
  });

  it('should append --testing flag when testing option is selected', () => {
    const cmdVitest = generateCliCommand({
      projectName: 'test-app',
      selectedCommandType: 'wrapper',
      selectedPackageManager: 'pnpm',
      selectedFront: 'next',
      selectedBack: 'hono',
      selectedApi: 'none',
      selectedDb: 'none',
      selectedOrm: 'none',
      selectedAuth: 'none',
      selectedTools: 'none',
      selectedPayments: 'none',
      selectedEmail: 'none',
      selectedTesting: 'vitest',
      withDocker: false,
      withCi: false,
    });

    expect(cmdVitest).toContain('--testing vitest');

    const cmdPlaywright = generateCliCommand({
      projectName: 'test-app-e2e',
      selectedCommandType: 'wrapper',
      selectedPackageManager: 'pnpm',
      selectedFront: 'next',
      selectedBack: 'hono',
      selectedApi: 'none',
      selectedDb: 'none',
      selectedOrm: 'none',
      selectedAuth: 'none',
      selectedTools: 'none',
      selectedPayments: 'none',
      selectedEmail: 'none',
      selectedTesting: 'playwright',
      withDocker: false,
      withCi: false,
    });

    expect(cmdPlaywright).toContain('--testing playwright');
  });

  it('should omit --testing flag when testing is none or omitted', () => {
    const cmdNone = generateCliCommand({
      projectName: 'test-app',
      selectedCommandType: 'wrapper',
      selectedPackageManager: 'pnpm',
      selectedFront: 'next',
      selectedBack: 'hono',
      selectedApi: 'none',
      selectedDb: 'none',
      selectedOrm: 'none',
      selectedAuth: 'none',
      selectedTools: 'none',
      selectedPayments: 'none',
      selectedEmail: 'none',
      selectedTesting: 'none',
      withDocker: false,
      withCi: false,
    });

    expect(cmdNone).not.toContain('--testing');
  });
});

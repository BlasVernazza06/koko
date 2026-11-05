import { describe, it, expect } from 'vitest';
import { generateStructurePreview } from '@/lib/builderStructureGenerator';

describe('Builder Structure Generator Suite', () => {
  const baseOptions = {
    projectName: 'my-koko-app',
    withTurborepo: true,
    selectedPackageManager: 'pnpm',
    withDocker: false,
    withCi: false,
    withLinter: false,
    selectedFront: 'next',
    selectedNativeFront: 'none',
    selectedBack: 'hono',
    selectedDb: 'none',
    selectedOrm: 'none',
    selectedAuth: 'none',
    selectedTools: 'none',
    selectedPayments: 'none',
    selectedEmail: 'none'
  };

  it('should include root vitest.config.ts and index.test.ts when vitest is selected', () => {
    const tree = generateStructurePreview({
      ...baseOptions,
      selectedTesting: 'vitest'
    });

    const fileNames = tree.map((n) => n.name);
    expect(fileNames).toContain('vitest.config.ts');
    expect(fileNames).toContain('tests/');
    expect(fileNames).toContain('index.test.ts');
  });

  it('should include root playwright.config.ts and e2e spec when playwright is selected', () => {
    const tree = generateStructurePreview({
      ...baseOptions,
      selectedTesting: 'playwright'
    });

    const fileNames = tree.map((n) => n.name);
    expect(fileNames).toContain('playwright.config.ts');
    expect(fileNames).toContain('tests/e2e/');
    expect(fileNames).toContain('example.spec.ts');
  });

  it('should include root pytest.ini and test_main.py when pytest is selected with fastapi', () => {
    const tree = generateStructurePreview({
      ...baseOptions,
      selectedFront: 'none',
      selectedBack: 'fastapi',
      selectedTesting: 'pytest'
    });

    const fileNames = tree.map((n) => n.name);
    expect(fileNames).toContain('pytest.ini');
    expect(fileNames).toContain('tests/');
    expect(fileNames).toContain('test_main.py');
  });

  it('should not include testing configs when testing is none', () => {
    const tree = generateStructurePreview({
      ...baseOptions,
      selectedTesting: 'none'
    });

    const fileNames = tree.map((n) => n.name);
    expect(fileNames).not.toContain('vitest.config.ts');
    expect(fileNames).not.toContain('playwright.config.ts');
    expect(fileNames).not.toContain('pytest.ini');
  });
});

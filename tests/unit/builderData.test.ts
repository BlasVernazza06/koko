import { describe, it, expect } from 'vitest';
import { templates } from '@/data/templates.data';
import { packageManagers } from '@/data/package-managers.data';
import { getLayers, getInfrastructureOptions } from '@/data/builder.data';

describe('Builder Templates & Package Managers Suite', () => {
  it('should have production templates with valid configurations', () => {
    expect(templates.length).toBeGreaterThan(0);

    for (const template of templates) {
      expect(template.id.trim()).not.toBe('');
      expect(template.nameEs.trim()).not.toBe('');
      expect(template.nameEn.trim()).not.toBe('');
      expect(template.descEs.trim()).not.toBe('');
      expect(template.descEn.trim()).not.toBe('');
      expect(template.config).toBeDefined();
      expect(template.config.selectedPackageManager).toBeDefined();
    }
  });

  it('should have unique IDs for all templates', () => {
    const ids = templates.map((t) => t.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should have valid package manager options (pnpm, npm, yarn, bun)', () => {
    expect(packageManagers.length).toBeGreaterThan(0);
    const pmIds = packageManagers.map((p) => p.id);

    expect(pmIds).toContain('pnpm');
    expect(pmIds).toContain('npm');
  });

  it('should configure testing layer correctly in layers data', () => {
    const layersEs = getLayers('es');
    const testingLayerEs = layersEs.find((l) => l.key === 'testing');
    expect(testingLayerEs).toBeDefined();
    expect(testingLayerEs?.step).toBe('12 / FRAMEWORK DE TESTING');
    expect(testingLayerEs?.label).toBe('Framework de Testing');

    const layersEn = getLayers('en');
    const testingLayerEn = layersEn.find((l) => l.key === 'testing');
    expect(testingLayerEn?.step).toBe('12 / TESTING FRAMEWORK');
    expect(testingLayerEn?.label).toBe('Testing Framework');

    const optionIds = testingLayerEs?.options.map((o) => o.id);
    expect(optionIds).toEqual(['none', 'vitest', 'playwright', 'jest', 'cypress', 'pytest']);

    const noneOpt = testingLayerEs?.options.find((o) => o.id === 'none');
    expect(noneOpt?.isNone).toBe(true);
    expect(noneOpt?.default).toBe(true);
    expect(noneOpt?.name).toBe('Sin Testing');

    const vitestOpt = testingLayerEs?.options.find((o) => o.id === 'vitest');
    expect(vitestOpt?.activeColor).toBe('text-[#fcc72b]');
    expect(vitestOpt?.iconComponent).toBeDefined();

    const pytestOpt = testingLayerEs?.options.find((o) => o.id === 'pytest');
    expect(pytestOpt?.iconComponent).toBe('/logos/python.svg');
  });

  it('should configure infrastructure options with linter and without duplicates', () => {
    const infra = getInfrastructureOptions('es');
    const ids = infra.map((o) => o.id);
    expect(ids).toEqual(['docker', 'ci', 'linter', 'turborepo']);

    const linter = infra.find((o) => o.id === 'linter');
    expect(linter).toBeDefined();
    expect(linter?.bindingKey).toBe('withLinter');
    expect(linter?.default).toBe(true);
    expect(linter?.iconComponent).toBe('/logos/biome.svg');
  });
});

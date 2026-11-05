import type { DocSection } from './types';
import { esDocsData } from './es';
import { enDocsData } from './en';

export * from './types';
export { esDocsData } from './es';
export { enDocsData } from './en';

export const docsData: Record<'es' | 'en', DocSection[]> = {
  es: esDocsData,
  en: enDocsData,
};

export default docsData;

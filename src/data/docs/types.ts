export interface TreeItem {
  name: string;
  type: 'folder' | 'file';
  depth: number;
  description?: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface CalloutData {
  type: 'tip' | 'info' | 'warning' | 'new';
  text: string;
  title?: string;
}

export interface Block {
  anchorId: string;
  title: string;
  subtitle?: string;
  body: string[];
  pre?: string;
  bullets?: string[];
  tree?: TreeItem[];
  table?: TableData;
  callout?: CalloutData;
  tags?: string[];
  nestedBlocks?: {
    anchorId: string;
    title: string;
    badge?: string;
    body: string[];
    pre?: string;
    bullets?: string[];
    table?: TableData;
  }[];
}

export type DocCategory = 
  | 'Introducción' 
  | 'CLI & Flujos' 
  | 'Ecosistema IA & Agentes' 
  | 'Arquitectura & Config' 
  | 'Preguntas Frecuentes'
  | 'Introduction' 
  | 'CLI & Workflows' 
  | 'AI & Agent Ecosystem' 
  | 'Architecture & Config' 
  | 'FAQ'
  | string;

export interface DocSection {
  id: string;
  title: string;
  subtitle?: string;
  category: DocCategory;
  badge?: string;
  isHighlighted?: boolean;
  subItems?: { id: string; title: string }[];
  content: Block[];
}

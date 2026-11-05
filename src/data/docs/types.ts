export interface TreeItem {
  name: string;
  type: 'folder' | 'file';
  depth: number;
  description?: string;
}

export interface Block {
  anchorId: string;
  title: string;
  subtitle?: string;
  body: string[];
  pre?: string;
  bullets?: string[];
  tree?: TreeItem[];
  tags?: string[];
  nestedBlocks?: {
    anchorId: string;
    title: string;
    body: string[];
    pre?: string;
  }[];
}

export interface DocSection {
  id: string;
  title: string;
  category: 'Introducción' | 'CLI' | 'Estructura de Proyecto' | 'Avanzado' | 'Preguntas Frecuentes' | 'Introduction' | 'Project Structure' | 'Advanced' | 'FAQ';
  isHighlighted?: boolean;
  subItems?: { id: string; title: string }[];
  content: Block[];
}

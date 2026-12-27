import english from '../../../../infoToShow/english.json';
import source from '../../../../infoToShow/Nodes.json';
import descriptions from '../../../../infoToShow/AllTreev2.json';

// Kanagawa Wave syntax roles, matched to the owner's Neovim palette.
export const categories = [
  { id: 'exp', label: 'Experiencia', en: 'Experience', color: '#957FB8' },
  { id: 'proy', label: 'Proyectos', en: 'Projects', color: '#E6C384' },
  { id: 'tech', label: 'Tecnologías', en: 'Technologies', color: '#98BB6C' },
  { id: 'skill', label: 'Habilidades', en: 'Skills', color: '#7FB4CA' },
  { id: 'model', label: 'Inteligencia artificial', en: 'Artificial Intelligence', color: '#D27E99' },
] as const;

export type Category = typeof categories[number]['id'] | 'me';
export type PortfolioNode = {
  id: string; name: string; category: Category; description: string;
  moreInfo: boolean; period?: string; org?: string; summary?: string;
};
type Description = { summary: string; all_info: string; more_info?: boolean; period?: string };
const info: Record<string, Description> = descriptions.NodesDescription;

export const nodes: PortfolioNode[] = source.DataScience.nodes.map(node => {
  const category: Category = node.colorType === 'Tech' ? 'tech' :
    categories.some(item => item.id === node.colorType) || node.colorType === 'me'
      ? node.colorType as Category : 'skill';
  return {
    id: node.id,
    name: node.id === 'ds3' ? info[node.id].summary : node.name,
    category, description: info[node.id]?.all_info ?? '', moreInfo: info[node.id]?.more_info ?? false,
    period: info[node.id]?.period,
  };
});
type Translation = { name?: string; description: string; period?: string; org?: string; summary?: string };
const translations: Record<string, Translation> = english;
export const localizedNodes = {
  es: new Map(nodes.map(node => [node.id, node])),
  en: new Map(nodes.map(node => [node.id, { ...node, ...translations[node.id] }])),
};

const edges = source.DataScience.connections.map(edge => ({ from: edge.from, to: edge.to }));
const edgeKeys = new Set(edges.map(edge => [edge.from, edge.to].sort().join(':')));
function addEdge(from: string, to: string) {
  const key = [from, to].sort().join(':');
  if (!edgeKeys.has(key)) {
    edges.push({ from, to });
    edgeKeys.add(key);
  }
}
for (const node of source.DataScience.nodes) {
  if ('parent' in node && node.parent) addEdge(node.parent, node.id);
  if (node.colorType === 'exp') addEdge('me1', node.id);
}
export function neighbors(id: string) {
  return new Set(edges.flatMap(edge => edge.from === id ? [edge.to] : edge.to === id ? [edge.from] : []));
}
export function nodeColor(category: Category) {
  if (category === 'me') return '#7E9CD8';
  return categories.find(item => item.id === category)?.color ?? '#DCD7BA';
}

export const experienceOrder = ['exp8', 'exp5', 'exp7', 'exp6', 'exp1', 'exp2', 'exp3', 'exp4'];
export const experienceMeta: Record<string, { org: string; summary: string }> = {
  exp8: {
    org: 'FotoPayer',
    summary: 'Lancé un SaaS de edición de fotos con 37 usuarios registrados.',
  },
  exp5: {
    org: 'Asociación Cultural Mendel',
    summary: 'Migré gran parte de cuatro sistemas de .NET a Next.js.',
  },
  exp7: {
    org: 'Consorcio Ecomas S.A.C.',
    summary: 'Automaticé alertas y respaldos nocturnos en AWS S3.',
  },
  exp6: {
    org: 'Admisión · UNAP',
    summary: 'Implementé verificación facial para unos 13 000 postulantes.',
  },
  exp1: {
    org: 'OTI · UNAP',
    summary: 'Probé la identificación facial en el comedor universitario.',
  },
  exp2: {
    org: 'FINESI · OTI UNAP',
    summary: 'Eliminé dos semanas de edición manual de fotos para carnés.',
  },
  exp3: {
    org: 'Catastro Web · UNAP',
    summary: 'Coordiné la toma de datos y desarrollé el mapa catastral.',
  },
  exp4: {
    org: 'UNAP · Puno',
    summary: 'Dirigí sesiones de repaso de muestreo estadístico.',
  },
};

export const projectOrder = ['proy1', 'proy2', 'proy3'];
export const projectMeta: Record<string, { summary: string; stack: string[] }> = {
  proy1: {
    summary: 'Plataforma web interactiva para el aprendizaje autodidacta de estadística.',
    stack: ['React', 'Redux', 'Node.js', 'MongoDB'],
  },
  proy2: {
    summary: 'Plataforma educativa para enseñar C++ con interfaz interactiva y responsiva.',
    stack: ['React'],
  },
  proy3: {
    summary: 'Sistema web para una empresa local de agua: consulta de recibos y pagos en línea.',
    stack: ['React', 'Vite'],
  },
};

export const stackGroups = [
  { label: 'lenguajes', en: 'languages', ids: ['tech13', 'tech8', 'tech1', 'tech9'] },
  { label: 'web', en: 'web', ids: ['tech14', 'tech5', 'tech15', 'tech21'] },
  { label: 'datos', en: 'data', ids: ['tech16', 'tech17'] },
  { label: 'visión', en: 'vision', ids: ['tech4', 'tech18', 'tech22', 'model1'] },
  { label: 'infraestructura', en: 'infrastructure', ids: ['tech20', 'tech19', 'skill1'] },
];

export const areaIds = ['d1a', 'd1d', 'd2b', 's3', 'd3', 's4'];

import source from '../../../../infoToShow/Nodes.json';
import descriptions from '../../../../infoToShow/AllTreev2.json';

// Kanagawa Wave syntax roles, matched to the owner's Neovim palette.
export const categories = [
  { id: 'exp', label: 'Experiencia', color: '#957FB8' },
  { id: 'proy', label: 'Proyectos', color: '#E6C384' },
  { id: 'tech', label: 'Tecnologías', color: '#98BB6C' },
  { id: 'skill', label: 'Habilidades', color: '#7FB4CA' },
  { id: 'model', label: 'Inteligencia artificial', color: '#D27E99' },
] as const;

export type Category = typeof categories[number]['id'] | 'me';
export type PortfolioNode = {
  id: string; name: string; category: Category; description: string;
  moreInfo: boolean; start?: string; finish?: string;
};
type Description = { summary: string; all_info: string; more_info?: boolean; DateStart?: string; DateFinish?: string };
const info: Record<string, Description> = descriptions.NodesDescription;

export const nodes: PortfolioNode[] = source.DataScience.nodes.map(node => {
  const category: Category = node.colorType === 'Tech' ? 'tech' :
    categories.some(item => item.id === node.colorType) || node.colorType === 'me'
      ? node.colorType as Category : 'skill';
  return {
    id: node.id,
    name: node.id === 'ds3' ? info[node.id].summary : node.name,
    category, description: info[node.id]?.all_info ?? '', moreInfo: info[node.id]?.more_info ?? false,
    start: info[node.id]?.DateStart, finish: info[node.id]?.DateFinish,
  };
});
export const nodeById = new Map(nodes.map(node => [node.id, node]));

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

export const experienceOrder = ['exp5', 'exp6', 'exp1', 'exp3', 'exp2', 'exp4'];
export const experienceMeta: Record<string, { org: string; summary: string }> = {
  exp5: {
    org: 'Asociación Cultural Mendel',
    summary: 'Módulos escolares y de RRHH con Next.js; dashboard financiero en tiempo real y escenas 3D.',
  },
  exp6: {
    org: 'Dirección de Admisión · UNAP',
    summary: 'Detección e identificación facial con PyTorch, TensorRT y WebRTC, probada con 13 mil postulantes.',
  },
  exp1: {
    org: 'OTI · UNAP',
    summary: 'Mantenimiento de apps web y reconocimiento facial en tiempo real con PyTorch.',
  },
  exp3: {
    org: 'Catastro Web · UNAP',
    summary: 'Aplicación web GIS desde cero con React, Node.js/Express y PostgreSQL/PostGIS.',
  },
  exp2: {
    org: 'OTI · UNAP',
    summary: 'Lideré FINESI Photo Administrator: gestión de carnets con IA para 10 mil usuarios.',
  },
  exp4: {
    org: 'UNAP · Puno',
    summary: 'Clases de repaso y resolución de ejercicios de Muestreo Estadístico.',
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
  { label: 'lenguajes', ids: ['tech1', 'tech8', 'tech9', 'tech2', 'tech3', 'tech11'] },
  { label: 'frontend', ids: ['tech5', 'tech6', 'tech7'] },
  { label: 'datos · ia', ids: ['tech4', 'tech10', 'tech12', 'model1'] },
  { label: 'herramientas', ids: ['skill1'] },
];

export const areaIds = ['ds1', 'ds2', 's1', 's2', 's3', 's4', 'd3', 'd1a', 'd1b', 'd2b'];

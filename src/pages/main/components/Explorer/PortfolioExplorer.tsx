import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ArrowUpRight, BriefcaseBusiness, ChevronRight, Code2, Download, Layers3, List, Maximize2, Minus, Network, Plus, Sparkles, Terminal, X } from 'lucide-react';
import { GithubOutlined, LinkedinOutlined } from '@ant-design/icons';
import { UseContextMainPage } from '../../Context/ContextMainPage';
import { categories, edges, graphPosition, neighbors, nodeById, nodeColor, nodes, overviewIds, type Category } from './portfolioGraph';
import './PortfolioExplorer.css';

const icons = { exp: BriefcaseBusiness, proy: Layers3, tech: Code2, skill: Network, model: Sparkles };
const accent = (color: string) => ({ '--node-color': color }) as CSSProperties;
const dateLabel = (date: string) => new Intl.DateTimeFormat('es', { month: 'short', year: 'numeric' }).format(new Date(Number(date.slice(6)), Number(date.slice(3, 5)) - 1, Number(date.slice(0, 2))));
const isSmallScreen = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 720px)').matches;

export default function PortfolioExplorer() {
  const { setModalOpen, setIdComponent } = UseContextMainPage();
  const [selectedId, setSelectedId] = useState('me1');
  const [detailOpen, setDetailOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [view, setView] = useState<'map' | 'list'>(() => isSmallScreen() ? 'list' : 'map');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ width: 350, height: 465 });
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const selected = nodeById.get(selectedId)!;
  const SelectedIcon = selected.category === 'me' ? null : icons[selected.category];
  const related = neighbors(selectedId);
  const focusId = hoveredId ?? selectedId;
  const focusNeighbors = neighbors(focusId);
  const overview = category === 'all' && overviewIds.has(selectedId);
  const matches = nodes.filter(node => category === 'all' ? overviewIds.has(node.id) : node.category === category);
  const matchingIds = new Set(matches.map(node => node.id));
  const visible = nodes.filter(node => overview ? overviewIds.has(node.id) || (selectedId !== 'me1' && (node.id === selectedId || related.has(node.id))) : category === 'all' || matchingIds.has(node.id) || node.id === selectedId || related.has(node.id));
  const visibleIds = new Set(visible.map(node => node.id));
  const visibleEdges = edges.filter(edge => visibleIds.has(edge.from) && visibleIds.has(edge.to));
  const baseScale = Math.min(size.width / 1050, size.height / 890);
  const scale = baseScale * zoom;
  const statusCount = view === 'map' ? `${visible.length} nodos · ${visibleEdges.length} enlaces` : `${matches.length} nodos`;

  useEffect(() => {
    if (!viewport.current) return;
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;

    function handleWheel(event: WheelEvent) {
      event.preventDefault();
      if (!event.deltaY) return;
      const stage = element!.querySelector<HTMLElement>('.graph-stage');
      if (!stage) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element!.clientHeight : 1);
      const nextZoom = Math.max(.75, Math.min(3, zoom * Math.exp(-Math.max(-500, Math.min(500, delta)) * .002)));
      const ratio = nextZoom / zoom;
      const bounds = stage.getBoundingClientRect();
      const offsetX = event.clientX - (bounds.left + bounds.width / 2);
      const offsetY = event.clientY - (bounds.top + bounds.height / 2);
      setPan(current => ({ x: current.x + offsetX * (1 - ratio), y: current.y + offsetY * (1 - ratio) }));
      setZoom(nextZoom);
      drag.current = null;
    }

    element.addEventListener('wheel', handleWheel, { passive: false });
    return () => element.removeEventListener('wheel', handleWheel);
  }, [view, zoom]);

  function choose(id: string) {
    setSelectedId(id);
    setHoveredId(null);
    setDetailOpen(true);
  }
  function filter(next: Category | 'all') {
    setCategory(next);
    setPan({ x: 0, y: 0 });
    setZoom(1);
    if (next === 'all') choose('me1');
    else choose(nodes.find(node => node.category === next)!.id);
  }
  function openMore() {
    setIdComponent(selectedId);
    setModalOpen(true);
  }
  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as Element).closest('button') || event.button !== 0) return;
    event.preventDefault();
    drag.current = { x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current) setPan({ x: drag.current.panX + event.clientX - drag.current.x, y: drag.current.panY + event.clientY - drag.current.y });
  }

  return (
    <div className={`portfolio fullscreen view-${view} ${detailOpen ? 'detail-open' : ''}`}>
      <header className="tmux-bar">
        <div className="tmux-session">
          <a className="wordmark" href="#inicio" aria-label="Carlos Huanca — inicio">
            <Terminal size={14} aria-hidden="true" />
            <span className="wordmark-name">carlos<span className="wordmark-host">@huanca</span></span><span className="wordmark-sep" aria-hidden="true">:</span><span className="wordmark-path">~/portfolio</span>
          </a>
        </div>
        <nav className="tmux-windows" aria-label="Forma de explorar">
          <button aria-label="Vista de mapa" aria-pressed={view === 'map'} className={view === 'map' ? 'active' : ''} onClick={() => setView('map')}><Network size={14} aria-hidden="true" /><span className="window-index" aria-hidden="true">1:</span><span>mapa</span></button>
          <button aria-label="Vista de lista" aria-pressed={view === 'list'} className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}><List size={14} aria-hidden="true" /><span className="window-index" aria-hidden="true">2:</span><span>lista</span></button>
        </nav>
        <div className="tmux-right">
          <a className="top-link top-link-cv" href="/CV_DEV_A.pdf" target="_blank" rel="noreferrer" aria-label="Abrir CV en PDF"><Download size={14} aria-hidden="true" /><span>CV</span></a>
          <a className="top-link" href="https://github.com/MrGansoStr/" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubOutlined aria-hidden="true" /></a>
          <a className="top-link top-link-linkedin" href="https://www.linkedin.com/in/carlos-huanca-newstr/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinOutlined aria-hidden="true" /><span>LinkedIn</span><ArrowUpRight className="top-link-arrow" size={12} aria-hidden="true" /></a>
        </div>
      </header>

      <main id="inicio">
        <section className="explorer" aria-label="Experiencias, proyectos y tecnologías conectadas">
          <div className="map-section">
            {view === 'map' ? <div className="graph-viewport" ref={viewport} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}>
              <div className="graph-stage" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})` }}>
                <svg className="graph-edges" viewBox="0 0 1050 890" aria-hidden="true">
                  {visibleEdges.map(edge => {
                    const from = nodeById.get(edge.from)!;
                    const to = nodeById.get(edge.to)!;
                    const [x1, y1] = graphPosition(from, overview);
                    const [x2, y2] = graphPosition(to, overview);
                    const focused = edge.from === focusId || edge.to === focusId;
                    return <path key={`${edge.from}-${edge.to}`} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 + (y2 - y1) * .08} ${(y1 + y2) / 2 - (x2 - x1) * .08} ${x2} ${y2}`} className={focused ? 'edge focused' : 'edge'} stroke={focused ? nodeColor(from.category === 'me' ? to.category : from.category) : '#54546D'} strokeWidth={focused ? 1.5 : 1} strokeDasharray={edge.membership ? '3 6' : undefined} strokeLinecap="round" />;
                  })}
                </svg>
                {visible.map(node => {
                  const [x, y] = graphPosition(node, overview);
                  const Icon = node.category === 'me' ? Network : icons[node.category];
                  const isMatch = category === 'all' || matchingIds.has(node.id);
                  const isRelated = focusNeighbors.has(node.id) || node.id === focusId;
                  return (
                    <button key={node.id} className={`graph-node ${node.category === 'me' ? 'profile-node' : ''} ${node.id === selectedId ? 'selected' : ''} ${isRelated ? 'related' : ''} ${isMatch ? '' : 'context-node'}`} style={{ ...accent(nodeColor(node.category)), left: x, top: y }} onClick={() => choose(node.id)} onMouseEnter={() => setHoveredId(node.id)} onMouseLeave={() => setHoveredId(null)} onFocus={() => setHoveredId(node.id)} onBlur={() => setHoveredId(null)} aria-pressed={selectedId === node.id} aria-label={`Explorar ${node.name}`}>
                      {node.category === 'me' ? <span className="profile-frame"><img src="/yodx1.jpg" alt="" /></span> : <span className="node-icon"><Icon size={node.category === 'exp' || node.category === 'proy' ? 17 : 14} strokeWidth={1.7} aria-hidden="true" /></span>}
                      <span className="node-label">{node.name}</span>
                      {node.category === 'me' && <span className="node-subtitle">full-stack · machine learning</span>}
                    </button>
                  );
                })}
              </div>
            </div> : <div className="node-list" aria-label="Lista de nodos">
              <div className="list-head"><span>resultados</span><span>{matches.length} nodos</span></div>
              {matches.length ? matches.map(node => {
                const Icon = node.category === 'me' ? Network : icons[node.category];
                return (
                  <button key={node.id} onClick={() => choose(node.id)} className={`list-row ${selectedId === node.id ? 'selected' : ''}`} style={accent(nodeColor(node.category))} aria-label={`Explorar ${node.name}`}>
                    <span className="list-icon"><Icon size={16} strokeWidth={1.7} aria-hidden="true" /></span>
                    <span className="list-copy"><strong>{node.name}</strong><small>{node.description}</small></span>
                    <ChevronRight className="list-chevron" size={16} aria-hidden="true" />
                  </button>
                );
              }) : <p className="list-empty">No hay nodos en este filtro.</p>}
            </div>}

            <aside className="detail-panel" hidden={!detailOpen} aria-label="Detalle del nodo seleccionado" aria-live="polite">
              <div className="detail-bar">
                <span className="detail-bar-title">detalle://{selected.id}</span>
                <button className="detail-close" onClick={() => setDetailOpen(false)} aria-label="Cerrar detalles"><X size={15} aria-hidden="true" /></button>
              </div>
              <div className="detail-head">
                <div className={`detail-visual ${selected.category === 'me' ? 'is-profile' : ''}`} style={accent(nodeColor(selected.category))}>
                  {SelectedIcon ? <SelectedIcon size={26} strokeWidth={1.4} aria-hidden="true" /> : <img src="/yodx1.jpg" alt="Carlos Huanca" />}
                </div>
                <div className="detail-heading">
                  <span className="detail-category" style={accent(nodeColor(selected.category))}><i aria-hidden="true" />{categories.find(item => item.id === selected.category)?.label ?? 'Sobre mí'}</span>
                  <h2>{selected.name}</h2>
                  {selected.start && selected.finish && <p className="detail-date">{dateLabel(selected.start)} — {dateLabel(selected.finish)}</p>}
                </div>
              </div>
              <p className="detail-description">{selected.description}</p>
              {selected.moreInfo && <button className="detail-more" onClick={openMore}><span>{selected.category === 'me' ? 'Ver perfil' : selected.category === 'proy' ? 'Ver proyecto' : 'Ver detalles'}</span><ArrowUpRight size={15} aria-hidden="true" /></button>}
              <div className="connections-heading"><h3>conecta con</h3><span>{related.size}</span></div>
              <div className="related-nodes">{nodes.filter(node => related.has(node.id)).map(node => <button key={node.id} onClick={() => choose(node.id)} style={accent(nodeColor(node.category))} aria-label={`Explorar ${node.name}`}><i aria-hidden="true" /><span>{node.name}</span><ChevronRight size={13} aria-hidden="true" /></button>)}</div>
              {related.size === 0 && <p className="detail-description">Explora otra categoría para descubrir más de mi recorrido.</p>}
            </aside>
          </div>
        </section>
      </main>

      <footer className="statusline" aria-label="Estado del portafolio">
        <div className="status-mode">
          <span className="status-mode-block">{view === 'map' ? 'MAPA' : 'LISTA'}</span>
          <span className="status-file">recorrido.portfolio</span>
        </div>
        <div className="status-filters" aria-label="Filtrar portafolio">
          <button className={category === 'all' ? 'active' : ''} onClick={() => filter('all')} aria-pressed={category === 'all'}>Todo</button>
          {categories.filter(item => ['exp', 'proy', 'tech'].includes(item.id)).map(item => <button key={item.id} style={accent(item.color)} className={category === item.id ? 'active' : ''} onClick={() => filter(item.id)} aria-pressed={category === item.id}>{item.label}</button>)}
        </div>
        <div className="status-meta">
          <span className="status-count">{statusCount}</span>
          {view === 'map' && <div className="zoom-controls" aria-label="Zoom del mapa">
            <button onClick={() => setZoom(value => Math.max(.75, value - .25))} disabled={zoom <= .75} aria-label="Alejar mapa"><Minus size={15} aria-hidden="true" /></button>
            <span className="zoom-value" aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(value => Math.min(3, value + .25))} disabled={zoom >= 3} aria-label="Acercar mapa"><Plus size={15} aria-hidden="true" /></button>
            <button onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} aria-label="Centrar mapa"><Maximize2 size={14} aria-hidden="true" /></button>
          </div>}
        </div>
      </footer>
    </div>
  );
}

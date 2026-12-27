import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, BriefcaseBusiness, ChevronRight, Code2, Download, Layers3, Network, Sparkles, Terminal, X } from 'lucide-react';
import { GithubOutlined, LinkedinOutlined } from '@ant-design/icons';
import { UseContextMainPage } from '../../Context/ContextMainPage';
import { areaIds, categories, experienceMeta, experienceOrder, neighbors, nodeById, nodeColor, projectMeta, projectOrder, stackGroups } from './portfolioData';
import './PortfolioExplorer.css';

const icons = { exp: BriefcaseBusiness, proy: Layers3, tech: Code2, skill: Network, model: Sparkles };
const accent = (color: string) => ({ '--node-color': color }) as CSSProperties;
const dateLabel = (date: string) => new Intl.DateTimeFormat('es', { month: 'short', year: 'numeric' }).format(new Date(Number(date.slice(6)), Number(date.slice(3, 5)) - 1, Number(date.slice(0, 2))));
const rangeLabel = (start?: string, finish?: string) => start && finish ? `${dateLabel(start)} — ${dateLabel(finish)}` : '';
const byId = (ids: string[]) => ids.map(id => nodeById.get(id)!).filter(Boolean);
const experience = byId(experienceOrder);
const projects = byId(projectOrder);
const areas = byId(areaIds);
const groups = stackGroups.map(group => ({ ...group, items: byId(group.ids) }));
const stackCount = groups.reduce((total, group) => total + group.items.length, 0);

export default function PortfolioExplorer() {
  const { setModalOpen, setIdComponent } = UseContextMainPage();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const selected = selectedId ? nodeById.get(selectedId) : null;
  const SelectedIcon = selected && selected.category !== 'me' ? icons[selected.category] : null;
  const related = selectedId ? neighbors(selectedId) : new Set<string>();
  const relatedNodes = selectedId ? byId([...related]) : [];

  function choose(id: string) {
    setSelectedId(id);
    setDetailOpen(true);
  }
  function openMore(id: string) {
    setIdComponent(id);
    setModalOpen(true);
  }

  return (
    <div className={`portfolio console ${detailOpen ? 'detail-open' : ''}`}>
      <header className="tmux-bar">
        <div className="tmux-session">
          <a className="wordmark" href="#inicio" aria-label="Carlos Huanca — inicio">
            <Terminal size={14} aria-hidden="true" />
            <span className="wordmark-name">carlos<span className="wordmark-host">@huanca</span></span><span className="wordmark-sep" aria-hidden="true">:</span><span className="wordmark-path">~/portfolio</span>
          </a>
        </div>
        <nav className="tmux-windows" aria-label="Secciones">
          <a href="#experiencia"><span className="window-index" aria-hidden="true">1:</span>experiencia</a>
          <a href="#proyectos"><span className="window-index" aria-hidden="true">2:</span>proyectos</a>
          <a href="#stack"><span className="window-index" aria-hidden="true">3:</span>stack</a>
        </nav>
        <div className="tmux-right">
          <a className="top-link top-link-cv" href="/CV_DEV_A.pdf" target="_blank" rel="noreferrer" aria-label="Abrir CV en PDF"><Download size={14} aria-hidden="true" /><span>CV</span></a>
          <a className="top-link" href="https://github.com/MrGansoStr/" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubOutlined aria-hidden="true" /></a>
          <a className="top-link top-link-linkedin" href="https://www.linkedin.com/in/carlos-huanca-newstr/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinOutlined aria-hidden="true" /><span>LinkedIn</span><ArrowUpRight className="top-link-arrow" size={12} aria-hidden="true" /></a>
        </div>
      </header>

      <main id="inicio" className="console-main">
        <div className="console-grid">
          <section className="pane pane-profile" id="perfil" aria-label="Perfil">
            <header className="pane-bar">
              <span className="pane-title" style={accent(nodeColor('me'))}><i aria-hidden="true" />perfil</span>
            </header>
            <div className="pane-body profile-body">
              <div className="profile-head">
                <span className="profile-frame"><img src="/yodx1.jpg" alt="Carlos Huanca" /></span>
                <div className="profile-identity">
                  <h1>Carlos Huanca</h1>
                  <p className="profile-role">full-stack · machine learning</p>
                </div>
              </div>
              <p className="profile-bio">Bachiller en Ingeniería Estadística e Informática. Desarrollo full-stack (React, Node.js, Python) y aplicaciones de Machine Learning con PyTorch.</p>
              <button className="profile-action" onClick={() => openMore('me1')}><span>Ver perfil completo</span><ArrowUpRight size={15} aria-hidden="true" /></button>
              <div className="profile-spacer" aria-hidden="true" />
              <div className="profile-areas">
                <h2 className="section-label">áreas</h2>
                <div className="tag-list">
                  {areas.map(node => (
                    <button key={node.id} className={`tag-button ${selectedId === node.id ? 'selected' : ''}`} style={accent(nodeColor(node.category))} onClick={() => choose(node.id)} aria-pressed={selectedId === node.id} aria-label={`Ver ${node.name}`}>
                      <i aria-hidden="true" /><span>{node.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="pane pane-experience" id="experiencia" aria-label="Experiencia">
            <header className="pane-bar">
              <span className="pane-title" style={accent(nodeColor('exp'))}><i aria-hidden="true" />experiencia</span>
              <span className="pane-count">{experience.length}</span>
            </header>
            <div className="pane-body work-list">
              {experience.map(node => {
                const meta = experienceMeta[node.id];
                return (
                  <button key={node.id} className={`work-row ${selectedId === node.id ? 'selected' : ''}`} style={accent(nodeColor(node.category))} onClick={() => choose(node.id)} aria-pressed={selectedId === node.id} aria-label={`Ver detalle de ${node.name}`}>
                    <span className="work-copy">
                      <span className="work-title"><i className="row-dot" aria-hidden="true" /><strong>{node.name}</strong></span>
                      <span className="work-meta"><span>{meta.org}</span><time>{rangeLabel(node.start, node.finish)}</time></span>
                      <span className="work-summary">{meta.summary}</span>
                    </span>
                    <ChevronRight className="row-chevron" size={15} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </section>

          <div className="console-side">
            <section className="pane pane-projects" id="proyectos" aria-label="Proyectos">
              <header className="pane-bar">
                <span className="pane-title" style={accent(nodeColor('proy'))}><i aria-hidden="true" />proyectos</span>
                <span className="pane-count">{projects.length}</span>
              </header>
              <div className="pane-body work-list project-list">
                {projects.map(node => {
                  const meta = projectMeta[node.id];
                  return (
                    <button key={node.id} className={`work-row project-row ${selectedId === node.id ? 'selected' : ''}`} style={accent(nodeColor(node.category))} onClick={() => choose(node.id)} aria-pressed={selectedId === node.id} aria-label={`Ver detalle de ${node.name}`}>
                      <span className="work-copy">
                        <span className="work-title"><i className="row-dot" aria-hidden="true" /><strong>{node.name}</strong></span>
                        <span className="work-summary">{meta.summary}</span>
                        <span className="project-stack">{meta.stack.map(item => <span key={item}>{item}</span>)}</span>
                      </span>
                      <ChevronRight className="row-chevron" size={15} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="pane pane-stack" id="stack" aria-label="Tecnologías">
              <header className="pane-bar">
                <span className="pane-title" style={accent(nodeColor('tech'))}><i aria-hidden="true" />stack</span>
                <span className="pane-count">{stackCount}</span>
              </header>
              <div className="pane-body stack-groups">
                {groups.map(group => (
                  <div key={group.label} className="stack-group">
                    <span className="stack-label">{group.label}</span>
                    <div className="tag-list">
                      {group.items.map(node => (
                        <button key={node.id} className={`tag-button ${selectedId === node.id ? 'selected' : ''}`} style={accent(nodeColor(node.category))} onClick={() => choose(node.id)} aria-pressed={selectedId === node.id} aria-label={`Ver ${node.name}`}>
                          <i aria-hidden="true" /><span>{node.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {selected && (
        <aside className="detail-panel" hidden={!detailOpen} aria-label="Detalle del elemento seleccionado" aria-live="polite">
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
          {selected.moreInfo && <button className="detail-more" onClick={() => openMore(selected.id)}><span>{selected.category === 'me' ? 'Ver perfil' : selected.category === 'proy' ? 'Ver proyecto' : 'Ver detalles'}</span><ArrowUpRight size={15} aria-hidden="true" /></button>}
          <div className="related-heading"><h3>relacionado</h3><span>{relatedNodes.length}</span></div>
          <div className="related-nodes">{relatedNodes.map(node => <button key={node.id} onClick={() => choose(node.id)} style={accent(nodeColor(node.category))} aria-label={`Ver ${node.name}`}><i aria-hidden="true" /><span>{node.name}</span><ChevronRight size={13} aria-hidden="true" /></button>)}</div>
          {relatedNodes.length === 0 && <p className="detail-description">Sin elementos relacionados.</p>}
        </aside>
      )}

      <footer className="statusline" aria-label="Estado del portafolio">
        <div className="status-mode">
          <span className="status-mode-block">CONSOLA</span>
          <span className="status-file">recorrido.portfolio</span>
        </div>
        <div className="status-meta">
          <span className="status-count">{experience.length} exp · {projects.length} proyectos · {stackCount} stack</span>
        </div>
      </footer>
    </div>
  );
}

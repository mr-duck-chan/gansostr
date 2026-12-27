import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, BriefcaseBusiness, ChevronRight, Code2, Download, Layers3, Network, Sparkles, Terminal, X } from 'lucide-react';
import { GithubOutlined, LinkedinOutlined } from '@ant-design/icons';
import { UseContextMainPage } from '../../Context/ContextMainPage';
import { areaIds, categories, experienceMeta, experienceOrder, neighbors, localizedNodes, nodeColor, projectMeta, projectOrder, stackGroups } from './portfolioData';
import './PortfolioExplorer.css';

const icons = { exp: BriefcaseBusiness, proy: Layers3, tech: Code2, skill: Network, model: Sparkles };
const accent = (color: string) => ({ '--node-color': color }) as CSSProperties;
export default function PortfolioExplorer() {
  const { setModalOpen, setIdComponent, t, language, selectLanguage, cv } = UseContextMainPage();
  const nodeById = localizedNodes[language];
  const byId = (ids: string[]) => ids.map(id => nodeById.get(id)!).filter(Boolean);
  const experience = byId(experienceOrder);
  const projects = byId(projectOrder);
  const areas = byId(areaIds);
  const groups = stackGroups.map(group => ({ ...group, items: byId(group.ids) }));
  const stackCount = groups.reduce((total, group) => total + group.items.length, 0);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const selected = selectedId ? nodeById.get(selectedId) : null;
  const category = categories.find(item => item.id === selected?.category);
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
          <a className="wordmark" href="#inicio" aria-label={t('Carlos Huanca — inicio', 'Carlos Huanca — home')}>
            <Terminal size={14} aria-hidden="true" />
            <span className="wordmark-name">carlos<span className="wordmark-host">@huanca</span></span><span className="wordmark-sep" aria-hidden="true">:</span><span className="wordmark-path">~/portfolio</span>
          </a>
        </div>
        <nav className="tmux-windows" aria-label={t('Secciones', 'Sections')}>
          <a href="#experiencia"><span className="window-index" aria-hidden="true">1:</span>{t('experiencia', 'experience')}</a>
          <a href="#proyectos"><span className="window-index" aria-hidden="true">2:</span>{t('proyectos', 'projects')}</a>
          <a href="#stack"><span className="window-index" aria-hidden="true">3:</span>stack</a>
        </nav>
        <div className="tmux-right">
          <div className="language-switch" role="group" aria-label={t('Idioma', 'Language')}>
            {(['es', 'en'] as const).map(code => (
              <button key={code} lang={code} aria-label={code === 'es' ? 'Español' : 'English'}
                aria-pressed={language === code} onClick={() => selectLanguage(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a className="top-link top-link-cv" href={cv} target="_blank" rel="noreferrer" aria-label={t('Abrir CV en PDF', 'Open CV as PDF')}><Download size={14} aria-hidden="true" /><span>CV</span></a>
          <a className="top-link" href="https://github.com/mr-duck-chan/" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubOutlined aria-hidden="true" /></a>
          <a className="top-link top-link-linkedin" href="https://www.linkedin.com/in/carlos-huanca-newstr/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinOutlined aria-hidden="true" /><span>LinkedIn</span><ArrowUpRight className="top-link-arrow" size={12} aria-hidden="true" /></a>
        </div>
      </header>

      <main id="inicio" className="console-main">
        <div className="console-grid">
          <section className="pane pane-profile" id="perfil" aria-label={t('Perfil', 'Profile')}>
            <header className="pane-bar">
              <span className="pane-title" style={accent(nodeColor('me'))}><i aria-hidden="true" />{t('perfil', 'profile')}</span>
            </header>
            <div className="pane-body profile-body">
              <div className="profile-head">
                <span className="profile-frame"><img src="/me.jpeg" alt="Carlos Huanca" /></span>
                <div className="profile-identity">
                  <h1>Carlos Huanca</h1>
                  <p className="profile-role">{t('full stack · visión artificial', 'full stack · computer vision')}</p>
                </div>
              </div>
              <p className="profile-bio">{t('Ingeniero de Estadística e Informática. Llevo más de dos años creando aplicaciones web y sistemas de visión artificial.', 'Full stack software engineer with over two years of experience building web applications and computer vision systems.')}</p>
              <button className="profile-action" onClick={() => openMore('me1')}><span>{t('Ver perfil completo', 'View full profile')}</span><ArrowUpRight size={15} aria-hidden="true" /></button>
              <div className="profile-spacer" aria-hidden="true" />
              <div className="profile-areas">
                <h2 className="section-label">{t('áreas', 'focus areas')}</h2>
                <div className="tag-list">
                  {areas.map(node => (
                    <button key={node.id} className={`tag-button ${selectedId === node.id ? 'selected' : ''}`} style={accent(nodeColor(node.category))} onClick={() => choose(node.id)} aria-pressed={selectedId === node.id} aria-label={`${t('Ver', 'View')} ${node.name}`}>
                      <i aria-hidden="true" /><span>{node.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="pane pane-experience" id="experiencia" aria-label={t('Experiencia', 'Experience')}>
            <header className="pane-bar">
              <span className="pane-title" style={accent(nodeColor('exp'))}><i aria-hidden="true" />{t('experiencia', 'experience')}</span>
              <span className="pane-count">{experience.length}</span>
            </header>
            <div className="pane-body work-list">
              {experience.map(node => {
                const meta = experienceMeta[node.id];
                const org = node.org ?? meta.org;
                return (
                  <button key={node.id} className={`work-row ${selectedId === node.id ? 'selected' : ''}`} style={accent(nodeColor(node.category))} onClick={() => choose(node.id)} aria-pressed={selectedId === node.id} aria-label={`${t('Ver detalle de', 'View details for')} ${node.name} ${t('en', 'at')} ${org}`}>
                    <span className="work-copy">
                      <span className="work-title"><i className="row-dot" aria-hidden="true" /><strong>{node.name}</strong></span>
                      <span className="work-meta"><span>{org}</span><time>{node.period}</time></span>
                      <span className="work-summary">{node.summary ?? meta.summary}</span>
                    </span>
                    <ChevronRight className="row-chevron" size={15} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </section>

          <div className="console-side">
            <section className="pane pane-projects" id="proyectos" aria-label={t('Proyectos', 'Projects')}>
              <header className="pane-bar">
                <span className="pane-title" style={accent(nodeColor('proy'))}><i aria-hidden="true" />{t('proyectos', 'projects')}</span>
                <span className="pane-count">{projects.length}</span>
              </header>
              <div className="pane-body work-list project-list">
                {projects.map(node => {
                  const meta = projectMeta[node.id];
                  return (
                    <button key={node.id} className={`work-row project-row ${selectedId === node.id ? 'selected' : ''}`} style={accent(nodeColor(node.category))} onClick={() => choose(node.id)} aria-pressed={selectedId === node.id} aria-label={`${t('Ver detalle de', 'View details for')} ${node.name}`}>
                      <span className="work-copy">
                        <span className="work-title"><i className="row-dot" aria-hidden="true" /><strong>{node.name}</strong></span>
                        <span className="work-summary">{node.summary ?? meta.summary}</span>
                        <span className="project-stack">{meta.stack.map(item => <span key={item}>{item}</span>)}</span>
                      </span>
                      <ChevronRight className="row-chevron" size={15} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="pane pane-stack" id="stack" aria-label={t('Tecnologías', 'Technologies')}>
              <header className="pane-bar">
                <span className="pane-title" style={accent(nodeColor('tech'))}><i aria-hidden="true" />stack</span>
                <span className="pane-count">{stackCount}</span>
              </header>
              <div className="pane-body stack-groups">
                {groups.map(group => (
                  <div key={group.label} className="stack-group">
                    <span className="stack-label">{t(group.label, group.en)}</span>
                    <div className="tag-list">
                      {group.items.map(node => (
                        <button key={node.id} className={`tag-button ${selectedId === node.id ? 'selected' : ''}`} style={accent(nodeColor(node.category))} onClick={() => choose(node.id)} aria-pressed={selectedId === node.id} aria-label={`${t('Ver', 'View')} ${node.name}`}>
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
        <aside className="detail-panel" hidden={!detailOpen} aria-label={t('Detalle del elemento seleccionado', 'Selected item details')} aria-live="polite">
          <div className="detail-bar">
            <span className="detail-bar-title">{t('detalle', 'details')}://{selected.id}</span>
            <button className="detail-close" onClick={() => setDetailOpen(false)} aria-label={t('Cerrar detalles', 'Close details')}><X size={15} aria-hidden="true" /></button>
          </div>
          <div className="detail-head">
            <div className={`detail-visual ${selected.category === 'me' ? 'is-profile' : ''}`} style={accent(nodeColor(selected.category))}>
              {SelectedIcon ? <SelectedIcon size={26} strokeWidth={1.4} aria-hidden="true" /> : <img src="/me.jpeg" alt="Carlos Huanca" />}
            </div>
            <div className="detail-heading">
              <span className="detail-category" style={accent(nodeColor(selected.category))}><i aria-hidden="true" />{category ? t(category.label, category.en) : t('Sobre mí', 'About me')}</span>
              <h2>{selected.name}</h2>
              {selected.period && <p className="detail-date">{selected.org ?? experienceMeta[selected.id].org} · {selected.period}</p>}
            </div>
          </div>
          <p className="detail-description">{selected.description}</p>
          {selected.moreInfo && <button className="detail-more" onClick={() => openMore(selected.id)}><span>{selected.category === 'me' ? t('Ver perfil', 'View profile') : selected.category === 'proy' ? t('Ver proyecto', 'View project') : t('Ver detalles', 'View details')}</span><ArrowUpRight size={15} aria-hidden="true" /></button>}
          <div className="related-heading"><h3>{t('relacionado', 'related')}</h3><span>{relatedNodes.length}</span></div>
          <div className="related-nodes">{relatedNodes.map(node => <button key={node.id} onClick={() => choose(node.id)} style={accent(nodeColor(node.category))} aria-label={`${t('Ver', 'View')} ${node.name}`}><i aria-hidden="true" /><span>{node.name}</span><ChevronRight size={13} aria-hidden="true" /></button>)}</div>
          {relatedNodes.length === 0 && <p className="detail-description">{t('Sin elementos relacionados.', 'No related items.')}</p>}
        </aside>
      )}

      <footer className="statusline" aria-label={t('Estado del portafolio', 'Portfolio status')}>
        <div className="status-mode">
          <span className="status-mode-block">{t('CONSOLA', 'CONSOLE')}</span>
          <span className="status-file">{t('recorrido.portfolio', 'career.portfolio')}</span>
        </div>
        <div className="status-meta">
          <span className="status-count">{experience.length} exp · {projects.length} {t('proyectos', 'projects')} · {stackCount} stack</span>
        </div>
      </footer>
    </div>
  );
}

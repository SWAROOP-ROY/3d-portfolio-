import { useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Minimize2,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SOFT_SKILLS,
  STATIONS,
  SectionId,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

interface SectionDrawerProps {
  activeSection: SectionId;
  highlightedSkill: string | null;
  onSelectSection: (section: SectionId) => void;
  onSelectSkill: (skill: string | null) => void;
  onCollapse: () => void;
}

export function SectionDrawer({
  activeSection,
  highlightedSkill,
  onSelectSection,
  onSelectSkill,
  onCollapse,
}: SectionDrawerProps) {
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [activePipelineProject, setActivePipelineProject] = useState<string>(PROJECTS[0].id);

  const station = STATIONS.find((s) => s.id === activeSection) ?? STATIONS[0];

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <aside className="content-drawer hud-interactive" aria-label={station.label}>
      <div className="drawer-header">
        <div>
          <div className="drawer-kicker">
            Station {station.code} · {station.label}
          </div>
          <h2 className="drawer-title">
            {activeSection === 'overview' ? PROFILE.name : station.label}
          </h2>
          <p className="drawer-subtitle">
            {activeSection === 'overview' ? PROFILE.role : station.subtitle}
          </p>
        </div>

        <button
          type="button"
          className="hud-btn"
          onClick={onCollapse}
          title="Minimize panel to inspect full 3D scene"
        >
          <Minimize2 size={14} />
          <span>Hide</span>
        </button>
      </div>

      <div className="drawer-body panel-scroll">
        {activeSection === 'overview' && (
          <>
            <div className="glass-card">
              <div className="card-header-row">
                <div>
                  <h3 className="card-title">Professional Summary</h3>
                  <div className="card-meta" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <MapPin size={13} />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>
                <span className="badge">
                  <Sparkles size={12} />
                  MCA ’27
                </span>
              </div>
              <p
                style={{
                  margin: '10px 0 0',
                  fontSize: '0.89rem',
                  lineHeight: 1.6,
                  color: '#cbd5e1',
                }}
              >
                {PROFILE.summary}
              </p>
            </div>

            <div className="glass-card">
              <div className="card-header-row">
                <h3 className="card-title">Quick Launch</h3>
                <span className="card-meta">Click any 3D beacon or shortcut</span>
              </div>
              <div className="cta-row" style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => onSelectSection('projects')}
                >
                  <FolderGit2 size={16} />
                  <span>Explore AI/ML Projects</span>
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => onSelectSection('skills')}
                >
                  <span>Skill Matrix</span>
                </button>
                <a
                  className="secondary-btn"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  className="secondary-btn"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="glass-card">
              <h3 className="card-title">Core Focus Areas</h3>
              <div className="tag-grid" style={{ marginTop: 10 }}>
                {[
                  'Full-Stack Development',
                  'Agentic RAG & LLMs',
                  'Python & Flask',
                  'React & JavaScript',
                  'AI/ML Classification',
                  'AWS & MySQL',
                ].map((focus) => (
                  <span key={focus} className="tech-tag">
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {activeSection === 'experience' && (
          <>
            {EXPERIENCE.map((exp) => (
              <div key={exp.organization} className="glass-card">
                <div className="card-header-row">
                  <div>
                    <h3 className="card-title">{exp.role}</h3>
                    <div className="card-meta">
                      {exp.organization} · {exp.location}
                    </div>
                  </div>
                  <span className="badge">
                    <Briefcase size={12} />
                    {exp.period}
                  </span>
                </div>
                <ul className="bullet-list">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="glass-card">
              <h3 className="card-title">Soft Skills & Languages</h3>
              <div className="tag-grid" style={{ marginTop: 10 }}>
                {SOFT_SKILLS.map((skill) => (
                  <span key={skill} className="tech-tag">
                    {skill}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.82rem',
                      color: '#cbd5e1',
                    }}
                  >
                    <strong style={{ color: '#f8fafc' }}>{lang.name}</strong>
                    <span style={{ color: '#94a3b8' }}>{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeSection === 'projects' && (
          <>
            {PROJECTS.map((project) => {
              const isExpanded = activePipelineProject === project.id;
              return (
                <div key={project.id} className="glass-card">
                  <div className="card-header-row">
                    <div>
                      <h3 className="card-title">{project.title}</h3>
                      <div className="card-meta">{project.subtitle}</div>
                    </div>
                    <span className="badge">{project.roleTag}</span>
                  </div>

                  <div className="tag-grid" style={{ marginTop: 8 }}>
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="bullet-list">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="pipeline-row">
                    {project.architectureStages.map((stage, idx) => (
                      <span key={stage} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <span className="pipeline-step">{stage}</span>
                        {idx < project.architectureStages.length - 1 && (
                          <span className="pipeline-arrow">→</span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="cta-row" style={{ marginTop: 12 }}>
                    <a
                      className="secondary-btn"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={14} />
                      <span>View GitHub Profile</span>
                      <ExternalLink size={13} />
                    </a>
                    <button
                      type="button"
                      className="hud-btn"
                      onClick={() =>
                        setActivePipelineProject(isExpanded ? '' : project.id)
                      }
                    >
                      <span>{isExpanded ? 'Focused' : 'Focus Architecture'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {activeSection === 'skills' && (
          <>
            <div className="glass-card">
              <div className="card-header-row">
                <div>
                  <h3 className="card-title">Interactive 3D Skill Constellation</h3>
                  <div className="card-meta">
                    Click any skill below or in the 3D orbit to spotlight its node
                  </div>
                </div>
                {highlightedSkill && (
                  <button
                    type="button"
                    className="hud-btn active"
                    onClick={() => onSelectSkill(null)}
                  >
                    Clear: {highlightedSkill}
                  </button>
                )}
              </div>

              <div className="tag-grid" style={{ marginTop: 10 }}>
                {['All', ...TECHNICAL_SKILLS.map((g) => g.category)].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`hud-btn ${skillFilter === cat ? 'active' : ''}`}
                    onClick={() => setSkillFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {TECHNICAL_SKILLS.filter(
              (group) => skillFilter === 'All' || group.category === skillFilter
            ).map((group) => (
              <div key={group.category} className="glass-card">
                <h3 className="card-title">{group.category}</h3>
                <div className="tag-grid" style={{ marginTop: 10 }}>
                  {group.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`tech-tag ${highlightedSkill === item ? 'highlighted' : ''}`}
                      style={{ cursor: 'pointer' }}
                      onClick={() =>
                        onSelectSkill(highlightedSkill === item ? null : item)
                      }
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}

        {activeSection === 'achievements' && (
          <>
            {ACHIEVEMENTS.map((ach) => (
              <div key={ach.title} className="glass-card">
                <div className="card-header-row">
                  <div>
                    <h3 className="card-title">{ach.title}</h3>
                  </div>
                  <span className="badge">
                    <Award size={12} />
                    {ach.tag}
                  </span>
                </div>
                <p
                  style={{
                    margin: '8px 0 0',
                    fontSize: '0.86rem',
                    lineHeight: 1.55,
                    color: '#cbd5e1',
                  }}
                >
                  {ach.description}
                </p>
              </div>
            ))}
          </>
        )}

        {activeSection === 'contact' && (
          <>
            <div className="glass-card">
              <div className="card-header-row">
                <h3 className="card-title">Education</h3>
                <span className="badge">
                  <GraduationCap size={12} />
                  Academic Path
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 10 }}>
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    style={{
                      padding: 12,
                      borderRadius: 12,
                      background: 'rgba(2, 6, 23, 0.45)',
                      border: '1px solid rgba(148, 163, 184, 0.12)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <strong style={{ fontSize: '0.92rem', color: '#f8fafc' }}>
                        {edu.degree}
                      </strong>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.74rem',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        {edu.timeline}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: 4 }}>
                      {edu.institution} · {edu.location}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card">
              <h3 className="card-title">Direct Channels</h3>
              <p className="card-meta" style={{ marginTop: 4 }}>
                {PROFILE.location}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <a className="primary-btn" href={`mailto:${PROFILE.email}`}>
                    <Mail size={15} />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    className="hud-btn"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                  >
                    {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === 'email' ? 'Copied' : 'Copy Email'}</span>
                  </button>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <a className="secondary-btn" href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>
                    <Phone size={15} />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    className="hud-btn"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  >
                    {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === 'phone' ? 'Copied' : 'Copy Phone'}</span>
                  </button>
                </div>

                <div className="cta-row" style={{ marginTop: 4 }}>
                  <a
                    className="secondary-btn"
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={15} />
                    <span>{PROFILE.githubDisplay}</span>
                    <ExternalLink size={13} />
                  </a>
                  <a
                    className="secondary-btn"
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin size={15} />
                    <span>LinkedIn</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}

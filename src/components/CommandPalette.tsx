import { useEffect, useState } from 'react';
import { Command, ExternalLink, Search, X } from 'lucide-react';
import {
  ALL_SKILL_NODES,
  PROFILE,
  STATIONS,
  SectionId,
} from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectSection: (section: SectionId) => void;
  onSelectSkill: (skill: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectSection,
  onSelectSkill,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filteredStations = STATIONS.filter(
    (s) =>
      s.label.toLowerCase().includes(q) ||
      s.shortLabel.toLowerCase().includes(q) ||
      s.subtitle.toLowerCase().includes(q)
  );
  const filteredSkills = ALL_SKILL_NODES.filter(
    (s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
  ).slice(0, 6);

  return (
    <div className="cmd-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="cmd-box" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={16} color="#94a3b8" />
          <input
            autoFocus
            className="cmd-input"
            placeholder="Jump to 3D station, skill, or link..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="hud-btn" onClick={onClose} aria-label="Close">
            <X size={14} />
          </button>
        </div>

        <div className="cmd-list panel-scroll">
          {filteredStations.map((st) => (
            <button
              key={st.id}
              type="button"
              className="cmd-item"
              onClick={() => {
                onSelectSection(st.id);
                onClose();
              }}
            >
              <span>
                <strong style={{ color: 'var(--accent-primary)', marginRight: 8 }}>
                  {st.code}
                </strong>
                {st.label} — <span style={{ color: '#94a3b8' }}>{st.subtitle}</span>
              </span>
              <Command size={13} color="#64748b" />
            </button>
          ))}

          {filteredSkills.map((sk) => (
            <button
              key={sk.name}
              type="button"
              className="cmd-item"
              onClick={() => {
                onSelectSkill(sk.name);
                onClose();
              }}
            >
              <span>
                Skill: <strong>{sk.name}</strong>{' '}
                <span style={{ color: '#94a3b8' }}>({sk.category})</span>
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--accent-primary)' }}>
                3D Node
              </span>
            </button>
          ))}

          <a
            className="cmd-item"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <span>Open GitHub ({PROFILE.githubDisplay})</span>
            <ExternalLink size={13} color="#64748b" />
          </a>

          <a
            className="cmd-item"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <span>Open LinkedIn Profile</span>
            <ExternalLink size={13} color="#64748b" />
          </a>
        </div>
      </div>
    </div>
  );
}

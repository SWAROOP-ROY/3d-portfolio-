import { useEffect, useState } from 'react';
import {
  Command,
  Eye,
  Orbit,
  Pause,
  Play,
  Zap,
} from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { HoverTooltipInfo, PortfolioScene3D } from './components/PortfolioScene3D';
import { SectionDrawer } from './components/SectionDrawer';
import {
  AccentTheme,
  PROFILE,
  STATIONS,
  SectionId,
  THEME_PALETTES,
} from './data/portfolioData';

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [accentTheme, setAccentTheme] = useState<AccentTheme>('cyan');
  const [autoOrbit, setAutoOrbit] = useState<boolean>(true);
  const [warpPulse, setWarpPulse] = useState<boolean>(false);
  const [panelOpen, setPanelOpen] = useState<boolean>(true);
  const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);
  const [hoverTooltip, setHoverTooltip] = useState<HoverTooltipInfo | null>(null);
  const [cmdOpen, setCmdOpen] = useState<boolean>(false);
  const [webglError, setWebglError] = useState<boolean>(false);

  const palette = THEME_PALETTES[accentTheme];

  // Sync CSS accent variables when user switches theme
  useEffect(() => {
    document.documentElement.style.setProperty('--accent-primary', palette.primaryHex);
    document.documentElement.style.setProperty('--accent-secondary', palette.secondaryHex);
  }, [palette]);

  // Keyboard shortcuts: Ctrl/Cmd+K for quick jump, 1-6 for stations, Esc to close palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      } else if (!cmdOpen && /^[1-6]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (STATIONS[idx]) {
          setActiveSection(STATIONS[idx].id);
          setPanelOpen(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cmdOpen]);

  const handleSelectSection = (section: SectionId) => {
    setActiveSection(section);
    setPanelOpen(true);
  };

  const handleSelectSkillFrom3D = (skillName: string) => {
    setHighlightedSkill(skillName);
    setActiveSection('skills');
    setPanelOpen(true);
  };

  const currentStation = STATIONS.find((s) => s.id === activeSection) ?? STATIONS[0];

  return (
    <div className="app-shell">
      {!webglError ? (
        <PortfolioScene3D
          activeSection={activeSection}
          palette={palette}
          autoOrbit={autoOrbit}
          warpPulse={warpPulse}
          highlightedSkill={highlightedSkill}
          panelOpen={panelOpen}
          onSelectSection={handleSelectSection}
          onSelectSkill={handleSelectSkillFrom3D}
          onHoverChange={setHoverTooltip}
          onWebGLError={() => setWebglError(true)}
        />
      ) : (
        <div
          className="canvas-layer"
          style={{
            display: 'grid',
            placeItems: 'center',
            color: '#94a3b8',
            fontFamily: 'var(--font-mono)',
          }}
        >
          WebGL unavailable on this device — interactive HUD mode active.
        </div>
      )}

      {hoverTooltip && (
        <div
          className="canvas-tooltip"
          style={{ left: hoverTooltip.x, top: hoverTooltip.y }}
        >
          <div style={{ fontWeight: 700, color: palette.primaryHex }}>
            {hoverTooltip.title}
          </div>
          <div style={{ color: '#cbd5e1', fontSize: '0.68rem', marginTop: 2 }}>
            {hoverTooltip.subtitle}
          </div>
        </div>
      )}

      <div className="hud-overlay">
        {/* Top Bar */}
        <header className="top-bar">
          <button
            type="button"
            className="brand-pill hud-interactive"
            onClick={() => handleSelectSection('overview')}
          >
            <span className="brand-orb" />
            <div style={{ textAlign: 'left' }}>
              <div className="brand-title">{PROFILE.name}</div>
              <div className="brand-sub">3D Interactive Portfolio · MCA ’27</div>
            </div>
          </button>

          <div className="top-actions hud-interactive">
            <button
              type="button"
              className={`hud-btn ${autoOrbit ? 'active' : ''}`}
              onClick={() => setAutoOrbit((v) => !v)}
              title="Toggle orbital camera rotation"
            >
              {autoOrbit ? <Pause size={13} /> : <Play size={13} />}
              <span>{autoOrbit ? 'Orbit On' : 'Orbit Off'}</span>
            </button>

            <button
              type="button"
              className={`hud-btn ${warpPulse ? 'active' : ''}`}
              onClick={() => setWarpPulse((v) => !v)}
              title="Boost core & constellation velocity"
            >
              <Zap size={13} />
              <span>{warpPulse ? 'Hyperdrive' : 'Cruise'}</span>
            </button>

            {!panelOpen && (
              <button
                type="button"
                className="hud-btn active"
                onClick={() => setPanelOpen(true)}
              >
                <Eye size={13} />
                <span>Show Panel</span>
              </button>
            )}

            <button
              type="button"
              className="hud-btn"
              onClick={() => setCmdOpen(true)}
              title="Quick Navigation (Ctrl+K)"
            >
              <Command size={13} />
              <span>Ctrl+K</span>
            </button>

            <div className="theme-dots" aria-label="Accent color theme">
              {(Object.keys(THEME_PALETTES) as AccentTheme[]).map((key) => {
                const p = THEME_PALETTES[key];
                return (
                  <button
                    key={key}
                    type="button"
                    className={`theme-dot ${accentTheme === key ? 'selected' : ''}`}
                    style={{ background: p.primaryHex }}
                    title={p.label}
                    aria-label={p.label}
                    onClick={() => setAccentTheme(key)}
                  />
                );
              })}
            </div>
          </div>
        </header>

        {/* Middle Stage */}
        <main className="main-stage">
          <div className="left-telemetry">
            <div className="telemetry-card">
              <div className="telemetry-label">
                Active Beacon · {currentStation.code}
              </div>
              <h1 className="telemetry-heading">{currentStation.label}</h1>
              <p className="telemetry-copy">{currentStation.subtitle}</p>
            </div>

            <div className="hint-chip">
              <Orbit size={14} color={palette.primaryHex} />
              <span>Drag to orbit · Scroll to zoom · Click 3D nodes</span>
            </div>
          </div>

          {panelOpen && (
            <SectionDrawer
              activeSection={activeSection}
              highlightedSkill={highlightedSkill}
              onSelectSection={handleSelectSection}
              onSelectSkill={setHighlightedSkill}
              onCollapse={() => setPanelOpen(false)}
            />
          )}
        </main>

        {/* Bottom Dock */}
        <footer className="bottom-dock-wrap">
          <nav className="station-dock hud-interactive" aria-label="Portfolio sections">
            {STATIONS.map((station) => (
              <button
                key={station.id}
                type="button"
                className={`dock-item ${activeSection === station.id ? 'active' : ''}`}
                onClick={() => handleSelectSection(station.id)}
              >
                <span className="dock-code">{station.code}</span>
                <span>{station.shortLabel}</span>
              </button>
            ))}
          </nav>
        </footer>
      </div>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onSelectSection={handleSelectSection}
        onSelectSkill={handleSelectSkillFrom3D}
      />
    </div>
  );
}

export default App;

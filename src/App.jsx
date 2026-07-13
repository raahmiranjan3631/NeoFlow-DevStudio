import { useState, useRef } from 'react';
import CodeGraph from './components/CodeGraph';
import AICopilot from './components/AICopilot';
import RenderConsole from './components/RenderConsole';
import PrototypingSandbox from './components/PrototypingSandbox';

// Custom Minimalist SVG Icons (Thicker 2px stroke, Radix-style)
const SandboxIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const CopilotIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
  </svg>
);

const DeployIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);

const InfoIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

function App() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [activeRightTab, setActiveRightTab] = useState('sandbox'); // sandbox | copilot | render
  const onAddNodeRef = useRef(null);

  const handleAddNode = (name, type, details, parentId) => {
    if (onAddNodeRef.current) {
      onAddNodeRef.current(name, type, details, parentId);
    }
  };

  return (
    <div className="workspace-grid">
      {/* 1. Left Sidebar Navigation */}
      <aside className="sidebar">
        {/* macOS Chrome Header Dots */}
        <div className="mac-chrome-bar">
          <span className="mac-dot" style={{ backgroundColor: '#FF5F56' }} />
          <span className="mac-dot" style={{ backgroundColor: '#FFBD2E' }} />
          <span className="mac-dot" style={{ backgroundColor: '#27C93F' }} />
        </div>

        {/* Workspace Title */}
        <div style={{
          height: '64px',
          borderBottom: '1px solid var(--border-divider)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          gap: '10px'
        }}>
          <div style={{
            background: 'var(--text-main)',
            width: '28px',
            height: '28px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--bg-canvas)',
            fontWeight: 'bold',
            fontSize: '13px',
            fontFamily: 'var(--font-mono)'
          }}>
            N
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontFamily: 'var(--font-serif)', letterSpacing: '-0.01em' }}>NeoFlow</h1>
            <p style={{ fontSize: '9px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              DevStudio v1.0
            </p>
          </div>
        </div>

        {/* Navigation Workspace Switchers */}
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          <span style={{ fontSize: '9px', fontWeight: 'bold', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
            Workspaces
          </span>
          
          <button 
            className={`btn-secondary ${activeRightTab === 'sandbox' ? 'active' : ''}`}
            onClick={() => setActiveRightTab('sandbox')}
            style={{
              justifyContent: 'flex-start',
              background: activeRightTab === 'sandbox' ? 'var(--bg-muted)' : 'transparent',
              borderColor: activeRightTab === 'sandbox' ? 'var(--text-main)' : 'transparent',
              color: 'var(--text-main)',
              padding: '8px 10px',
              fontSize: '12px'
            }}
          >
            <SandboxIcon />
            Base44 Sandbox
          </button>

          <button 
            className={`btn-secondary ${activeRightTab === 'copilot' ? 'active' : ''}`}
            onClick={() => setActiveRightTab('copilot')}
            style={{
              justifyContent: 'flex-start',
              background: activeRightTab === 'copilot' ? 'var(--bg-muted)' : 'transparent',
              borderColor: activeRightTab === 'copilot' ? 'var(--text-main)' : 'transparent',
              color: 'var(--text-main)',
              padding: '8px 10px',
              fontSize: '12px'
            }}
          >
            <CopilotIcon />
            Sarvam AI Copilot
          </button>

          <button 
            className={`btn-secondary ${activeRightTab === 'render' ? 'active' : ''}`}
            onClick={() => setActiveRightTab('render')}
            style={{
              justifyContent: 'flex-start',
              background: activeRightTab === 'render' ? 'var(--bg-muted)' : 'transparent',
              borderColor: activeRightTab === 'render' ? 'var(--text-main)' : 'transparent',
              color: 'var(--text-main)',
              padding: '8px 10px',
              fontSize: '12px'
            }}
          >
            <DeployIcon />
            Render Deployment
          </button>

          {/* HACKHAZARDS '26 Card (Clean, Bento styled, Warm pastel outline) */}
          <div style={{
            marginTop: 'auto',
            padding: '16px',
            background: 'var(--bg-canvas)',
            border: '1px solid var(--border-divider)',
            borderRadius: '8px',
            fontSize: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', color: 'var(--pastel-blue-text)', fontWeight: 'bold' }}>
              <InfoIcon />
              <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.04em', fontFamily: 'var(--font-mono)' }}>HACKHAZARDS 2026</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Developer Tools & Software Infrastructure project. We integrate graph models, translations, cloud monitors, and rapid prototyping.
            </p>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div style={{
          padding: '12px 16px',
          borderTop: '1px solid var(--border-divider)',
          fontSize: '11px',
          color: 'var(--text-secondary)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'var(--font-mono)'
        }}>
          <span>STATUS: ACTIVE</span>
          <span style={{ color: 'var(--pastel-green-text)', fontWeight: 'bold' }}>ONLINE</span>
        </div>
      </aside>

      {/* 2. Center Graph Area */}
      <main className="main-stage">
        {/* macOS Chrome Header Dots */}
        <div className="mac-chrome-bar" style={{ borderBottom: '1px solid var(--border-divider)' }}>
          <span className="mac-dot" />
          <span className="mac-dot" />
          <span className="mac-dot" />
          <span style={{ fontSize: '11px', color: 'var(--text-secondary)', marginLeft: '12px', fontFamily: 'var(--font-mono)' }}>graph_visualizer_auradb.cy</span>
        </div>
        <CodeGraph 
          selectedNode={selectedNode} 
          setSelectedNode={setSelectedNode} 
          onAddNodeRef={onAddNodeRef} 
        />
      </main>

      {/* 3. Right Sidebar Workspace Details */}
      <section className="right-panel">
        {/* macOS Chrome Header Dots */}
        <div className="mac-chrome-bar">
          <span className="mac-dot" />
          <span className="mac-dot" />
          <span className="mac-dot" />
          <span style={{ fontSize: '11px', color: 'var(--text-secondary)', marginLeft: '12px', fontFamily: 'var(--font-mono)' }}>panel_inspector.js</span>
        </div>

        <div style={{ flex: 1, overflow: 'hidden' }}>
          {activeRightTab === 'sandbox' && (
            <PrototypingSandbox onAddNode={handleAddNode} />
          )}
          {activeRightTab === 'copilot' && (
            <AICopilot selectedNode={selectedNode} />
          )}
          {activeRightTab === 'render' && (
            <RenderConsole />
          )}
        </div>

        {/* Bottom tab buttons */}
        <div style={{
          height: '52px',
          borderTop: '1px solid var(--border-divider)',
          background: 'var(--bg-surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '0 8px'
        }}>
          <button 
            onClick={() => setActiveRightTab('sandbox')}
            style={{
              fontSize: '10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: activeRightTab === 'sandbox' ? 'var(--text-main)' : 'var(--text-secondary)',
              gap: '2px',
              fontFamily: 'var(--font-mono)',
              fontWeight: activeRightTab === 'sandbox' ? 'bold' : 'normal'
            }}
          >
            <SandboxIcon />
            SANDBOX
          </button>
          <button 
            onClick={() => setActiveRightTab('copilot')}
            style={{
              fontSize: '10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: activeRightTab === 'copilot' ? 'var(--text-main)' : 'var(--text-secondary)',
              gap: '2px',
              fontFamily: 'var(--font-mono)',
              fontWeight: activeRightTab === 'copilot' ? 'bold' : 'normal'
            }}
          >
            <CopilotIcon />
            COPILOT
          </button>
          <button 
            onClick={() => setActiveRightTab('render')}
            style={{
              fontSize: '10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: activeRightTab === 'render' ? 'var(--text-main)' : 'var(--text-secondary)',
              gap: '2px',
              fontFamily: 'var(--font-mono)',
              fontWeight: activeRightTab === 'render' ? 'bold' : 'normal'
            }}
          >
            <DeployIcon />
            DEPLOY
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;

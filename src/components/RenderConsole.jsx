import React, { useState, useEffect, useRef } from 'react';

const BUILD_STEPS = [
  { label: 'Receive Commit trigger', status: 'done' },
  { label: 'Provisioning isolated instance', status: 'done' },
  { label: 'Installing packages & node_modules', status: 'done' },
  { label: 'Compiling Vite production bundle', status: 'done' },
  { label: 'Running static analysis lint audits', status: 'done' },
  { label: 'Starting Render HTTP Router proxy', status: 'done' },
  { label: 'Service Health check passed successfully', status: 'done' }
];

const LOG_MOCK = [
  '==> Starting build for project-2...',
  '==> Cloning Git repository branch "main"...',
  '==> Using Node version v20.11.0',
  '==> Running command: npm install',
  'added 24 packages in 12s',
  '==> Running command: npm run build',
  'vite building for production...',
  '✓ 34 modules transformed.',
  'dist/index.html                  0.42 kB',
  'dist/assets/index.css            4.61 kB',
  'dist/assets/index.js           230.37 kB',
  '✓ built in 0.89s',
  '==> Uploading build assets archive...',
  '==> Deploying to Render global edge network...',
  '==> Launching server instance: srv-chm2a1cb...',
  '==> Service port 3000 listening successfully.',
  '==> Checking instance path: "/"... [200 OK]',
  '==> Live URL: https://neoflow-devstudio.onrender.com'
];

// Custom 2px-stroke SVG icons
const ServerIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </svg>
);

const DeployIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

const CpuIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <line x1="9" y1="9" x2="9.01" y2="9" /><line x1="9" y1="15" x2="9.01" y2="15" />
    <line x1="15" y1="9" x2="15.01" y2="9" /><line x1="15" y1="15" x2="15.01" y2="15" />
    <line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="15" x2="23" y2="15" />
    <line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="15" x2="4" y2="15" />
  </svg>
);

const DiskIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="12" x2="2" y2="12" />
    <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    <line x1="6" y1="16" x2="6.01" y2="16" /><line x1="10" y1="16" x2="10.01" y2="16" />
  </svg>
);

const CheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function RenderConsole() {
  const [deployState, setDeployState] = useState('live'); // idle | deploying | live
  const [currentStep, setCurrentStep] = useState(6);
  const [logs, setLogs] = useState(LOG_MOCK);
  const [metrics, setMetrics] = useState({ cpu: 14, mem: 122 });
  
  const canvasRef = useRef(null);
  const logsEndRef = useRef(null);

  const triggerRedeploy = () => {
    if (deployState === 'deploying') return;
    setDeployState('deploying');
    setCurrentStep(0);
    setLogs(['==> Re-deployment requested by user. Queueing build...']);
    
    let step = 0;
    const interval = setInterval(() => {
      if (step < BUILD_STEPS.length) {
        setCurrentStep(step);
        const linesToAdd = [];
        if (step === 0) linesToAdd.push(LOG_MOCK[0], LOG_MOCK[1]);
        if (step === 1) linesToAdd.push(LOG_MOCK[2]);
        if (step === 2) linesToAdd.push(LOG_MOCK[3], LOG_MOCK[4]);
        if (step === 3) linesToAdd.push(LOG_MOCK[5], LOG_MOCK[6], LOG_MOCK[7], LOG_MOCK[8], LOG_MOCK[9], LOG_MOCK[10]);
        if (step === 4) linesToAdd.push(LOG_MOCK[11], LOG_MOCK[12]);
        if (step === 5) linesToAdd.push(LOG_MOCK[13], LOG_MOCK[14], LOG_MOCK[15]);
        if (step === 6) linesToAdd.push(LOG_MOCK[16], LOG_MOCK[17]);
        
        setLogs(prev => [...prev, ...linesToAdd]);
        step++;
      } else {
        clearInterval(interval);
        setDeployState('live');
      }
    }, 1200);
  };

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Clean Line graph rendering on bone-white grid canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let offset = 0;
    
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Canvas background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid lines
      ctx.strokeStyle = '#F1F1F0';
      ctx.lineWidth = 1;
      for (let i = 20; i < canvas.width; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 15; i < canvas.height; i += 15) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw CPU line (Off-Black / Charcoal)
      ctx.strokeStyle = '#1A1A1A';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const y = 30 + Math.sin(x * 0.05 + offset) * 10 + Math.cos(x * 0.02) * 4;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw Memory line (Muted Pastel Purple)
      ctx.strokeStyle = '#8B5CF6';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const y = 48 + Math.cos(x * 0.03 + offset * 0.6) * 6 + Math.sin(x * 0.01) * 2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      offset += 0.04;
      
      if (Math.random() < 0.08) {
        setMetrics({
          cpu: Math.floor(8 + Math.random() * 15),
          mem: Math.floor(118 + Math.random() * 6)
        });
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', borderBottom: '1px solid var(--border-divider)' }}>
      {/* Header */}
      <div style={{
        height: '48px',
        borderBottom: '1px solid var(--border-divider)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        justifyContent: 'space-between',
        background: 'var(--bg-canvas)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ServerIcon />
          <span style={{ fontSize: '12px', fontWeight: 600 }}>Render Deployment</span>
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: deployState === 'deploying' ? 'var(--pastel-yellow-text)' : 'var(--pastel-green-text)',
            boxShadow: `0 0 6px ${deployState === 'deploying' ? 'var(--pastel-yellow-text)' : 'var(--pastel-green-text)'}`
          }} />
          <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
            {deployState}
          </span>
        </div>
      </div>

      {/* Main Panel Body */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '16px', gap: '14px', overflow: 'hidden' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontSize: '12px', fontWeight: 'bold' }}>Instance srv-chm2a1cb</h4>
            <a href="https://neoflow-devstudio.onrender.com" target="_blank" rel="noreferrer" style={{ fontSize: '11px', color: 'var(--pastel-blue-text)', textDecoration: 'none', fontFamily: 'var(--font-mono)' }}>
              neoflow-devstudio.onrender.com
            </a>
          </div>
          <button 
            className="btn-secondary" 
            onClick={triggerRedeploy} 
            disabled={deployState === 'deploying'}
            style={{ fontSize: '11px', padding: '6px 12px', gap: '4px' }}
          >
            <DeployIcon /> Manual Deploy
          </button>
        </div>

        {/* Build Pipeline Checklist */}
        <div style={{
          padding: '12px',
          background: 'var(--bg-muted)',
          border: '1px solid var(--border-divider)',
          borderRadius: '6px',
          fontSize: '11px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
            <span>Build Pipeline</span>
            <span>{Math.floor(((currentStep + 1) / BUILD_STEPS.length) * 100)}%</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {BUILD_STEPS.map((step, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: idx <= currentStep ? 1 : 0.45 }}>
                <span style={{ display: 'flex', color: idx <= currentStep ? 'var(--pastel-green-text)' : 'var(--text-muted)' }}><CheckIcon /></span>
                <span style={{ color: idx === currentStep ? 'var(--text-main)' : 'var(--text-secondary)', fontWeight: idx === currentStep ? '600' : '400' }}>{step.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CPU & Storage Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-divider)',
            padding: '8px 10px',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <CpuIcon />
            <div>
              <div style={{ fontSize: '9px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>CPU Load</div>
              <div style={{ fontSize: '13px', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>{metrics.cpu}%</div>
            </div>
          </div>
          <div style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-divider)',
            padding: '8px 10px',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <DiskIcon />
            <div>
              <div style={{ fontSize: '9px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Memory</div>
              <div style={{ fontSize: '13px', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>{metrics.mem} MB</div>
            </div>
          </div>
        </div>

        {/* Live Line Graph Canvas */}
        <div style={{ height: '70px', border: '1px solid var(--border-divider)', borderRadius: '6px', overflow: 'hidden' }}>
          <canvas ref={canvasRef} width="350" height="70" style={{ width: '100%', height: '100%', display: 'block' }} />
        </div>

        {/* Logs Terminal */}
        <div className="terminal-window" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {logs.map((log, idx) => (
            <div 
              key={idx} 
              style={{
                color: log.startsWith('==>') ? 'var(--pastel-blue-text)' : log.startsWith('✓') ? 'var(--pastel-green-text)' : 'var(--text-main)',
                fontFamily: 'var(--font-mono)'
              }}
            >
              {log}
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>
      </div>
    </div>
  );
}

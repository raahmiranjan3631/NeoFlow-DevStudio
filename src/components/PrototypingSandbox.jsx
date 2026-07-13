import React, { useState } from 'react';

const PROMPT_PRESETS = [
  {
    title: 'User API',
    prompt: 'Create /api/users/profile GET endpoint checking JWT headers',
    type: 'endpoint',
    targetFile: 'profileRoute.js',
    code: `// Generated via Base44 Vibe-Coding Engine
import express from 'express';
import { verifyToken } from './auth.js';
import { queryUserGraph } from './database.js';

const router = express.Router();

router.get('/profile', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const userProfile = await queryUserGraph(userId);
    res.status(200).json({ success: true, profile: userProfile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;`
  },
  {
    title: 'Neo4j Schema',
    prompt: 'Scaffold Project node model with relational Cypher drivers',
    type: 'class',
    targetFile: 'ProjectNode.js',
    code: `// Generated via Base44 Vibe-Coding Engine
import { getDriver } from './database.js';

export class ProjectNode {
  static async create({ name, theme, creator }) {
    const driver = getDriver();
    const session = driver.session();
    try {
      const result = await session.run(
        \`CREATE (p:Project {
          id: randomUUID(),
          name: $name,
          theme: $theme,
          creator: $creator,
          createdAt: timestamp()
        }) RETURN p\`,
        { name, theme, creator }
      );
      return result.records[0].get('p').properties;
    } finally {
      await session.close();
    }
  }
}`
  }
];

// Custom 2px-stroke SVG icons
const SparkleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
  </svg>
);

const FileIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const GenerateIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const CodeIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const CheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const SpinIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

export default function PrototypingSandbox({ onAddNode }) {
  const [prompt, setPrompt] = useState('');
  const [nodeType, setNodeType] = useState('file');
  const [targetFile, setTargetFile] = useState('newComponent.jsx');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [success, setSuccess] = useState(false);

  const handlePreset = (preset) => {
    setPrompt(preset.prompt);
    setNodeType(preset.type);
    setTargetFile(preset.targetFile);
    setGeneratedCode(preset.code);
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!prompt.trim() || !targetFile.trim()) return;

    setIsGenerating(true);
    setSuccess(false);

    setTimeout(() => {
      if (!generatedCode) {
        setGeneratedCode(`// Generated via Base44 Vibe-Coding Engine
// Prompt: "${prompt}"
// Created file: ${targetFile}

import React from 'react';
import { queryUserGraph } from '../database.js';

export default function GeneratedComponent() {
  const [data, setData] = React.useState(null);
  
  React.useEffect(() => {
    console.log("Loading module relationships...");
  }, []);

  return (
    <div className="sandbox-element">
      <h3>Module ${targetFile} Active</h3>
    </div>
  );
}`);
      }

      setIsGenerating(false);
      setSuccess(true);
      
      if (onAddNode) {
        onAddNode(targetFile, nodeType, `Base44 Generated file: ${prompt}`, 'app');
      }
    }, 1000);
  };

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
          <SparkleIcon />
          <span style={{ fontSize: '12px', fontWeight: 600 }}>Base44 Sandbox</span>
        </div>
        <div style={{
          fontSize: '9px',
          color: 'var(--pastel-green-text)',
          background: 'var(--pastel-green-bg)',
          border: '1px solid rgba(52, 101, 56, 0.1)',
          padding: '2px 6px',
          borderRadius: '4px',
          fontWeight: 'bold',
          fontFamily: 'var(--font-mono)'
        }}>
          RAPID ENGINE
        </div>
      </div>

      {/* Main Sandbox Panel */}
      <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px', overflowY: 'auto' }}>
        
        {/* Preset clickers */}
        <div>
          <span style={{ fontSize: '9px', fontWeight: 'bold', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Preset Demos
          </span>
          <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
            {PROMPT_PRESETS.map((preset, i) => (
              <button 
                key={i} 
                className="btn-secondary" 
                onClick={() => handlePreset(preset)}
                style={{ fontSize: '11px', padding: '5px 10px', gap: '4px' }}
              >
                <FileIcon />
                {preset.title}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <label style={{ fontSize: '9px', fontWeight: 'bold', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
              Prompt Description
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to build..."
              style={{
                width: '100%',
                height: '70px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-divider)',
                borderRadius: '6px',
                padding: '8px',
                fontSize: '12px',
                color: 'var(--text-main)',
                resize: 'none',
                outline: 'none'
              }}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div>
              <label style={{ fontSize: '9px', fontWeight: 'bold', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                File Name
              </label>
              <input
                type="text"
                value={targetFile}
                onChange={(e) => setTargetFile(e.target.value)}
                placeholder="e.g. authRoute.js"
                style={{
                  width: '100%',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-divider)',
                  borderRadius: '6px',
                  padding: '6px 8px',
                  fontSize: '12px',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '9px', fontWeight: 'bold', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                Node Type
              </label>
              <select
                value={nodeType}
                onChange={(e) => setNodeType(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-divider)',
                  borderRadius: '6px',
                  padding: '6px 8px',
                  fontSize: '12px',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              >
                <option value="file">Local File</option>
                <option value="endpoint">REST API Endpoint</option>
                <option value="class">Class Object</option>
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            disabled={isGenerating}
            style={{ width: '100%', padding: '8px', justifyContent: 'center' }}
          >
            {isGenerating ? (
              <>
                <SpinIcon style={{ animation: 'spin-slow 2s linear infinite' }} /> Vibe Coding...
              </>
            ) : (
              <>
                <GenerateIcon /> Inject to Graph
              </>
            )}
          </button>
        </form>

        {/* Output Code box */}
        {generatedCode && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '120px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span style={{ fontSize: '9px', fontWeight: 'bold', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CodeIcon /> GENERATED SOURCE CODE
              </span>
              {success && (
                <span style={{ fontSize: '9px', color: 'var(--pastel-green-text)', display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>
                  <CheckIcon /> INJECTED SUCCESS
                </span>
              )}
            </div>
            
            <div className="editor-panel" style={{
              flex: 1,
              padding: '12px',
              color: 'var(--text-main)',
              overflowY: 'auto',
              whiteSpace: 'pre',
              textAlign: 'left'
            }}>
              {generatedCode}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

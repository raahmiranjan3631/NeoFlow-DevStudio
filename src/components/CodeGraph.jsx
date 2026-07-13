import React, { useState, useEffect, useRef } from 'react';

const INITIAL_NODES = [
  { id: 'app', name: 'App.jsx', type: 'file', group: 'frontend', x: 200, y: 150, details: 'Main client routing and dashboard shell.' },
  { id: 'graph', name: 'CodeGraph.jsx', type: 'file', group: 'frontend', x: 120, y: 250, details: 'Interactive dependency visualizer using physical spring layouts.' },
  { id: 'authService', name: 'auth.js', type: 'file', group: 'backend', x: 350, y: 180, details: 'Authentication and token verification utilities.' },
  { id: 'db', name: 'database.js', type: 'file', group: 'database', x: 420, y: 320, details: 'Neo4j AuraDB driver connection session manager.' },
  { id: 'userSchema', name: 'UserNode', type: 'class', group: 'database', x: 500, y: 240, details: 'User node database properties mapping.' },
  { id: 'apiAuth', name: '/api/auth/login', type: 'endpoint', group: 'backend', x: 280, y: 80, details: 'REST endpoint processing user auth.' },
  { id: 'sarvam', name: 'sarvamApi.js', type: 'file', group: 'integrations', x: 480, y: 100, details: 'Client wrapper for Sarvam AI Indic voice synthesis APIs.' },
];

const INITIAL_LINKS = [
  { source: 'app', target: 'graph', type: 'IMPORTS' },
  { source: 'app', target: 'authService', type: 'CALLS' },
  { source: 'authService', target: 'db', type: 'WRITES_TO' },
  { source: 'db', target: 'userSchema', type: 'MODELS' },
  { source: 'apiAuth', target: 'authService', type: 'USES' },
  { source: 'authService', target: 'sarvam', type: 'TRANSLATES_WITH' },
];

// Custom 2px-stroke SVG elements
const SearchIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const RefreshIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

const ExecuteIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

export default function CodeGraph({ selectedNode, setSelectedNode, onAddNodeRef }) {
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [links, setLinks] = useState(INITIAL_LINKS);
  const [searchQuery, setSearchQuery] = useState('');
  const [draggingNode, setDraggingNode] = useState(null);
  const [cypherQuery, setCypherQuery] = useState('MATCH (n) RETURN n LIMIT 25');
  const containerRef = useRef(null);

  // Expose function to inject a node from the Base44 Sandbox
  useEffect(() => {
    if (onAddNodeRef) {
      onAddNodeRef.current = (newNodeName, type, details, sourceNodeId) => {
        const id = newNodeName.toLowerCase().replace(/[^a-z0-9]/g, '_');
        if (nodes.some(n => n.id === id)) return;

        const sourceNode = nodes.find(n => n.id === sourceNodeId) || nodes[0];
        
        const newNode = {
          id,
          name: newNodeName,
          type: type || 'file',
          group: 'generated',
          x: sourceNode.x + (Math.random() - 0.5) * 80,
          y: sourceNode.y + 100,
          details: details || 'Injected module from Sandbox.'
        };

        const newLink = {
          source: sourceNodeId || 'app',
          target: id,
          type: 'INJECTED'
        };

        setNodes(prev => [...prev, newNode]);
        setLinks(prev => [...prev, newLink]);
        setSelectedNode(newNode);
        setCypherQuery(`CREATE (f:${type === 'endpoint' ? 'Endpoint' : 'File'} {name: "${newNodeName}"})`);
      };
    }
  }, [nodes, links, onAddNodeRef, setSelectedNode]);

  // Spring-physics simulation loop
  useEffect(() => {
    let animationId;
    
    const runSimulation = () => {
      setNodes(prevNodes => {
        const updatedNodes = prevNodes.map(n => ({ ...n }));
        
        // 1. Repulsion force
        for (let i = 0; i < updatedNodes.length; i++) {
          for (let j = i + 1; j < updatedNodes.length; j++) {
            const n1 = updatedNodes[i];
            const n2 = updatedNodes[j];
            
            if (draggingNode && (n1.id === draggingNode.id || n2.id === draggingNode.id)) continue;

            const dx = n2.x - n1.x;
            const dy = n2.y - n1.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            
            if (dist < 150) {
              const force = (150 - dist) * 0.035;
              const fx = (dx / dist) * force;
              const fy = (dy / dist) * force;
              
              n1.x -= fx;
              n1.y -= fy;
              n2.x += fx;
              n2.y += fy;
            }
          }
        }
        
        // 2. Link Attraction (spring stiffness)
        links.forEach(link => {
          const sourceNode = updatedNodes.find(n => n.id === link.source);
          const targetNode = updatedNodes.find(n => n.id === link.target);
          
          if (sourceNode && targetNode) {
            const dx = targetNode.x - sourceNode.x;
            const dy = targetNode.y - sourceNode.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            const targetDist = 110;
            
            const force = (dist - targetDist) * 0.015;
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            
            if (!draggingNode || sourceNode.id !== draggingNode.id) {
              sourceNode.x += fx;
              sourceNode.y += fy;
            }
            if (!draggingNode || targetNode.id !== draggingNode.id) {
              targetNode.x -= fx;
              targetNode.y -= fy;
            }
          }
        });
        
        // 3. Gravity center pull & boundaries
        updatedNodes.forEach(node => {
          if (draggingNode && node.id === draggingNode.id) return;
          node.x += (300 - node.x) * 0.01;
          node.y += (200 - node.y) * 0.01;
          node.x = Math.max(30, Math.min(570, node.x));
          node.y = Math.max(30, Math.min(370, node.y));
        });
        
        return updatedNodes;
      });
      
      animationId = requestAnimationFrame(runSimulation);
    };
    
    runSimulation();
    return () => cancelAnimationFrame(animationId);
  }, [links, draggingNode]);

  // Mouse Drag handlers
  const handleMouseDown = (e, node) => {
    e.preventDefault();
    setDraggingNode(node);
    setSelectedNode(node);
    setCypherQuery(`MATCH (n {id: "${node.id}"}) RETURN n`);
  };

  const handleMouseMove = (e) => {
    if (!draggingNode || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setNodes(prev => prev.map(n => {
      if (n.id === draggingNode.id) {
        return { ...n, x: Math.max(20, Math.min(rect.width - 20, x)), y: Math.max(20, Math.min(rect.height - 20, y)) };
      }
      return n;
    }));
  };

  const handleMouseUp = () => {
    setDraggingNode(null);
  };

  // Color mapping using Warm spot pastels
  const getNodeColor = (group) => {
    switch (group) {
      case 'frontend': return { bg: 'var(--pastel-blue-bg)', text: 'var(--pastel-blue-text)', border: 'var(--pastel-blue-text)' };
      case 'backend': return { bg: 'var(--pastel-purple-bg)', text: 'var(--pastel-purple-text)', border: 'var(--pastel-purple-text)' };
      case 'database': return { bg: 'var(--pastel-red-bg)', text: 'var(--pastel-red-text)', border: 'var(--pastel-red-text)' };
      case 'integrations': return { bg: 'var(--pastel-yellow-bg)', text: 'var(--pastel-yellow-text)', border: 'var(--pastel-yellow-text)' };
      case 'generated': return { bg: 'var(--pastel-green-bg)', text: 'var(--pastel-green-text)', border: 'var(--pastel-green-text)' };
      default: return { bg: 'var(--bg-muted)', text: 'var(--text-secondary)', border: 'var(--border-divider)' };
    }
  };

  const filteredNodes = nodes.filter(n => 
    n.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="canvas-body" onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Header bar inside Canvas */}
      <div className="canvas-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h2 style={{ fontSize: '14px', fontFamily: 'var(--font-serif)', fontWeight: 'bold' }}>AuraDB Code Schema Graph</h2>
        </div>
        
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <span style={{ position: 'absolute', left: '8px', color: 'var(--text-muted)', display: 'flex' }}><SearchIcon /></span>
            <input 
              type="text" 
              placeholder="Search graph nodes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-divider)',
                borderRadius: '4px',
                padding: '4px 8px 4px 26px',
                fontSize: '11px',
                width: '160px',
                height: '24px'
              }}
            />
          </div>
          <button className="btn-icon" style={{ width: '24px', height: '24px' }} onClick={() => { setNodes(INITIAL_NODES); setLinks(INITIAL_LINKS); }} title="Reset Layout">
            <RefreshIcon />
          </button>
        </div>
      </div>

      {/* SVG Canvas Area */}
      <div 
        ref={containerRef} 
        style={{ flex: 1, position: 'relative', overflow: 'hidden', cursor: draggingNode ? 'grabbing' : 'default' }}
      >
        <svg style={{ width: '100%', height: '100%' }}>
          {/* Links */}
          {links.map((link, idx) => {
            const sourceNode = nodes.find(n => n.id === link.source);
            const targetNode = nodes.find(n => n.id === link.target);
            if (!sourceNode || !targetNode) return null;
            
            const isHighlighted = selectedNode && (selectedNode.id === sourceNode.id || selectedNode.id === targetNode.id);

            return (
              <g key={`link-${idx}`}>
                <line
                  x1={sourceNode.x}
                  y1={sourceNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  className="link"
                  style={{
                    stroke: isHighlighted ? 'var(--text-main)' : 'var(--border-divider)',
                    strokeWidth: isHighlighted ? '1.5px' : '1px',
                    strokeDasharray: isHighlighted ? '0' : '3 3'
                  }}
                />
                {isHighlighted && (
                  <text
                    x={(sourceNode.x + targetNode.x) / 2}
                    y={(sourceNode.y + targetNode.y) / 2 - 4}
                    fill="var(--text-main)"
                    fontSize="9px"
                    fontFamily="var(--font-mono)"
                    textAnchor="middle"
                  >
                    {link.type}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {filteredNodes.map(node => {
            const isSelected = selectedNode && selectedNode.id === node.id;
            const style = getNodeColor(node.group);

            return (
              <g
                key={node.id}
                className="node"
                transform={`translate(${node.x}, ${node.y})`}
                onMouseDown={(e) => handleMouseDown(e, node)}
              >
                {/* Node circle */}
                <circle
                  r={isSelected ? 11 : 9}
                  fill={style.bg}
                  stroke={isSelected ? 'var(--text-main)' : style.border}
                  strokeWidth={isSelected ? '2px' : '1.5px'}
                />

                {/* Text tag */}
                <text
                  y={22}
                  fill={isSelected ? 'var(--text-main)' : 'var(--text-secondary)'}
                  fontSize="11px"
                  fontWeight={isSelected ? '600' : '400'}
                  textAnchor="middle"
                  style={{
                    pointerEvents: 'none'
                  }}
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '5px',
          padding: '8px 12px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-divider)',
          borderRadius: '6px',
          fontSize: '10px',
          pointerEvents: 'none'
        }}>
          <span style={{ fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '2px', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Nodes</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--pastel-blue-bg)', border: '1px solid var(--pastel-blue-text)' }} />
            <span>Frontend Code</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--pastel-purple-bg)', border: '1px solid var(--pastel-purple-text)' }} />
            <span>Backend Layer</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--pastel-red-bg)', border: '1px solid var(--pastel-red-text)' }} />
            <span>DB Schemas</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--pastel-green-bg)', border: '1px solid var(--pastel-green-text)' }} />
            <span>Injected Code</span>
          </div>
        </div>
      </div>

      {/* Cypher Console Query bar */}
      <div style={{
        height: '38px',
        borderTop: '1px solid var(--border-divider)',
        background: 'var(--bg-surface)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flex: 1, marginRight: '12px' }}>
          <span style={{ color: 'var(--text-secondary)', fontWeight: 'bold' }}>neo4j$</span>
          <input 
            type="text" 
            value={cypherQuery}
            onChange={(e) => setCypherQuery(e.target.value)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-main)',
              width: '100%',
              outline: 'none',
              fontFamily: 'var(--font-mono)',
              padding: '0'
            }}
          />
        </div>
        <button 
          style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)', fontSize: '10px', fontWeight: '500' }}
          onClick={() => {
            alert(`Cypher Query:\n${cypherQuery}`);
          }}
        >
          <ExecuteIcon /> EXECUTE
        </button>
      </div>
    </div>
  );
}

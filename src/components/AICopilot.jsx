import React, { useState, useEffect } from 'react';

const LANGUAGE_TRANSLATIONS = {
  hindi: {
    title: 'Hindi (हिन्दी)',
    desc: 'यह फ़ाइल डेटाबेस कनेक्शन को प्रबंधित करती है। यह Neo4j AuraDB ड्राइवर का उपयोग करके सुरक्षित सत्र शुरू करती है और क्वेरी निष्पादित करती है।'
  },
  tamil: {
    title: 'Tamil (தமிழ்)',
    desc: 'இந்த கோப்பு தரவுத்தள இணைப்பை நிர்வகிக்கிறது. இது Neo4j AuraDB இயக்கியைப் பயன்படுத்தி பாதுகாப்பான அமர்வுகளைத் தொடங்கி வினவல்களை இயக்குகிறது.'
  },
  telugu: {
    title: 'Telugu (తెలుగు)',
    desc: 'ఈ ఫైల్ డేటాబేస్ కనెక్షన్‌ని నిర్వహిస్తుంది. ఇది Neo4j AuraDB డ్రైవర్‌ని ఉపయోగించి సురక్షిత సెషన్‌లను ప్రారంభిస్తుంది మరియు ప్రశ్నలను రన్ చేస్తుంది.'
  },
  bengali: {
    title: 'Bengali (বাংলা)',
    desc: 'এই ফাইলটি ডাটাবেস সংযোগ পরিচালনা করে। এটি Neo4j AuraDB ড্রাইভার ব্যবহার করে নিরাপদ সেশন শুরু করে এবং কোয়েরি পরিচালনা করে।'
  }
};

const SparkleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
  </svg>
);

const SpeakIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
  </svg>
);

const BookIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const LangIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" />
  </svg>
);

export default function AICopilot({ selectedNode }) {
  const [messages, setMessages] = useState([
    {
      sender: 'sarvam-ai',
      text: 'Greetings. I am your Sarvam-powered code assistant. Select any node in the Neo4j dependency graph to inspect it, generate explanations, or translate documentation to Indic languages.',
      type: 'info'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (selectedNode) {
      setIsTyping(true);
      
      const timer = setTimeout(() => {
        setMessages([
          {
            sender: 'sarvam-ai',
            text: `Selected Node: "${selectedNode.name}" (${selectedNode.type})\n\nDescription: ${selectedNode.details}\n\nSelect an action below to explain or translate this module.`,
            type: 'node-info'
          }
        ]);
        setIsTyping(false);
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [selectedNode]);

  // Audio chimes simulator
  const playVoiceSynthesis = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [261.63, 329.63, 392.00, 523.25]; // C major chord
      
      notes.forEach((freq, index) => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + index * 0.1);
        
        gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime + index * 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + index * 0.1 + 0.12);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start(audioCtx.currentTime + index * 0.1);
        osc.stop(audioCtx.currentTime + index * 0.1 + 0.15);
      });
    } catch (e) {
      console.warn("Audio Context failed to play.", e);
    }
  };

  const handleTranslate = (langKey) => {
    if (!selectedNode) return;
    setIsTyping(true);
    
    setTimeout(() => {
      const translation = LANGUAGE_TRANSLATIONS[langKey] || {
        title: 'Unknown',
        desc: `Explanations are translated dynamically using Sarvam's AI models.`
      };
      
      setMessages(prev => [
        ...prev,
        {
          sender: 'sarvam-ai',
          text: `**Sarvam AI Translate [${translation.title}]**:\n\n${translation.desc}`,
          type: 'translation'
        }
      ]);
      setIsTyping(false);
      playVoiceSynthesis();
    }, 500);
  };

  const handleExplain = () => {
    if (!selectedNode) return;
    setIsTyping(true);
    
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          sender: 'sarvam-ai',
          text: `**Detailed Architecture Analysis**:\n\nThis module serves as a primary link. In a standard production layout, it exposes functions queried by API routes. Database integration via Neo4j AuraDB minimizes lookup latency by creating relational pathways.`,
          type: 'explanation'
        }
      ]);
      setIsTyping(false);
    }, 600);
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
          <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.02em' }}>Sarvam AI Copilot</span>
        </div>
        <div style={{
          fontSize: '9px',
          color: 'var(--pastel-purple-text)',
          background: 'var(--pastel-purple-bg)',
          border: '1px solid rgba(107, 33, 168, 0.1)',
          padding: '2px 6px',
          borderRadius: '4px',
          fontWeight: 'bold',
          fontFamily: 'var(--font-mono)'
        }}>
          INDIC API v1
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1,
        padding: '16px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className="stagger-in"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-divider)',
              borderRadius: '6px',
              padding: '12px',
              maxWidth: '100%',
              fontSize: '12px',
              lineHeight: '1.5',
              whiteSpace: 'pre-wrap'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
              <span>✦ SARVAM ASSISTANT</span>
              {msg.sender === 'sarvam-ai' && (
                <button 
                  onClick={playVoiceSynthesis}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--pastel-blue-text)', cursor: 'pointer', fontWeight: 'bold' }}
                  title="Speak using Sarvam TTS"
                >
                  <SpeakIcon /> SPEAK
                </button>
              )}
            </div>
            <div style={{ color: 'var(--text-main)' }}>{msg.text}</div>
          </div>
        ))}
        {isTyping && (
          <div style={{ alignSelf: 'flex-start', background: 'var(--bg-muted)', padding: '10px 16px', borderRadius: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <span className="blink-cursor">Sarvam is analyzing code graph</span>
          </div>
        )}
      </div>

      {/* Actions */}
      {selectedNode && (
        <div style={{
          padding: '12px',
          borderTop: '1px solid var(--border-divider)',
          background: 'var(--bg-surface)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <span style={{ fontSize: '9px', fontWeight: 'bold', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>
            LOCALIZATION CHALLENGE TOOLS
          </span>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            <button 
              className="btn-secondary" 
              onClick={handleExplain} 
              style={{ fontSize: '11px', padding: '6px 8px', justifyContent: 'center' }}
            >
              <BookIcon /> Explain Logic
            </button>
            <button 
              className="btn-secondary" 
              onClick={() => handleTranslate('hindi')} 
              style={{ fontSize: '11px', padding: '6px 8px', justifyContent: 'center' }}
            >
              <LangIcon /> Hindi (हिन्दी)
            </button>
            <button 
              className="btn-secondary" 
              onClick={() => handleTranslate('tamil')} 
              style={{ fontSize: '11px', padding: '6px 8px', justifyContent: 'center' }}
            >
              <LangIcon /> Tamil (தமிழ்)
            </button>
            <button 
              className="btn-secondary" 
              onClick={() => handleTranslate('telugu')} 
              style={{ fontSize: '11px', padding: '6px 8px', justifyContent: 'center' }}
            >
              <LangIcon /> Telugu (తెలుగు)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

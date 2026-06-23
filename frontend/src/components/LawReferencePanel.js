import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, ChevronDown, ChevronUp } from 'lucide-react';

const typeColors = {
  'IPC': { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)', color: '#ef4444', label: 'IPC' },
  'CrPC': { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)', color: '#f59e0b', label: 'CrPC' },
  'Constitution': { bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.25)', color: '#6366f1', label: 'Constitution' },
  'Special Law': { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)', color: '#10b981', label: 'Special' },
};

export default function LawReferencePanel({ laws = [], language }) {
  const [expanded, setExpanded] = useState(null);

  if (!laws.length) return null;

  return (
    <div className="glass-card" style={{ padding: '28px', marginTop: '20px' }}>
      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700,
        marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px'
      }}>
        <Scale size={16} color="var(--accent)" />
        {language === 'en' ? '📜 Relevant Laws & Sections' : '📜 संबंधित कानून और धाराएं'}
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {laws.map((law, i) => {
          const theme = typeColors[law.type] || typeColors['Special Law'];
          const isOpen = expanded === i;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              style={{
                background: theme.bg,
                border: `1px solid ${theme.border}`,
                borderRadius: '12px',
                overflow: 'hidden'
              }}
            >
              <button
                onClick={() => setExpanded(isOpen ? null : i)}
                style={{
                  width: '100%', padding: '14px 18px',
                  background: 'none', border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '12px',
                  textAlign: 'left', fontFamily: 'var(--font-body)'
                }}
              >
                <span style={{
                  background: theme.color, color: 'white',
                  fontSize: '10px', fontWeight: 700, padding: '3px 8px',
                  borderRadius: '6px', flexShrink: 0, letterSpacing: '0.05em'
                }}>
                  {theme.label}
                </span>
                <span style={{ fontWeight: 700, fontSize: '14px', color: theme.color, flexShrink: 0 }}>
                  {law.section}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 600, flex: 1 }}>
                  {law.title}
                </span>
                {isOpen ? <ChevronUp size={14} color="var(--text-muted)" /> : <ChevronDown size={14} color="var(--text-muted)" />}
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ padding: '0 18px 16px', borderTop: `1px solid ${theme.border}` }}>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.7, marginTop: '12px' }}>
                        {law.relevance}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <div style={{ marginTop: '16px', padding: '12px 16px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          💡 {language === 'en'
            ? 'Click any law to expand details. These are retrieved from our Indian legal knowledge base using RAG.'
            : 'किसी भी कानून पर क्लिक करके विवरण देखें।'}
        </p>
      </div>
    </div>
  );
}

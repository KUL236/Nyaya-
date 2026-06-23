import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const priorityColors = {
  HIGH: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)', color: '#ef4444', dot: '#ef4444' },
  MEDIUM: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)', color: '#f59e0b', dot: '#f59e0b' },
  LOW: { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)', color: '#10b981', dot: '#10b981' },
};

export default function TimelineSteps({ steps = [], language }) {
  if (!steps.length) return null;

  return (
    <div className="glass-card" style={{ padding: '28px', marginTop: '20px' }}>
      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700,
        marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px'
      }}>
        <Clock size={16} color="var(--accent-3)" />
        {language === 'en' ? '📌 Action Timeline' : '📌 कार्य योजना'}
      </h3>

      <div style={{ position: 'relative' }}>
        {/* Timeline line */}
        <div style={{
          position: 'absolute', left: '19px', top: '12px',
          bottom: '12px', width: '2px',
          background: 'var(--border)',
          borderRadius: '1px'
        }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {steps.map((step, i) => {
            const theme = priorityColors[step.priority] || priorityColors.MEDIUM;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}
              >
                {/* Step indicator */}
                <div style={{
                  width: 40, height: 40, flexShrink: 0,
                  background: theme.bg, border: `2px solid ${theme.dot}`,
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative', zIndex: 1
                }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 800, color: theme.color }}>
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <div style={{
                  flex: 1, background: theme.bg, border: `1px solid ${theme.border}`,
                  borderRadius: '12px', padding: '14px 18px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)' }}>
                      {step.action}
                    </span>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      {step.timeframe && (
                        <span style={{
                          fontSize: '11px', padding: '3px 10px',
                          background: 'var(--bg-secondary)', borderRadius: '20px',
                          color: 'var(--text-muted)', fontWeight: 600
                        }}>
                          ⏱ {step.timeframe}
                        </span>
                      )}
                      <span style={{
                        fontSize: '10px', padding: '3px 8px',
                        background: `${theme.color}20`, color: theme.color,
                        borderRadius: '20px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em'
                      }}>
                        {step.priority}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: '20px', padding: '14px 16px', background: 'rgba(99,102,241,0.07)', borderRadius: '10px' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          📞 {language === 'en'
            ? 'Need free legal help? Call NALSA: 15100 | Delhi: 1516 | NALSA Website: nalsa.gov.in'
            : 'मुफ्त कानूनी मदद के लिए: NALSA हेल्पलाइन: 15100'}
        </p>
      </div>
    </div>
  );
}

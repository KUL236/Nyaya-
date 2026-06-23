import React from 'react';
import { motion } from 'framer-motion';

export default function RiskMeter({ riskScore = 50, riskLevel = 'MEDIUM', riskExplanation, language }) {
  const score = Math.min(Math.max(riskScore, 0), 100);
  
  const getColor = () => {
    if (riskLevel === 'HIGH') return '#ef4444';
    if (riskLevel === 'MEDIUM') return '#f59e0b';
    return '#10b981';
  };

  const getEmoji = () => {
    if (riskLevel === 'HIGH') return '🔴';
    if (riskLevel === 'MEDIUM') return '🟡';
    return '🟢';
  };

  const color = getColor();

  // SVG Arc gauge
  const radius = 80;
  const cx = 110;
  const cy = 110;
  const startAngle = -210;
  const endAngle = 30;
  const totalAngle = 240;
  const scoreAngle = startAngle + (score / 100) * totalAngle;

  const toRad = (deg) => (deg * Math.PI) / 180;
  
  const arcPath = (start, end, r) => {
    const s = { x: cx + r * Math.cos(toRad(start)), y: cy + r * Math.sin(toRad(start)) };
    const e = { x: cx + r * Math.cos(toRad(end)), y: cy + r * Math.sin(toRad(end)) };
    const largeArc = Math.abs(end - start) > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${largeArc} 1 ${e.x} ${e.y}`;
  };

  return (
    <div className="glass-card" style={{ padding: '28px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700,
        marginBottom: '20px', width: '100%', textAlign: 'left'
      }}>
        📊 {language === 'en' ? 'Risk Score' : 'जोखिम स्कोर'}
      </h3>

      <svg width="220" height="160" viewBox="0 0 220 160">
        {/* Background arc */}
        <path
          d={arcPath(startAngle, endAngle, radius)}
          fill="none"
          stroke="var(--bg-secondary)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        
        {/* Color zones */}
        <path d={arcPath(startAngle, startAngle + totalAngle * 0.33, radius)} fill="none" stroke="rgba(16,185,129,0.3)" strokeWidth="16" strokeLinecap="round" />
        <path d={arcPath(startAngle + totalAngle * 0.33, startAngle + totalAngle * 0.66, radius)} fill="none" stroke="rgba(245,158,11,0.3)" strokeWidth="16" strokeLinecap="round" />
        <path d={arcPath(startAngle + totalAngle * 0.66, endAngle, radius)} fill="none" stroke="rgba(239,68,68,0.3)" strokeWidth="16" strokeLinecap="round" />

        {/* Score arc */}
        {score > 0 && (
          <motion.path
            d={arcPath(startAngle, scoreAngle, radius)}
            fill="none"
            stroke={color}
            strokeWidth="16"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        )}

        {/* Needle indicator */}
        <motion.circle
          cx={cx + radius * Math.cos(toRad(scoreAngle))}
          cy={cy + radius * Math.sin(toRad(scoreAngle))}
          r="10"
          fill={color}
          stroke="var(--bg-primary)"
          strokeWidth="3"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.3 }}
        />

        {/* Center score */}
        <text x={cx} y={cy + 10} textAnchor="middle" fill="var(--text-primary)" fontSize="36" fontWeight="800" fontFamily="Syne, sans-serif">
          {score}
        </text>
        <text x={cx} y={cy + 32} textAnchor="middle" fill="var(--text-muted)" fontSize="12" fontFamily="DM Sans, sans-serif">
          / 100
        </text>

        {/* Labels */}
        <text x="28" y="148" fill="var(--success)" fontSize="11" fontWeight="600">LOW</text>
        <text x="88" y="155" fill="var(--warning)" fontSize="11" fontWeight="600">MED</text>
        <text x="168" y="148" fill="var(--danger)" fontSize="11" fontWeight="600">HIGH</text>
      </svg>

      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        background: `${color}15`, border: `1px solid ${color}30`,
        borderRadius: '20px', padding: '8px 20px', marginTop: '8px'
      }}>
        <span style={{ fontSize: '16px' }}>{getEmoji()}</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color, fontSize: '14px' }}>
          {riskLevel} {language === 'en' ? 'RISK' : 'जोखिम'}
        </span>
      </div>

      {riskExplanation && (
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '16px', lineHeight: 1.5, textAlign: 'center' }}>
          {riskExplanation}
        </p>
      )}
    </div>
  );
}

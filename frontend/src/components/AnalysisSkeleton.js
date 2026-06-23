import React from 'react';
import { motion } from 'framer-motion';

function SkeletonBlock({ width = '100%', height = 20, style = {} }) {
  return (
    <div
      className="shimmer"
      style={{
        width,
        height,
        borderRadius: 8,
        ...style
      }}
    />
  );
}

export default function AnalysisSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '16px' }}>
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <SkeletonBlock width="40%" height={14} />
          <SkeletonBlock height={16} />
          <SkeletonBlock height={16} />
          <SkeletonBlock width="80%" height={16} />
          <div style={{ marginTop: '8px', paddingTop: '16px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <SkeletonBlock width="30%" height={12} />
            <SkeletonBlock height={14} />
            <SkeletonBlock width="90%" height={14} />
          </div>
        </div>
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <SkeletonBlock width="60%" height={14} />
          <div className="shimmer" style={{ width: 180, height: 180, borderRadius: '50%' }} />
          <SkeletonBlock width="70%" height={32} style={{ borderRadius: 20 }} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {[0, 1].map(i => (
          <div key={i} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <SkeletonBlock width="50%" height={14} />
            {[0, 1, 2, 3].map(j => (
              <div key={j} style={{ display: 'flex', gap: '10px' }}>
                <SkeletonBlock width={22} height={22} style={{ borderRadius: '50%', flexShrink: 0 }} />
                <SkeletonBlock height={14} />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <SkeletonBlock width="35%" height={14} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {[0, 1, 2].map(i => (
            <SkeletonBlock key={i} height={48} style={{ borderRadius: 12 }} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

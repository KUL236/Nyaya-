import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Scale, Shield, FileText, Zap, Globe, ChevronRight, Sun, Moon, Star } from 'lucide-react';

const features = [
  { icon: <FileText size={24} />, title: 'Smart OCR', desc: 'Extracts text from PDFs, images and scanned documents instantly', color: '#6366f1' },
  { icon: <Scale size={24} />, title: 'Legal Analysis', desc: 'References IPC, CrPC, Constitution of India automatically', color: '#8b5cf6' },
  { icon: <Shield size={24} />, title: 'Fraud Detection', desc: 'Identifies suspicious legal notices and scam documents', color: '#06b6d4' },
  { icon: <Zap size={24} />, title: 'Instant Insights', desc: 'Get summary, risks, and action plan in seconds', color: '#f59e0b' },
  { icon: <Globe size={24} />, title: 'Hindi + English', desc: 'Understand legal documents in your preferred language', color: '#10b981' },
  { icon: <Star size={24} />, title: 'AI Chat', desc: 'Ask questions about your document and get expert answers', color: '#ef4444' },
];

const stats = [
  { value: '50+', label: 'Indian Laws Covered' },
  { value: '5', label: 'Document Types' },
  { value: '2', label: 'Languages Supported' },
  { value: '100%', label: 'Free to Use' },
];

const testimonials = [
  { text: "Mujhe legal notice mila tha, Nyaya AI ne 2 minute mein sab samjha diya!", name: "Ramesh Kumar", city: "Lucknow", avatar: "R" },
  { text: "The fraud detection feature saved me from signing a fake property agreement.", name: "Priya Sharma", city: "Mumbai", avatar: "P" },
  { text: "FIR ki copy dekh ke mujhe dar lag raha tha. Nyaya AI ne sab clear kar diya.", name: "Mohd. Akhtar", city: "Delhi", avatar: "M" },
];

export default function LandingPage({ onStart, darkMode, setDarkMode, language, setLanguage }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="noise-overlay" />

      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '16px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(5,5,16,0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)'
      }}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
        >
          <div style={{
            width: 40, height: 40,
            background: 'var(--gradient-accent)',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Scale size={20} color="white" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)' }}>
            Nyaya<span className="gradient-text">AI</span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
        >
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: '8px', padding: '8px 16px',
              color: 'var(--text-secondary)', cursor: 'pointer',
              fontSize: '13px', fontWeight: 600, fontFamily: 'var(--font-body)'
            }}
          >
            {language === 'en' ? '🇮🇳 हिंदी' : '🇬🇧 English'}
          </button>
          <button onClick={() => setDarkMode(!darkMode)} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '8px', padding: '8px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', color: 'var(--text-secondary)'
          }}>
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="btn-primary" onClick={onStart} style={{ padding: '10px 24px' }}>
            {language === 'en' ? 'Start Analyzing' : 'शुरू करें'}
          </button>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        padding: '160px 40px 100px',
        maxWidth: '1200px', margin: '0 auto',
        position: 'relative', zIndex: 1
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center' }}
        >
          <div className="section-tag" style={{ justifyContent: 'center', margin: '0 auto 28px' }}>
            <span>⚡</span>
            <span>{language === 'en' ? 'AI-Powered Legal Assistant for India' : 'भारत के लिए AI कानूनी सहायक'}</span>
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px, 7vw, 80px)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '28px',
            color: 'var(--text-primary)'
          }}>
            {language === 'en' ? (
              <>Understand Legal Documents<br /><span className="gradient-text">in Seconds</span></>
            ) : (
              <>कानूनी दस्तावेज़ समझें<br /><span className="gradient-text">सेकंड में</span></>
            )}
          </h1>

          <p style={{
            fontSize: '18px', color: 'var(--text-secondary)',
            maxWidth: '600px', margin: '0 auto 48px',
            lineHeight: 1.7, fontWeight: 300
          }}>
            {language === 'en'
              ? 'Upload any legal document — FIR, Legal Notice, Court Summons, or Contract — and get instant analysis with relevant IPC, CrPC, and Constitution references.'
              : 'कोई भी कानूनी दस्तावेज़ अपलोड करें — FIR, नोटिस, समन, या अनुबंध — और तुरंत IPC, CrPC के साथ विश्लेषण पाएं।'}
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '80px' }}>
            <motion.button
              className="btn-primary"
              onClick={onStart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              style={{ fontSize: '16px', padding: '16px 36px', borderRadius: '14px' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {language === 'en' ? 'Analyze Your Document' : 'दस्तावेज़ विश्लेषण करें'}
                <ChevronRight size={18} />
              </span>
            </motion.button>
            <motion.button
              className="btn-secondary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              style={{ fontSize: '16px', padding: '16px 36px', borderRadius: '14px' }}
              onClick={onStart}
            >
              {language === 'en' ? 'See Demo' : 'डेमो देखें'}
            </motion.button>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px', maxWidth: '800px', margin: '0 auto'
          }}>
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="glass-card"
                style={{ padding: '20px 16px', textAlign: 'center' }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, color: 'var(--accent)' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Document Types Preview */}
      <section style={{ padding: '60px 40px', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 700, marginBottom: '16px' }}>
            {language === 'en' ? 'What Documents We Analyze' : 'कौन से दस्तावेज़ हम विश्लेषण करते हैं'}
          </h2>
        </motion.div>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {['FIR 📋', 'Legal Notice ⚖️', 'Court Summons 🏛️', 'Contract 📝', 'Bail Application 🔑', 'Eviction Notice 🏠'].map((doc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card"
              style={{ padding: '16px 24px', cursor: 'pointer' }}
              whileHover={{ scale: 1.05 }}
            >
              <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>{doc}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '60px 40px', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div className="section-tag" style={{ justifyContent: 'center', margin: '0 auto 20px' }}>Features</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 700 }}>
            {language === 'en' ? 'Everything You Need' : 'सब कुछ जो आपको चाहिए'}
          </h2>
        </motion.div>

        <div className="grid-3">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card"
              style={{ padding: '32px', background: 'var(--gradient-card)' }}
            >
              <div style={{
                width: 52, height: 52,
                background: `${feature.color}20`,
                border: `1px solid ${feature.color}40`,
                borderRadius: '14px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '20px', color: feature.color
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '10px' }}>
                {feature.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '60px 40px', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="glass-card" style={{ padding: '60px', textAlign: 'center', background: 'var(--gradient-card)' }}>
          <div className="section-tag" style={{ justifyContent: 'center', margin: '0 auto 32px' }}>Testimonials</div>
          <motion.div
            key={activeTestimonial}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <p style={{ fontSize: '20px', fontStyle: 'italic', color: 'var(--text-primary)', maxWidth: '600px', margin: '0 auto 24px', lineHeight: 1.7 }}>
              "{testimonials[activeTestimonial].text}"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
              <div style={{
                width: 44, height: 44, background: 'var(--gradient-accent)',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontWeight: 700
              }}>
                {testimonials[activeTestimonial].avatar}
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>{testimonials[activeTestimonial].name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{testimonials[activeTestimonial].city}</div>
              </div>
            </div>
          </motion.div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '24px' }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)} style={{
                width: i === activeTestimonial ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: i === activeTestimonial ? 'var(--accent)' : 'var(--border)',
                border: 'none', cursor: 'pointer', transition: 'all 0.3s ease'
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 40px 120px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, marginBottom: '20px' }}>
            {language === 'en' ? (
              <>Ready to Understand <span className="gradient-text">Your Rights?</span></>
            ) : (
              <>अपने अधिकार जानने के<br /><span className="gradient-text">लिए तैयार हैं?</span></>
            )}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', marginBottom: '40px' }}>
            {language === 'en' ? 'Free to use. No signup required. Just upload and analyze.' : 'उपयोग करना मुफ़्त। साइनअप की जरूरत नहीं।'}
          </p>
          <motion.button
            className="btn-primary"
            onClick={onStart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            style={{ fontSize: '18px', padding: '20px 48px', borderRadius: '16px' }}
          >
            {language === 'en' ? '⚖️ Analyze Your Document Now' : '⚖️ अभी विश्लेषण करें'}
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '24px 40px',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '13px',
        position: 'relative', zIndex: 1
      }}>
        <p>⚖️ Nyaya AI — Legal intelligence for every Indian citizen. Not a substitute for professional legal advice.</p>
        <p style={{ marginTop: '8px' }}>Made with ❤️ for India | IPC • CrPC • Constitution of India</p>
      </footer>
    </div>
  );
}

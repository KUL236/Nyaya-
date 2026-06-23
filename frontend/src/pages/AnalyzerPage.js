import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import axios from 'axios';
import {
  ArrowLeft, Sun, Moon, Upload, FileText, AlertTriangle, CheckCircle,
  Scale, MessageCircle, Volume2, VolumeX,
  Shield, Zap, BarChart2, X, RefreshCw, Copy, ScanLine
} from 'lucide-react';
import RiskMeter from '../components/RiskMeter';
import LawReferencePanel from '../components/LawReferencePanel';
import ChatPanel from '../components/ChatPanel';
import TimelineSteps from '../components/TimelineSteps';
import AnalysisSkeleton from '../components/AnalysisSkeleton';
import useSpeech from '../hooks/useSpeech';
import { API_BASE } from '../config';

export default function AnalyzerPage({ onBack, darkMode, setDarkMode, language, setLanguage, onDocumentAnalyzed }) {
  const [uploadState, setUploadState] = useState('idle'); // idle | uploading | analyzing | done | error
  const [analysisResult, setAnalysisResult] = useState(null);
  const [extractionMeta, setExtractionMeta] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [fileName, setFileName] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [viewMode, setViewMode] = useState('analysis'); // analysis | sidebyside
  const [progress, setProgress] = useState(0);
  const [directText, setDirectText] = useState('');
  const [showTextInput, setShowTextInput] = useState(false);
  const { speak, stop, speakingId } = useSpeech();

  const onDrop = async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;
    const file = acceptedFiles[0];
    await analyzeFile(file);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
      'image/bmp': ['.bmp'],
      'image/tiff': ['.tif', '.tiff']
    },
    maxFiles: 1,
    maxSize: 20 * 1024 * 1024,
    onDropRejected: (rejections) => {
      const error = rejections[0]?.errors?.[0];
      toast.error(error?.code === 'file-too-large'
        ? 'File is too large. Maximum size is 20 MB.'
        : 'Use a PDF, JPG, PNG, WEBP, BMP, or TIFF document.');
    }
  });

  const analyzeFile = async (file) => {
    setFileName(file.name);
    setUploadState('uploading');
    setProgress(20);
    setAnalysisResult(null);
    setExtractionMeta(null);

    try {
      const formData = new FormData();
      formData.append('document', file);
      formData.append('language', language);

      const response = await axios.post(`${API_BASE}/analyze`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 180000,
        onUploadProgress: event => {
          if (!event.total) return;
          const uploadPercent = Math.round((event.loaded / event.total) * 100);
          setProgress(15 + Math.round(uploadPercent * 0.25));
          if (uploadPercent === 100) setUploadState('analyzing');
        }
      });

      setProgress(100);
      setExtractedText(response.data.extraction.text);
      setExtractionMeta(response.data.extraction);
      setAnalysisResult(response.data.analysis);
      setUploadState('done');
      setShowChat(true);
      if (onDocumentAnalyzed) onDocumentAnalyzed(response.data.extraction.text);
      toast.success(language === 'en' ? 'Document analyzed successfully!' : 'दस्तावेज़ विश्लेषण पूर्ण!');
    } catch (err) {
      setUploadState('error');
      const msg = err.response?.data?.message || err.message;
      toast.error(`Analysis failed: ${msg}`);
      console.error('Analysis error:', err);
    }
  };

  const analyzeText = async () => {
    if (!directText.trim() || directText.length < 20) {
      toast.error('Please enter at least 20 characters of legal text');
      return;
    }
    setUploadState('analyzing');
    setProgress(50);
    setFileName('Direct Text Input');
    try {
      const response = await axios.post(`${API_BASE}/analyze/text`, {
        text: directText,
        language
      });
      setProgress(100);
      setExtractedText(directText);
      setExtractionMeta(response.data.extraction);
      setAnalysisResult(response.data.analysis);
      setUploadState('done');
      setShowChat(true);
      setShowTextInput(false);
      if (onDocumentAnalyzed) onDocumentAnalyzed(directText);
      toast.success('Text analyzed!');
    } catch (err) {
      setUploadState('error');
      toast.error('Analysis failed: ' + (err.response?.data?.message || err.message));
    }
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const resetAnalysis = () => {
    setUploadState('idle');
    setAnalysisResult(null);
    setExtractionMeta(null);
    setExtractedText('');
    setFileName('');
    setProgress(0);
    setShowChat(false);
    setDirectText('');
    setShowTextInput(false);
    stop();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative' }}>
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      {/* Header */}
      <header className="app-header" style={{
        position: 'sticky', top: 0, zIndex: 50,
        padding: '14px 32px',
        background: 'rgba(5,5,16,0.9)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={onBack} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '10px', padding: '8px 12px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '6px',
            color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-body)'
          }}>
            <ArrowLeft size={14} /> {language === 'en' ? 'Back' : 'वापस'}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: 36, height: 36, background: 'var(--gradient-accent)',
              borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Scale size={18} color="white" />
            </div>
            <div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700 }}>
                Nyaya<span className="gradient-text">AI</span>
              </span>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                {language === 'en' ? 'Legal Document Analyzer' : 'कानूनी दस्तावेज़ विश्लेषक'}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {uploadState === 'done' && (
            <>
              <button onClick={() => setShowChat(!showChat)} style={{
                background: showChat ? 'var(--accent)' : 'var(--bg-card)',
                border: '1px solid var(--border)', borderRadius: '10px',
                padding: '8px 14px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px',
                color: showChat ? 'white' : 'var(--text-secondary)',
                fontSize: '13px', fontFamily: 'var(--font-body)', fontWeight: 500
              }}>
                <MessageCircle size={14} />
                {language === 'en' ? 'Chat' : 'चैट'}
              </button>
              <button onClick={resetAnalysis} style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: '10px', padding: '8px 14px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px',
                color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-body)'
              }}>
                <RefreshCw size={14} />
                {language === 'en' ? 'New' : 'नया'}
              </button>
            </>
          )}
          <button onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '8px', padding: '8px 12px', cursor: 'pointer',
            color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 600, fontFamily: 'var(--font-body)'
          }}>
            {language === 'en' ? '🇮🇳 हिंदी' : '🇬🇧 EN'}
          </button>
          <button onClick={() => setDarkMode(!darkMode)} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '8px', padding: '8px', cursor: 'pointer',
            display: 'flex', color: 'var(--text-secondary)'
          }}>
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </header>

      <main className="analyzer-main" style={{ padding: '32px', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        {/* Upload / Idle State */}
        <AnimatePresence mode="wait">
          {uploadState === 'idle' && (
            <motion.div
              key="upload"
              className="upload-shell"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ maxWidth: '700px', margin: '40px auto' }}
            >
              {/* Drop Zone */}
              <div
                {...getRootProps()}
                className={`upload-zone ${isDragActive ? 'is-active' : ''}`}
                style={{
                  border: `2px dashed ${isDragActive ? 'var(--accent)' : 'var(--border)'}`,
                  borderRadius: '24px',
                  padding: '60px 40px',
                  textAlign: 'center',
                  background: isDragActive ? 'rgba(99,102,241,0.05)' : 'var(--bg-card)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(20px)'
                }}
              >
                <input {...getInputProps()} />
                <motion.div
                  animate={{ y: isDragActive ? -10 : 0 }}
                  style={{ marginBottom: '24px' }}
                >
                  <div style={{
                    width: 80, height: 80,
                    background: 'var(--gradient-accent)',
                    borderRadius: '20px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto',
                    animation: 'float 3s ease-in-out infinite'
                  }}>
                    <Upload size={36} color="white" />
                  </div>
                </motion.div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, marginBottom: '12px' }}>
                  {language === 'en' ? 'Drop Your Legal Document Here' : 'अपना कानूनी दस्तावेज़ यहाँ डालें'}
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.6 }}>
                  {language === 'en'
                    ? 'Supports PDF, JPG, PNG — FIR, Legal Notices, Court Orders, Contracts'
                    : 'PDF, JPG, PNG समर्थित — FIR, नोटिस, कोर्ट आदेश, अनुबंध'}
                </p>
                <button className="btn-primary" style={{ pointerEvents: 'none' }}>
                  {language === 'en' ? '📂 Choose File' : '📂 फ़ाइल चुनें'}
                </button>
              </div>

              <div className="capability-strip">
                <span><ScanLine size={15} /> Scanned PDF OCR</span>
                <span><MessageCircle size={15} /> Voice + text chat</span>
                <span><Volume2 size={15} /> Hindi + English speech</span>
              </div>

              <div style={{ textAlign: 'center', margin: '20px 0', color: 'var(--text-muted)', fontSize: '14px' }}>
                — {language === 'en' ? 'OR' : 'या'} —
              </div>

              {/* Text Input Toggle */}
              <button
                onClick={() => setShowTextInput(!showTextInput)}
                className="btn-secondary"
                style={{ width: '100%', padding: '16px', fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                <FileText size={16} />
                {language === 'en' ? 'Paste Legal Text Directly' : 'सीधे कानूनी टेक्स्ट पेस्ट करें'}
              </button>

              <AnimatePresence>
                {showTextInput && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ marginTop: '16px', overflow: 'hidden' }}
                  >
                    <textarea
                      value={directText}
                      onChange={(e) => setDirectText(e.target.value)}
                      placeholder={language === 'en' ? 'Paste your legal document text here...' : 'यहाँ अपना कानूनी टेक्स्ट पेस्ट करें...'}
                      rows={8}
                      style={{
                        width: '100%', padding: '16px',
                        background: 'var(--bg-card)', border: '1px solid var(--border)',
                        borderRadius: '16px', color: 'var(--text-primary)',
                        fontSize: '14px', fontFamily: 'var(--font-body)',
                        resize: 'vertical', lineHeight: 1.7,
                        outline: 'none'
                      }}
                    />
                    <button
                      onClick={analyzeText}
                      className="btn-primary"
                      style={{ width: '100%', marginTop: '12px', padding: '14px' }}
                    >
                      {language === 'en' ? '🔍 Analyze Text' : '🔍 टेक्स्ट विश्लेषण करें'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sample Notice */}
              <div className="glass-card" style={{ padding: '20px', marginTop: '24px', background: 'rgba(99,102,241,0.05)' }}>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center' }}>
                  💡 {language === 'en'
                    ? 'Try uploading a real FIR copy, legal notice, or any court document'
                    : 'असली FIR, कानूनी नोटिस या कोर्ट दस्तावेज़ अपलोड करके देखें'}
                </p>
              </div>
            </motion.div>
          )}

          {/* Loading State */}
          {(uploadState === 'uploading' || uploadState === 'analyzing') && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ maxWidth: '700px', margin: '80px auto', textAlign: 'center' }}
            >
              <div style={{
                width: 100, height: 100,
                background: 'var(--gradient-accent)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 32px',
                animation: 'pulse-glow 2s infinite'
              }}>
                <Scale size={44} color="white" style={{ animation: 'spin-slow 3s linear infinite' }} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 700, marginBottom: '12px' }}>
                {uploadState === 'uploading'
                  ? (language === 'en' ? 'Extracting Text...' : 'टेक्स्ट निकाल रहे हैं...')
                  : (language === 'en' ? 'AI Analyzing Document...' : 'AI दस्तावेज़ विश्लेषण कर रहा है...')}
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
                {language === 'en'
                  ? 'Referencing IPC, CrPC, and Constitution of India...'
                  : 'IPC, CrPC और संविधान से जानकारी लेकर विश्लेषण हो रहा है...'}
              </p>
              <div className="progress-bar" style={{ maxWidth: '400px', margin: '0 auto' }}>
                <motion.div
                  className="progress-fill"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '12px' }}>{fileName}</p>

              <AnalysisSkeleton />
            </motion.div>
          )}

          {/* Error State */}
          {uploadState === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ maxWidth: '500px', margin: '80px auto', textAlign: 'center' }}
            >
              <div style={{
                width: 80, height: 80, background: 'rgba(239,68,68,0.15)',
                border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <AlertTriangle size={36} color="var(--danger)" />
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px', color: 'var(--danger)' }}>
                Analysis Failed
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                Please check your API key and try again. Ensure the document is clear and readable.
              </p>
              <button className="btn-primary" onClick={resetAnalysis}>Try Again</button>
            </motion.div>
          )}

          {/* Results State */}
          {uploadState === 'done' && analysisResult && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Results Header */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginBottom: '28px', flexWrap: 'wrap', gap: '12px'
              }}>
                <div>
                  <div className="section-tag">
                    <CheckCircle size={12} />
                    {language === 'en' ? 'Analysis Complete' : 'विश्लेषण पूर्ण'}
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700 }}>
                    {analysisResult.documentType || fileName}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '4px' }}>
                    📄 {fileName}
                  </p>
                  {extractionMeta && (
                    <div className="extraction-badge">
                      <ScanLine size={13} />
                      {extractionMeta.method === 'ocr-space-api'
                        ? 'Scanned document OCR'
                        : extractionMeta.method === 'tesseract-ocr'
                          ? 'Hindi + English image OCR'
                          : extractionMeta.method === 'pdf-parse'
                            ? 'Digital PDF text'
                            : 'Direct text'}
                      <span>{extractionMeta.wordCount || 0} words</span>
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span className={`risk-badge ${analysisResult.riskLevel}`}>
                    {analysisResult.riskLevel === 'HIGH' ? '🔴' : analysisResult.riskLevel === 'MEDIUM' ? '🟡' : '🟢'} {analysisResult.riskLevel} RISK
                  </span>
                  <button
                    onClick={() => speakingId === 'analysis'
                      ? stop()
                      : speak(`${analysisResult.summary}. ${analysisResult.simplifiedExplanation}`, language, 'analysis')}
                    style={{
                      background: speakingId === 'analysis' ? 'var(--accent)' : 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      borderRadius: '10px', padding: '8px 14px', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '6px',
                      color: speakingId === 'analysis' ? 'white' : 'var(--text-secondary)',
                      fontSize: '13px', fontFamily: 'var(--font-body)'
                    }}
                  >
                    {speakingId === 'analysis' ? <VolumeX size={14} /> : <Volume2 size={14} />}
                    {speakingId === 'analysis' ? 'Stop' : 'Listen'}
                  </button>
                  <button
                    onClick={() => setViewMode(viewMode === 'analysis' ? 'sidebyside' : 'analysis')}
                    style={{
                      background: 'var(--bg-card)', border: '1px solid var(--border)',
                      borderRadius: '10px', padding: '8px 14px', cursor: 'pointer',
                      color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-body)',
                      display: 'flex', alignItems: 'center', gap: '6px'
                    }}
                  >
                    <BarChart2 size={14} />
                    {viewMode === 'analysis' ? 'Side by Side' : 'Analysis'}
                  </button>
                </div>
              </div>

              {/* Side by Side View */}
              {viewMode === 'sidebyside' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="responsive-two-column"
                  style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}
                >
                  <div className="glass-card" style={{ padding: '24px' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FileText size={16} /> {language === 'en' ? 'Original Text' : 'मूल टेक्स्ट'}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.8, whiteSpace: 'pre-wrap', maxHeight: '400px', overflow: 'auto' }}>
                      {extractedText}
                    </p>
                  </div>
                  <div className="glass-card" style={{ padding: '24px', background: 'rgba(99,102,241,0.05)' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Zap size={16} color="var(--accent)" /> {language === 'en' ? 'Simplified Version' : 'सरल संस्करण'}
                    </h3>
                    <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.9 }}>
                      {analysisResult.simplifiedExplanation}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Main Grid */}
              <div className={`analysis-layout ${showChat ? 'with-chat' : ''}`} style={{ display: 'grid', gridTemplateColumns: showChat ? '1fr 380px' : '1fr', gap: '24px' }}>
                <div>
                  {/* Fraud Warning */}
                  {analysisResult.fraudWarning && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{
                        background: 'rgba(239,68,68,0.1)',
                        border: '1px solid rgba(239,68,68,0.3)',
                        borderRadius: '16px', padding: '20px',
                        marginBottom: '20px',
                        display: 'flex', alignItems: 'flex-start', gap: '14px'
                      }}
                    >
                      <AlertTriangle size={22} color="var(--danger)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--danger)', marginBottom: '6px', fontSize: '15px' }}>
                          🚨 {language === 'en' ? 'FRAUD ALERT' : 'धोखाधड़ी चेतावनी'}
                        </div>
                        <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6 }}>
                          {analysisResult.fraudWarning}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Emotional Support */}
                  {analysisResult.emotionalSupport && (
                    <div className="glass-card" style={{ padding: '20px', marginBottom: '20px', background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.2)' }}>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, fontStyle: 'italic' }}>
                        💙 {analysisResult.emotionalSupport}
                      </p>
                    </div>
                  )}

                  {/* Row 1: Summary + Risk Meter */}
                  <div className="summary-risk-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '20px', marginBottom: '20px' }}>
                    {/* Summary Card */}
                    <div className="glass-card" style={{ padding: '28px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <FileText size={16} color="var(--accent)" />
                          {language === 'en' ? 'Simple Summary' : 'सरल सारांश'}
                        </h3>
                        <button onClick={() => copyText(analysisResult.summary)} style={{
                          background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)'
                        }}>
                          <Copy size={14} />
                        </button>
                      </div>
                      <p style={{ color: 'var(--text-primary)', lineHeight: 1.8, fontSize: '15px' }}>
                        {analysisResult.summary}
                      </p>
                      <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {language === 'en' ? 'Legal Meaning' : 'कानूनी अर्थ'}
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7 }}>
                          {analysisResult.legalMeaning}
                        </p>
                      </div>
                    </div>

                    {/* Risk Meter */}
                    <RiskMeter riskScore={analysisResult.riskScore} riskLevel={analysisResult.riskLevel} riskExplanation={analysisResult.riskExplanation} language={language} />
                  </div>

                  {/* Key Points */}
                  {analysisResult.keyPoints?.length > 0 && (
                    <div className="glass-card" style={{ padding: '28px', marginBottom: '20px' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Shield size={16} color="var(--accent-2)" />
                        {language === 'en' ? 'Key Points' : 'मुख्य बिंदु'}
                      </h3>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '10px' }}>
                        {analysisResult.keyPoints.map((point, i) => (
                          <div key={i} style={{
                            display: 'flex', alignItems: 'flex-start', gap: '10px',
                            background: 'var(--bg-secondary)', borderRadius: '10px', padding: '12px 14px'
                          }}>
                            <span style={{ color: 'var(--accent)', fontWeight: 700, flexShrink: 0, fontSize: '13px' }}>
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: 1.5 }}>{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* What To Do / Avoid */}
                  <div className="responsive-two-column" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                    {/* What To Do */}
                    <div className="glass-card" style={{ padding: '28px', background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, marginBottom: '16px', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CheckCircle size={16} />
                        {language === 'en' ? '✅ What You Should Do' : '✅ आपको क्या करना चाहिए'}
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {analysisResult.whatToDo?.map((action, i) => (
                          <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <span style={{
                              width: 22, height: 22, background: 'rgba(16,185,129,0.2)',
                              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: '11px', fontWeight: 700, color: 'var(--success)', flexShrink: 0
                            }}>{i + 1}</span>
                            <span style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: 1.5 }}>{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* What To Avoid */}
                    <div className="glass-card" style={{ padding: '28px', background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.15)' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, marginBottom: '16px', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <X size={16} />
                        {language === 'en' ? '❌ What To Avoid' : '❌ क्या न करें'}
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {analysisResult.whatToAvoid?.map((item, i) => (
                          <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <span style={{
                              width: 22, height: 22, background: 'rgba(239,68,68,0.15)',
                              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: '11px', fontWeight: 700, color: 'var(--danger)', flexShrink: 0
                            }}>✕</span>
                            <span style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: 1.5 }}>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Timeline */}
                  {analysisResult.timelineSteps?.length > 0 && (
                    <TimelineSteps steps={analysisResult.timelineSteps} language={language} />
                  )}

                  {/* Law References */}
                  {analysisResult.relevantLaws?.length > 0 && (
                    <LawReferencePanel laws={analysisResult.relevantLaws} language={language} />
                  )}

                  {/* Simplified Explain */}
                  {analysisResult.simplifiedExplanation && viewMode === 'analysis' && (
                    <div className="glass-card" style={{ padding: '28px', marginTop: '20px', background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.15)' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, marginBottom: '16px', color: 'var(--accent-3)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Zap size={16} />
                        {language === 'en' ? '🧠 Explain Like I\'m 15' : '🧠 आसान भाषा में समझें'}
                      </h3>
                      <p style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.9 }}>
                        {analysisResult.simplifiedExplanation}
                      </p>
                    </div>
                  )}

                  {/* Legal Disclaimer */}
                  <div style={{
                    marginTop: '24px', padding: '16px 20px',
                    background: 'rgba(245,158,11,0.05)',
                    border: '1px solid rgba(245,158,11,0.2)',
                    borderRadius: '12px'
                  }}>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      ⚠️ <strong>Disclaimer:</strong> This AI analysis is for informational purposes only and does not constitute legal advice. Please consult a qualified lawyer (Advocate) for professional legal guidance. For free legal aid: Call <strong>15100</strong> (National Legal Services Authority - NALSA).
                    </p>
                  </div>
                </div>

                {/* Chat Panel */}
                <AnimatePresence>
                  {showChat && (
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                    >
                      <ChatPanel
                        documentText={extractedText}
                        language={language}
                        onClose={() => setShowChat(false)}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

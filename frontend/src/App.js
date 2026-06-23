import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import LandingPage from './pages/LandingPage';
import AnalyzerPage from './pages/AnalyzerPage';
import FloatingChatbot from './components/FloatingChatbot';
import './styles/globals.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState('en');
  const [analyzedDocText, setAnalyzedDocText] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    document.title = currentPage === 'analyzer'
      ? 'Analyze a Legal Document | Nyaya AI'
      : 'Nyaya AI — Hindi & English Legal Document Analyzer';
  }, [currentPage, language]);

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: darkMode ? '#1a1a2e' : '#fff',
            color: darkMode ? '#e2e8f0' : '#1a1a2e',
            border: '1px solid rgba(99,102,241,0.3)'
          }
        }}
      />
      {currentPage === 'landing' ? (
        <LandingPage 
          onStart={() => setCurrentPage('analyzer')}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          language={language}
          setLanguage={setLanguage}
        />
      ) : (
        <AnalyzerPage 
          onBack={() => setCurrentPage('landing')}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          language={language}
          setLanguage={setLanguage}
          onDocumentAnalyzed={setAnalyzedDocText}
        />
      )}

      {/* Floating Groq-powered Chatbot - available on all pages */}
      <FloatingChatbot 
        documentText={analyzedDocText}
        language={language}
      />
    </div>
  );
}

export default App;

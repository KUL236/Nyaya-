import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Bot, User, Mic, MicOff, Trash2, ChevronDown, Volume2, VolumeX } from 'lucide-react';
import axios from 'axios';
import { API_BASE } from '../config';
import useSpeech from '../hooks/useSpeech';

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: `🙏 **नमस्ते! Welcome to Nyaya AI!**

मैं आपका कानूनी सहायक हूं। I'm your personal legal assistant.

आप मुझसे पूछ सकते हैं / You can ask me about:
• 📋 Legal notices & FIRs / कानूनी नोटिस और FIR
• ⚖️ Your rights under Indian law / आपके अधिकार
• 🏠 Property & rent issues / संपत्ति और किराया
• 👨‍👩‍👧 Family law matters / पारिवारिक कानून
• 💼 Labour & employment / श्रम और रोज़गार
• 🔍 Consumer complaints / उपभोक्ता शिकायत

**Hindi या English दोनों में बात करें!**`,
  isWelcome: true
};

const QUICK_QUESTIONS = [
  { label: 'My Rights?', labelHi: 'मेरे अधिकार?', q: 'What are my basic legal rights as an Indian citizen?' },
  { label: 'Got FIR?', labelHi: 'FIR मिली?', q: 'I received an FIR notice. What should I do?' },
  { label: 'Legal Notice?', labelHi: 'नोटिस मिला?', q: 'I received a legal notice. What are my options?' },
  { label: 'Consumer Help', labelHi: 'उपभोक्ता मदद', q: 'How to file a consumer complaint in India?' },
];

function formatMessage(text) {
  // Convert **bold** to styled spans and \n to line breaks
  return text
    .split('\n')
    .map((line, i) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <span key={i}>
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j}>{part.slice(2, -2)}</strong>;
            }
            return <span key={j}>{part}</span>;
          })}
          {i < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
}

export default function FloatingChatbot({ documentText = null, language = 'auto' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showQuick, setShowQuick] = useState(true);
  const [unread, setUnread] = useState(0);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const { speak, stop, speakingId, isSupported } = useSpeech();

  useEffect(() => {
    if (isOpen) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const question = (text || input).trim();
    if (!question || isLoading) return;

    setInput('');
    setShowQuick(false);
    const userMsg = { role: 'user', content: question };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const chatHistory = messages
        .filter(m => !m.isWelcome)
        .map(m => ({ role: m.role, content: m.content }));

      const { data } = await axios.post(`${API_BASE}/groq-chat`, {
        message: question,
        chatHistory,
        documentContext: documentText,
        language
      });

      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      if (!isOpen) setUnread(u => u + 1);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '❌ माफ़ करें / Sorry — something went wrong. Please try again.\n\nIf the issue persists, check that the backend server is running.'
      }]);
    }
    setIsLoading(false);
  };

  const clearChat = () => {
    stop();
    setMessages([WELCOME_MESSAGE]);
    setShowQuick(true);
  };

  const startVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice input is not supported in your browser. Please use Chrome.');
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SR();
    recognitionRef.current.lang = 'hi-IN'; // supports both Hindi and English
    recognitionRef.current.interimResults = false;
    recognitionRef.current.onresult = (e) => {
      setInput(e.results[0][0].transcript);
      setIsListening(false);
    };
    recognitionRef.current.onerror = () => setIsListening(false);
    recognitionRef.current.onend = () => setIsListening(false);
    recognitionRef.current.start();
    setIsListening(true);
  };

  const stopVoice = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            style={{
              position: 'fixed', bottom: '28px', right: '28px', zIndex: 9999,
              width: 60, height: 60, borderRadius: '50%', border: 'none',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(99,102,241,0.5)',
            }}
          >
            <MessageCircle size={26} color="white" />
            {unread > 0 && (
              <div style={{
                position: 'absolute', top: -4, right: -4,
                width: 20, height: 20, borderRadius: '50%',
                background: '#ef4444', color: 'white',
                fontSize: '11px', fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>{unread}</div>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="floating-chat-window"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            style={{
              position: 'fixed', bottom: '28px', right: '28px', zIndex: 9999,
              width: 380, height: 580,
              background: 'var(--bg-card, #0f0f23)',
              border: '1px solid rgba(99,102,241,0.3)',
              borderRadius: '20px', overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
              boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '14px 16px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Bot size={18} color="white" />
                </div>
                <div>
                  <div style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>Nyaya AI</div>
                  <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 11 }}>
                    ● Legal Assistant • Hindi & English
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={clearChat} title="Clear chat" style={{
                  background: 'rgba(255,255,255,0.15)', border: 'none',
                  borderRadius: 8, width: 30, height: 30, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                }}>
                  <Trash2 size={13} />
                </button>
                <button onClick={() => setIsOpen(false)} style={{
                  background: 'rgba(255,255,255,0.15)', border: 'none',
                  borderRadius: 8, width: 30, height: 30, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                }}>
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div style={{
              flex: 1, overflowY: 'auto', padding: '14px 12px',
              display: 'flex', flexDirection: 'column', gap: 10,
              background: 'var(--bg-primary, #050510)'
            }}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: 'flex', gap: 8, alignItems: 'flex-start',
                    flexDirection: msg.role === 'user' ? 'row-reverse' : 'row'
                  }}
                >
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                    background: msg.role === 'user'
                      ? 'rgba(99,102,241,0.3)'
                      : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {msg.role === 'user'
                      ? <User size={13} color="#6366f1" />
                      : <Bot size={13} color="white" />}
                  </div>
                  <div style={{ maxWidth: '80%' }}>
                    <div style={{
                      padding: '10px 13px',
                      background: msg.role === 'user'
                        ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                        : 'rgba(255,255,255,0.06)',
                      color: 'rgba(255,255,255,0.9)',
                      borderRadius: msg.role === 'user'
                        ? '16px 16px 4px 16px'
                        : '16px 16px 16px 4px',
                      fontSize: 13, lineHeight: 1.65,
                      border: msg.role === 'assistant' ? '1px solid rgba(99,102,241,0.2)' : 'none'
                    }}>
                      {formatMessage(msg.content)}
                    </div>
                    {msg.role === 'assistant' && isSupported && (
                      <button
                        className="floating-speak-button"
                        onClick={() => speakingId === `floating-${i}`
                          ? stop()
                          : speak(msg.content.replace(/\*\*/g, ''), language, `floating-${i}`)}
                      >
                        {speakingId === `floating-${i}`
                          ? <VolumeX size={11} />
                          : <Volume2 size={11} />}
                        {speakingId === `floating-${i}` ? 'Stop' : 'Listen'}
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <Bot size={13} color="white" />
                  </div>
                  <div style={{
                    padding: '10px 14px',
                    background: 'rgba(255,255,255,0.06)',
                    borderRadius: '16px 16px 16px 4px',
                    border: '1px solid rgba(99,102,241,0.2)',
                    display: 'flex', gap: 5, alignItems: 'center'
                  }}>
                    {[0, 1, 2].map(k => (
                      <motion.div key={k}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.5, delay: k * 0.12, repeat: Infinity }}
                        style={{ width: 6, height: 6, borderRadius: '50%', background: '#6366f1' }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {showQuick && (
              <div style={{
                padding: '8px 12px',
                borderTop: '1px solid rgba(99,102,241,0.15)',
                background: 'rgba(99,102,241,0.04)'
              }}>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Quick Questions
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {QUICK_QUESTIONS.map((q, i) => (
                    <button key={i} onClick={() => sendMessage(q.q)} style={{
                      background: 'rgba(99,102,241,0.15)',
                      border: '1px solid rgba(99,102,241,0.3)',
                      borderRadius: 20, padding: '4px 10px',
                      cursor: 'pointer', fontSize: 11,
                      color: 'rgba(255,255,255,0.75)',
                      fontFamily: 'inherit', transition: 'all 0.2s'
                    }}
                      onMouseEnter={e => { e.target.style.background = 'rgba(99,102,241,0.35)'; e.target.style.color = 'white'; }}
                      onMouseLeave={e => { e.target.style.background = 'rgba(99,102,241,0.15)'; e.target.style.color = 'rgba(255,255,255,0.75)'; }}
                    >
                      {q.label} / {q.labelHi}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div style={{
              padding: '10px 12px',
              borderTop: '1px solid rgba(99,102,241,0.2)',
              display: 'flex', gap: 8, alignItems: 'center',
              background: 'var(--bg-card, #0f0f23)'
            }}>
              <button
                onClick={isListening ? stopVoice : startVoice}
                title={isListening ? 'Stop listening' : 'Voice input (Hindi/English)'}
                style={{
                  background: isListening ? 'rgba(239,68,68,0.2)' : 'rgba(99,102,241,0.15)',
                  border: `1px solid ${isListening ? 'rgba(239,68,68,0.5)' : 'rgba(99,102,241,0.3)'}`,
                  borderRadius: 10, width: 36, height: 36,
                  cursor: 'pointer', color: isListening ? '#ef4444' : '#6366f1',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, transition: 'all 0.2s'
                }}
              >
                {isListening ? <MicOff size={14} /> : <Mic size={14} />}
              </button>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder="Ask in Hindi या English..."
                style={{
                  flex: 1, padding: '9px 13px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(99,102,241,0.25)',
                  borderRadius: 10, color: 'rgba(255,255,255,0.9)',
                  fontSize: 13, fontFamily: 'inherit', outline: 'none',
                  transition: 'border 0.2s'
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(99,102,241,0.25)'}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || isLoading}
                style={{
                  background: input.trim() && !isLoading
                    ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                    : 'rgba(99,102,241,0.2)',
                  border: 'none', borderRadius: 10, width: 36, height: 36,
                  cursor: input.trim() && !isLoading ? 'pointer' : 'default',
                  color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, transition: 'all 0.2s'
                }}
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

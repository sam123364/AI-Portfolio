import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MessageSquare, X, Send, RotateCcw, ArrowUpRight, Loader } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import useSimulationStore from '../store/useSimulationStore';
import { getStarterPrompts, getOfflineReply } from '../utils/chatbotEngine';

const STORAGE_KEY = 'tradewise_chat_history';

const INITIAL_MESSAGE = {
  role: 'assistant',
  title: 'Learning Assistant',
  text: 'Ask about investing fundamentals (compounding, valuation, risk, market cycles) or how TradeWise features work. Works even before connecting your backend or signing in.',
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [modeLabel, setModeLabel] = useState('Study Guide');
  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [INITIAL_MESSAGE];
  });

  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const currentSimulatedDate = useSimulationStore((s) => s.currentSimulatedDate);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen, messages]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const starterPrompts = getStarterPrompts(location.pathname);

  const sendMessage = async (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text || isSending) return;

    const userMsg = { role: 'user', text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (rawText === undefined) setInput('');
    setIsSending(true);

    const context = {
      route: location.pathname,
      simulatedDate: user ? currentSimulatedDate : null,
      isAuthenticated: Boolean(user),
    };

    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const res = await fetch(`${apiBase}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          context,
          history: nextHistory.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && !data.fallback && data.reply) {
          setModeLabel('AI Tutor');
          setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
          setIsSending(false);
          return;
        }
      }
    } catch {
      // Backend unreachable or timed out; fall back to offline learner engine
    }

    const offline = getOfflineReply(text, context);
    setModeLabel('Study Guide');
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        title: offline.title,
        text: offline.text,
        action: offline.action || null,
      },
    ]);
    setIsSending(false);
  };

  const handleClear = () => {
    setMessages([INITIAL_MESSAGE]);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <>
      {/* Floating Launcher */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open TradeWise Learning Assistant"
          style={{
            position: 'fixed',
            bottom: '22px',
            right: '22px',
            zIndex: 900,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 16px',
            background: 'var(--bg-card)',
            color: 'var(--text-main)',
            border: '1px solid var(--border-hover)',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-lg)',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.875rem',
            fontFamily: 'var(--font-sans)',
          }}
        >
          <MessageSquare size={16} color="var(--accent-primary)" />
          <span>Ask Tutor</span>
        </button>
      )}

      {/* Slide-over / Docked Chat Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="TradeWise Learning Assistant"
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: 'min(390px, calc(100vw - 24px))',
            height: 'min(540px, calc(100vh - 40px))',
            zIndex: 950,
            background: 'var(--bg-modal)',
            border: '1px solid var(--border-hover)',
            borderRadius: '10px',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '12px 16px',
              borderBottom: '1px solid var(--border-color)',
              background: 'var(--bg-card)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
              <MessageSquare size={16} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  TradeWise Tutor
                </div>
                <div className="tabular-nums" style={{ fontSize: '0.7rem', color: 'var(--text-subtle)' }}>
                  {modeLabel} · {user ? 'Signed in' : 'Guest mode'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                type="button"
                onClick={handleClear}
                title="Clear conversation"
                aria-label="Clear conversation"
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  padding: '5px 8px',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.75rem',
                }}
              >
                <RotateCcw size={12} />
                <span>Clear</span>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close (Esc)"
                aria-label="Close chat"
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  width: '28px',
                  height: '28px',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={idx}
                  style={{
                    alignSelf: isUser ? 'flex-end' : 'flex-start',
                    maxWidth: '88%',
                    padding: '10px 13px',
                    borderRadius: '8px',
                    background: isUser ? 'var(--accent-primary)' : 'var(--bg-surface)',
                    color: isUser ? 'var(--text-on-accent)' : 'var(--text-main)',
                    border: isUser ? 'none' : '1px solid var(--border-color)',
                    fontSize: '0.86rem',
                    lineHeight: 1.55,
                  }}
                >
                  {!isUser && msg.title && (
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: 'var(--accent-primary)',
                        marginBottom: '4px',
                      }}
                    >
                      {msg.title}
                    </div>
                  )}
                  <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                  {!isUser && msg.action && (
                    <button
                      type="button"
                      onClick={() => {
                        navigate(msg.action.path);
                        setIsOpen(false);
                      }}
                      style={{
                        marginTop: '8px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '5px 10px',
                        background: 'var(--accent-soft)',
                        color: 'var(--accent-primary)',
                        border: '1px solid var(--border-hover)',
                        borderRadius: '6px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {msg.action.label} <ArrowUpRight size={13} />
                    </button>
                  )}
                </div>
              );
            })}

            {isSending && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-muted)',
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Loader size={13} className="spin" />
                <span>Thinking...</span>
              </div>
            )}

            {/* Starter Prompts when conversation is fresh */}
            {messages.length <= 1 && !isSending && (
              <div style={{ marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Suggested questions
                </div>
                {starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      background: 'transparent',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      color: 'var(--text-muted)',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      transition: 'border-color 0.15s, color 0.15s',
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-hover)';
                      e.currentTarget.style.color = 'var(--text-main)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.color = 'var(--text-muted)';
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            style={{
              padding: '10px 12px',
              borderTop: '1px solid var(--border-color)',
              background: 'var(--bg-card)',
              display: 'flex',
              gap: '8px',
              alignItems: 'center',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about investing or TradeWise..."
              style={{
                flex: 1,
                padding: '9px 12px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                color: 'var(--text-main)',
                fontSize: '0.86rem',
                outline: 'none',
                fontFamily: 'var(--font-sans)',
              }}
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              style={{
                padding: '9px 12px',
                background: 'var(--accent-primary)',
                color: 'var(--text-on-accent)',
                border: 'none',
                borderRadius: '6px',
                cursor: !input.trim() || isSending ? 'not-allowed' : 'pointer',
                opacity: !input.trim() || isSending ? 0.5 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

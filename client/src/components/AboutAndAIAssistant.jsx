import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bot, Send, Target } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import BlurRevealHeading from './BlurRevealHeading';

gsap.registerPlugin(ScrollTrigger);

const QUICK_QUESTIONS = [
  'Where is Oshan based?',
  'What is Oshan’s MERN stack experience?',
  'Which projects use Google Gemini?',
];

export default function AboutAndAIAssistant() {
  const sectionRef = useRef(null);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hi! I am Oshan’s MERN + Gemini Portfolio Assistant. Ask me about his Bhopal CSE background, tech stack, or live projects.',
    },
  ]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-blur-anim',
        { y: 34, opacity: 0, filter: 'blur(12px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,filter',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const askAssistant = async (textToAsk) => {
    const trimmed = textToAsk.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setQuestion('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: 'bot', text: data.answer || 'Could not generate a response right now.' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: 'Backend API is offline right now — start the Express server (`npm run dev`) to enable live AI responses.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="about" ref={sectionRef} className="section">
      <div className="container">
        <div className="split-grid">
          <div className="glass-panel about-blur-anim">
            <div className="section-eyebrow">About Me</div>
            <BlurRevealHeading
              as="h3"
              text="Learning by Building, Shipping Real Products"
              accentWord="Real"
              className="section-title compact-title"
              style={{ marginBottom: 14 }}
            />

            {PROFILE.aboutParagraphs.map((para, index) => (
              <p key={index} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 11 }}>
                {para}
              </p>
            ))}

            <div
              style={{
                marginTop: 14,
                padding: 14,
                borderRadius: 12,
                background: 'rgba(255, 107, 26, 0.08)',
                border: '1px solid rgba(255, 107, 26, 0.25)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  color: 'var(--accent-gold)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  marginBottom: 6,
                }}
              >
                <Target size={15} /> MY OBJECTIVE
              </div>
              <p style={{ color: '#e7e5e4', fontSize: '0.86rem' }}>{PROFILE.objective}</p>
            </div>
          </div>

          <div className="glass-panel about-blur-anim">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Bot size={22} color="#ff6b1a" />
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                    Portfolio AI Assistant
                  </h3>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    Express /api/assistant · Google Gemini Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="assistant-messages">
              {messages.map((m, idx) => (
                <div key={idx} className={`chat-bubble ${m.role}`}>
                  {m.text}
                </div>
              ))}
              {loading && <div className="chat-bubble bot">Thinking...</div>}
            </div>

            <div className="quick-prompts">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="quick-prompt-btn"
                  onClick={() => askAssistant(q)}
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              className="inline-form"
              onSubmit={(e) => {
                e.preventDefault();
                askAssistant(question);
              }}
            >
              <input
                type="text"
                className="input-field"
                placeholder="Ask about Oshan, Bhopal, MERN stack, or projects..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              <button type="submit" className="btn-primary" style={{ padding: '12px 18px' }} disabled={loading}>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

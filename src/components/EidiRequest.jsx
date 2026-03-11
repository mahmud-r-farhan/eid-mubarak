import React, { useState, useRef, useCallback, useEffect } from 'react';
import { toPng } from 'html-to-image';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  GeometricPattern,
  OrnamentCorner,
  CrescentMoon,
  EightPointStar,
  OrnamentalDivider,
} from './IslamicArt';
import {
  inputStyle,
  labelStyle,
  handleFocus,
  handleBlur,
  loadCardFonts,
} from './cardStyles';

// ─── Eidi Card (exported) ─────────────────────────────────────────────────────
const EidiCardExport = React.forwardRef(({ recipient, sender, reason, amount, customMessage, theme }, ref) => {
  const T = theme;
  return (
    <div ref={ref} style={{
      width: 560, height: 320,
      background: T.bg,
      fontFamily: "'Cinzel', Georgia, serif",
      position: 'relative',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      <GeometricPattern color={T.pat} opacity={0.14} patternId={`eidi-card-${T.id}`} />
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 80% 80% at 50% 50%, ${T.glowSoft}, transparent)`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 8, border: `1.5px solid ${T.border}44`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 14, border: `0.8px solid ${T.border}22`, pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', top: 4, left: 4 }}><OrnamentCorner color={T.accent} size={52} /></div>
      <div style={{ position: 'absolute', top: 4, right: 4 }}><OrnamentCorner color={T.accent} size={52} flip /></div>
      <div style={{ position: 'absolute', bottom: 4, left: 4 }}><OrnamentCorner color={T.accent} size={52} flipY /></div>
      <div style={{ position: 'absolute', bottom: 4, right: 4 }}><OrnamentCorner color={T.accent} size={52} flip flipY /></div>

      <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 60px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <EightPointStar size={9} color={`${T.accent}99`} />
          <span style={{ fontFamily: "'Cinzel', Georgia, serif", fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: `${T.accent}bb` }}>
            Official Eidi Request · Eid-ul-Fitr 1447H
          </span>
          <EightPointStar size={9} color={`${T.accent}99`} />
        </div>

        <OrnamentalDivider color={T.accent} width={200} />

        <div style={{ marginTop: 10, fontFamily: "'Cinzel Decorative', Georgia, serif", fontSize: 15, color: T.text, letterSpacing: '0.05em', textAlign: 'center' }}>
          Dear <span style={{ color: T.accent }}>{recipient || 'Beloved'}</span>,
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '8px 0 4px' }}>
          <CrescentMoon size={14} color={`${T.accent}80`} />
          <span style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 12, fontStyle: 'italic', color: `${T.text}99`, letterSpacing: '0.03em' }}>
            Eid Mubarak!
          </span>
          <CrescentMoon size={14} color={`${T.accent}80`} />
        </div>

        <div style={{ fontFamily: "'Crimson Text', Georgia, serif", fontStyle: 'italic', fontSize: 13, color: `${T.text}cc`, textAlign: 'center', lineHeight: 1.6, maxWidth: 380, marginBottom: 6 }}>
          "{reason}"
        </div>

        {/* Custom message (optional) */}
        {customMessage && (
          <div style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 11, color: `${T.text}88`, textAlign: 'center', lineHeight: 1.5, maxWidth: 340, marginBottom: 4, fontStyle: 'italic' }}>
            — {customMessage}
          </div>
        )}

        {amount && (
          <div style={{ margin: '6px 0 4px', padding: '5px 18px', borderRadius: 20, border: `1px solid ${T.border}55`, background: T.glowSoft, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: "'Cinzel', Georgia, serif", fontSize: 10, letterSpacing: '0.12em', color: T.accent, textTransform: 'uppercase' }}>
              Humble Request:
            </span>
            <span style={{ fontFamily: "'Cinzel Decorative', Georgia, serif", fontSize: 13, color: T.accent, fontWeight: 700 }}>
              {amount}
            </span>
          </div>
        )}

        <div style={{ margin: '6px 0' }}>
          <OrnamentalDivider color={`${T.accent}55`} width={120} />
        </div>

        <div style={{ fontFamily: "'Crimson Text', Georgia, serif", fontStyle: 'italic', fontSize: 14, fontWeight: 600, color: T.accent }}>
          — With love, {sender || 'Your Beloved'} 🧧
        </div>
      </div>
    </div>
  );
});

// ─── Themes ───────────────────────────────────────────────────────────────────
const THEMES = [
  {
    id: 'gold-night', label: 'Golden Night', emoji: '✨',
    bg: 'linear-gradient(140deg, #0e0500 0%, #1e0e00 50%, #100800 100%)',
    border: '#C8972A', accent: '#D4AF37', text: '#F5E6C8',
    pat: '#7a5a10', glowSoft: 'rgba(212,175,55,0.1)',
  },
  {
    id: 'emerald', label: 'Sacred Green', emoji: '🌿',
    bg: 'linear-gradient(140deg, #011208 0%, #012d17 50%, #010e07 100%)',
    border: '#27AE60', accent: '#2ECC71', text: '#E8F8EF',
    pat: '#145A32', glowSoft: 'rgba(39,174,96,0.1)',
  },
  {
    id: 'celestial', label: 'Celestial', emoji: '🌙',
    bg: 'linear-gradient(140deg, #020816 0%, #060f2e 50%, #03091e 100%)',
    border: '#4A90D9', accent: '#5B9BD5', text: '#E8F0FA',
    pat: '#1A3A6E', glowSoft: 'rgba(74,144,217,0.1)',
  },
  {
    id: 'rose', label: 'Rose Ivory', emoji: '🌹',
    bg: 'linear-gradient(140deg, #fdf8f2 0%, #fde8d8 50%, #fdf5ee 100%)',
    border: '#C0392B', accent: '#A93226', text: '#3D0C0C',
    pat: '#D4856A', glowSoft: 'rgba(192,57,43,0.07)',
  },
];

const REASONS = [
  { label: 'Good Muslim', value: 'I fasted every day of Ramadan and was an absolute angel. I have earned this Eidi! 😇', emoji: '🌙' },
  { label: 'Eid Tradition', value: 'It is literally a sunnah to give Eidi on Eid. I am here to help you fulfill it! 📜', emoji: '🕌' },
  { label: 'Shopping Fund', value: 'My Eid outfit fund is critically underfunded. Please, this is urgent. 🛍️', emoji: '🛍️' },
  { label: 'Sweets Budget', value: 'The mithai is expensive this year and I simply cannot manage without your generous contribution. 🍬', emoji: '🍬' },
  { label: 'Deserving Kid', value: 'I grew 2 inches taller, got better grades, and barely argued with anyone. I have been outstanding. 🏆', emoji: '🏆' },
  { label: 'Custom', value: '', emoji: '✍️' },
];

// ─── Main Component ───────────────────────────────────────────────────────────
const EidiRequest = () => {
  const [theme, setTheme] = useState(THEMES[0]);
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');
  const [reasonKey, setReasonKey] = useState(0);
  const [customReason, setCustomReason] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [amount, setAmount] = useState('');
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);
  const cardRef = useRef(null);

  const selectedReason = REASONS[reasonKey];
  const finalReason = selectedReason.value === '' ? customReason : selectedReason.value;

  useEffect(() => { loadCardFonts(); }, []);

  const handleDownload = useCallback(async () => {
    if (!cardRef.current || exporting) return;
    setExporting(true);
    
    // trigger celebration!
    confetti({
      particleCount: 150, spread: 80, origin: { y: 0.6 },
      colors: ['#D4AF37', '#27AE60', '#fff', '#fde68a', '#C0392B'],
    });

    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `eidi-request-${(recipient || 'card').toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = dataUrl;
      link.click();
      setExported(true);
      setTimeout(() => setExported(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setExporting(false);
    }
  }, [exporting, recipient]);

  return (
    <div style={{
      maxWidth: 1200, margin: '0 auto', padding: '60px 16px',
      fontFamily: "'Cinzel', Georgia, serif", position: 'relative', zIndex: 1,
    }}>
      
      {/* ─── Header Section ─── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: 40 }}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginBottom: 12 }}
        >
          <EightPointStar size={14} color="rgba(212,175,55,0.4)" />
          <div style={{ fontSize: 42 }}>🧧</div>
          <EightPointStar size={14} color="rgba(212,175,55,0.4)" />
        </motion.div>

        <h2 style={{
          fontFamily: "'Cinzel Decorative', Georgia, serif",
          fontSize: 'clamp(28px, 5vw, 42px)',
          background: 'linear-gradient(135deg, #C8972A 0%, #F5D670 45%, #D4AF37 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          letterSpacing: '0.05em', marginBottom: 10,
        }}>
          Eidi Request Studio
        </h2>
        <div style={{ fontFamily: "'Amiri', Georgia, serif", fontSize: 18, color: 'rgba(212,175,55,0.5)', marginBottom: 16 }}>
          عيديّة مباركة
        </div>
        <p style={{
          fontFamily: "'Crimson Text', Georgia, serif", fontStyle: 'italic', fontSize: 16,
          color: 'rgba(245,230,200,0.5)', maxWidth: 540, margin: '0 auto', lineHeight: 1.7,
        }}>
          Create a beautifully crafted Eidi request card with a live preview.<br />
          Send it to your elders, siblings, or friends. They simply cannot say no.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32 }}>
          <OrnamentalDivider color="rgba(212,175,55,0.2)" width={200} />
        </div>
      </motion.div>

      {/* ─── Studio Designer Grid ─── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{
          background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(212,175,55,0.15)', borderRadius: 28,
          padding: '40px 32px', position: 'relative', overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
        }}
        className="eidi-studio-card"
      >
        <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'rgba(212,175,55,0.06)', filter: 'blur(40px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(39,174,96,0.05)', filter: 'blur(40px)', pointerEvents: 'none' }} />

        <div className="eidi-studio-grid" style={{ display: 'grid', gap: 40, position: 'relative', zIndex: 1 }}>
          
          {/* ─── Left Column: Controls ─── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0 }}>
            
            <div style={{ display: 'flex', gap: 16 }} className="eidi-input-row">
              {/* Recipient */}
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>Send To</label>
                <input
                  value={recipient} onChange={e => setRecipient(e.target.value)}
                  placeholder="Bhai, Apa, Uncle…"
                  style={inputStyle} onFocus={handleFocus} onBlur={handleBlur}
                />
              </div>

              {/* Sender */}
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>Your Name</label>
                <input
                  value={sender} onChange={e => setSender(e.target.value)}
                  placeholder="Your good name"
                  style={inputStyle} onFocus={handleFocus} onBlur={handleBlur}
                />
              </div>
            </div>

            {/* Reason picker */}
            <div>
              <label style={labelStyle}>Compelling Reason</label>
              <div style={{ display: 'grid', gap: 8 }} className="eidi-reason-grid">
                {REASONS.map((r, i) => (
                  <button
                    key={i}
                    onClick={() => setReasonKey(i)}
                    style={{
                      padding: '12px', borderRadius: 12,
                      border: `1px solid ${reasonKey === i ? 'rgba(212,175,55,0.55)' : 'rgba(212,175,55,0.12)'}`,
                      background: reasonKey === i ? 'rgba(212,175,55,0.1)' : 'rgba(255,255,255,0.02)',
                      color: reasonKey === i ? '#D4AF37' : 'rgba(245,230,200,0.5)',
                      cursor: 'pointer', fontSize: 13, fontFamily: "'Crimson Text', Georgia, serif",
                      textAlign: 'left', display: 'flex', alignItems: 'center', gap: 10, transition: 'all 0.2s',
                    }}
                  >
                    <span style={{ fontSize: 16 }}>{r.emoji}</span>
                    <span style={{ fontStyle: 'italic' }}>{r.label}</span>
                    {reasonKey === i && <span style={{ marginLeft: 'auto', fontSize: 12 }}>✓</span>}
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {selectedReason.value === '' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ marginTop: 12, overflow: 'hidden' }}
                  >
                    <textarea
                      rows={3} value={customReason}
                      onChange={e => setCustomReason(e.target.value)}
                      placeholder="Write your most persuasive reason here…"
                      style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                      onFocus={handleFocus} onBlur={handleBlur}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Custom Message (optional) */}
            <div>
              <label style={labelStyle}>
                Personal Note <span style={{ color: 'rgba(212,175,55,0.3)', letterSpacing: '0.1em', fontStyle: 'italic', fontSize: 10 }}>(optional)</span>
              </label>
              <textarea
                rows={2}
                value={customMessage}
                onChange={e => setCustomMessage(e.target.value)}
                placeholder="Add a personal touch to your request..."
                style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                onFocus={handleFocus} onBlur={handleBlur}
              />
            </div>

            {/* Amount / Theme Row */}
            <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }} className="eidi-bottom-row">
              {/* Amount */}
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>Suggested Amount <span style={{ color: 'rgba(212,175,55,0.3)', letterSpacing: '0.1em', fontStyle: 'italic', fontSize: 10 }}>(optional)</span></label>
                <input
                  value={amount} onChange={e => setAmount(e.target.value)}
                  placeholder="e.g. ৳500, $20…"
                  style={{ ...inputStyle, fontSize: 16, fontFamily: "'Cinzel Decorative', serif", fontWeight: 'bold', color: '#D4AF37' }} 
                  onFocus={handleFocus} onBlur={handleBlur}
                />
              </div>

              {/* Theme selector */}
              <div style={{ flex: 1.5 }}>
                <label style={labelStyle}>Card Theme</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {THEMES.map(t => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t)}
                      title={t.label}
                      style={{
                        flex: 1, aspectRatio: '1', borderRadius: 12,
                        border: `2px solid ${theme.id === t.id ? t.accent : 'rgba(255,255,255,0.06)'}`,
                        background: t.bg, cursor: 'pointer', overflow: 'hidden',
                        boxShadow: theme.id === t.id ? `0 0 12px ${t.glowSoft}` : 'none',
                        transform: theme.id === t.id ? 'scale(1.08)' : 'scale(1)',
                        transition: 'all 0.2s', position: 'relative',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
                      }}
                    >
                      <GeometricPattern color={t.pat} opacity={0.2} patternId={`eidi-theme-grid-${t.id}`} />
                      <span style={{ position: 'relative', zIndex: 1 }}>{t.emoji}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ─── Right Column: Live Preview ─── */}
          <div className="eidi-preview-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 0, position: 'sticky', top: 30 }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(212,175,55,0.5)' }}>
                ◆ Live Preview ◆
              </span>
            </div>

            {/* Card preview wrapper */}
            <div className="eidi-card-scale-wrapper" style={{
              overflow: 'hidden',
              borderRadius: 16,
              boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(212,175,55,0.15), 0 0 50px ${theme.glowSoft}`,
              marginBottom: 24,
            }}>
              <div style={{ transform: 'scale(var(--eidi-scale, 1))', transformOrigin: 'top left', width: 560, height: 320 }}>
                <EidiCardExport
                  ref={cardRef}
                  recipient={recipient || 'Your Beloved'}
                  sender={sender || 'Me'}
                  reason={finalReason || 'I have been outstanding. Please reward accordingly.'}
                  amount={amount}
                  customMessage={customMessage}
                  theme={theme}
                />
              </div>
            </div>

            {/* Action buttons */}
            <motion.button
              whileHover={!exporting ? { scale: 1.03 } : {}}
              whileTap={!exporting ? { scale: 0.97 } : {}}
              onClick={handleDownload}
              disabled={exporting}
              style={{
                width: '100%', maxWidth: 360, padding: '16px 20px', borderRadius: 14, border: 'none',
                cursor: exporting ? 'wait' : 'pointer',
                background: exported
                  ? 'linear-gradient(135deg, #145A32, #1E8449)'
                  : 'linear-gradient(135deg, #8B6914, #D4AF37, #C8972A)',
                color: exported ? '#A9DFBF' : '#1a0800',
                fontFamily: "'Cinzel', Georgia, serif",
                fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase',
                boxShadow: exported ? 'none' : '0 8px 24px rgba(212,175,55,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                transition: 'all 0.3s',
              }}
            >
              {exporting ? '⟳ Generating HD Card...' : exported ? '✓ Downloaded!' : '⬇ Download & Send'}
            </motion.button>
            
            <p style={{ fontFamily: "'Crimson Text', serif", fontStyle: 'italic', fontSize: 12, color: 'rgba(212,175,55,0.4)', marginTop: 12 }}>
              Exports as a high-quality (1120 × 640) PNG image.
            </p>

          </div>
        </div>
      </motion.div>

      <style>{`
        * { box-sizing: border-box; }
        
        .eidi-reason-grid { grid-template-columns: 1fr 1fr; }
        
        /* ── Desktop: two-column layout ── */
        @media (min-width: 961px) {
          .eidi-studio-grid { grid-template-columns: minmax(0, 480px) minmax(0, 1fr); align-items: start; }
        }
        
        /* ── Mobile & Tablet: single column, stacked ── */
        @media (max-width: 960px) {
          .eidi-studio-card { padding: 30px 20px !important; }
          .eidi-studio-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .eidi-preview-panel { position: static !important; order: -1; }
        }
        
        @media (max-width: 600px) {
           .eidi-input-row { flex-direction: column; gap: 16px !important; }
           .eidi-bottom-row { flex-direction: column; gap: 20px !important; }
        }

        @media (max-width: 480px) {
          .eidi-reason-grid { grid-template-columns: 1fr; }
        }

        /* ── Card preview scaling via container ── */
        .eidi-card-scale-wrapper {
          --eidi-scale: 1;
          width: calc(560px * var(--eidi-scale));
          height: calc(320px * var(--eidi-scale));
          transition: all 0.2s ease-out;
        }
        
        /* Breakpoints for exact fit on screens */
        @media (max-width: 360px) { .eidi-card-scale-wrapper { --eidi-scale: 0.45; } }
        @media (min-width: 361px) and (max-width: 420px) { .eidi-card-scale-wrapper { --eidi-scale: 0.52; } }
        @media (min-width: 421px) and (max-width: 480px) { .eidi-card-scale-wrapper { --eidi-scale: 0.62; } }
        @media (min-width: 481px) and (max-width: 580px) { .eidi-card-scale-wrapper { --eidi-scale: 0.74; } }
        @media (min-width: 581px) and (max-width: 768px) { .eidi-card-scale-wrapper { --eidi-scale: 0.9; } }
        @media (min-width: 769px) and (max-width: 960px) { .eidi-card-scale-wrapper { --eidi-scale: 1; } }
        @media (min-width: 961px) and (max-width: 1080px) { .eidi-card-scale-wrapper { --eidi-scale: 0.75; } }
        @media (min-width: 1081px) and (max-width: 1200px) { .eidi-card-scale-wrapper { --eidi-scale: 0.85; } }
        @media (min-width: 1201px) { .eidi-card-scale-wrapper { --eidi-scale: 1; } }
      `}</style>
    </div>
  );
};

export default EidiRequest;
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
  UploadIcon,
} from './IslamicArt';
import {
  inputStyle,
  labelStyle,
  tabStyle,
  handleFocus,
  handleBlur,
  loadCardFonts,
} from './cardStyles';

// ─── Templates ────────────────────────────────────────────────────────────────
const TEMPLATES = [
  {
    id: 'imperial-gold',
    name: 'Imperial Gold',
    emoji: '👑',
    bg: 'linear-gradient(160deg, #1a0a00 0%, #2d1500 35%, #1a0e00 65%, #0d0500 100%)',
    bgSolid: '#150800',
    border: '#C8972A',
    borderGlow: 'rgba(200,151,42,0.35)',
    text: '#F5E6C8',
    textSecondary: '#D4AF6A',
    accent: '#D4AF37',
    accentSoft: 'rgba(212,175,55,0.15)',
    patternColor: '#C8972A',
    frameColor: '#8B6914',
    mood: 'Regal & Opulent',
  },
  {
    id: 'sacred-emerald',
    name: 'Sacred Emerald',
    emoji: '🌿',
    bg: 'linear-gradient(160deg, #011a0d 0%, #012d17 40%, #01200f 70%, #010d06 100%)',
    bgSolid: '#011208',
    border: '#2ECC71',
    borderGlow: 'rgba(46,204,113,0.3)',
    text: '#E8F8EF',
    textSecondary: '#7DCEA0',
    accent: '#27AE60',
    accentSoft: 'rgba(39,174,96,0.15)',
    patternColor: '#1A8A4A',
    frameColor: '#145A32',
    mood: 'Lush & Sacred',
  },
  {
    id: 'celestial-blue',
    name: 'Celestial Blue',
    emoji: '🌙',
    bg: 'linear-gradient(160deg, #020816 0%, #060f2e 40%, #04102a 70%, #010510 100%)',
    bgSolid: '#030a1a',
    border: '#5B9BD5',
    borderGlow: 'rgba(91,155,213,0.35)',
    text: '#E8F0FA',
    textSecondary: '#7FB3E8',
    accent: '#4A90D9',
    accentSoft: 'rgba(74,144,217,0.15)',
    patternColor: '#2B5E9E',
    frameColor: '#1A3A6E',
    mood: 'Mystical & Serene',
  },
  {
    id: 'rose-ivory',
    name: 'Rose Ivory',
    emoji: '🌹',
    bg: 'linear-gradient(160deg, #fdf8f2 0%, #fef0e6 40%, #fde8d8 70%, #fdf5ee 100%)',
    bgSolid: '#fdf8f2',
    border: '#C0392B',
    borderGlow: 'rgba(192,57,43,0.2)',
    text: '#3D0C0C',
    textSecondary: '#8B2020',
    accent: '#C0392B',
    accentSoft: 'rgba(192,57,43,0.1)',
    patternColor: '#D4856A',
    frameColor: '#8B4513',
    mood: 'Warm & Elegant',
  },
  {
    id: 'amethyst-dusk',
    name: 'Amethyst Dusk',
    emoji: '🔮',
    bg: 'linear-gradient(160deg, #0e0318 0%, #1a0530 40%, #150425 70%, #0a0214 100%)',
    bgSolid: '#0c0218',
    border: '#9B59B6',
    borderGlow: 'rgba(155,89,182,0.35)',
    text: '#F0E8F8',
    textSecondary: '#C39BD3',
    accent: '#8E44AD',
    accentSoft: 'rgba(142,68,173,0.15)',
    patternColor: '#6C3483',
    frameColor: '#4A235A',
    mood: 'Mystical & Dreamy',
  },
  {
    id: 'pearl-silver',
    name: 'Pearl Silver',
    emoji: '🕌',
    bg: 'linear-gradient(160deg, #f8f9fa 0%, #edf2f7 40%, #e2e8f0 70%, #f1f5f9 100%)',
    bgSolid: '#f5f6f8',
    border: '#718096',
    borderGlow: 'rgba(113,128,150,0.3)',
    text: '#1A202C',
    textSecondary: '#4A5568',
    accent: '#2D3748',
    accentSoft: 'rgba(45,55,72,0.08)',
    patternColor: '#CBD5E0',
    frameColor: '#A0AEC0',
    mood: 'Minimal & Pure',
  },
];

const ARABIC_GREETINGS = ['عيد مبارك', 'تقبل الله منا ومنكم'];

// ─── Eid Card (the actual card rendered for export) ──────────────────────────
const EidCard = React.forwardRef(({ tpl, userName, message, photo, arabicGreeting, showArabic }, ref) => {
  const isDark = ['imperial-gold', 'sacred-emerald', 'celestial-blue', 'amethyst-dusk'].includes(tpl.id);

  return (
    <div
      ref={ref}
      style={{
        width: 540,
        height: 540,
        background: tpl.bg,
        fontFamily: "'Crimson Text', Georgia, serif",
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <GeometricPattern color={tpl.patternColor} opacity={isDark ? 0.18 : 0.1} patternId={`eid-card-${tpl.id}`} />

      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse 70% 70% at 50% 50%, ${tpl.accentSoft}, transparent)`,
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'absolute', inset: 12, border: `1.5px solid ${tpl.border}55`, borderRadius: 4, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 18, border: `1px solid ${tpl.border}33`, borderRadius: 2, pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', top: 8, left: 8 }}><OrnamentCorner color={tpl.accent} /></div>
      <div style={{ position: 'absolute', top: 8, right: 8 }}><OrnamentCorner color={tpl.accent} flip /></div>
      <div style={{ position: 'absolute', bottom: 8, left: 8 }}><OrnamentCorner color={tpl.accent} flipY /></div>
      <div style={{ position: 'absolute', bottom: 8, right: 8 }}><OrnamentCorner color={tpl.accent} flip flipY /></div>

      <div style={{
        position: 'relative', zIndex: 2,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        height: '100%', padding: '30px 40px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <EightPointStar size={10} color={tpl.accent} />
          <CrescentMoon size={18} color={tpl.accent} />
          <EightPointStar size={14} color={tpl.accent} />
          <CrescentMoon size={18} color={tpl.accent} />
          <EightPointStar size={10} color={tpl.accent} />
        </div>

        {showArabic && (
          <div style={{
            fontFamily: "'Amiri', 'Scheherazade New', Georgia, serif",
            fontSize: 20, color: tpl.textSecondary,
            letterSpacing: '0.05em', marginBottom: 4,
            direction: 'rtl', opacity: 0.9,
          }}>
            {arabicGreeting}
          </div>
        )}

        <div style={{
          fontFamily: "'Cinzel Decorative', 'Playfair Display', Georgia, serif",
          fontSize: 36, fontWeight: 700, color: tpl.accent,
          letterSpacing: '0.06em', textAlign: 'center', lineHeight: 1.1,
          textShadow: isDark ? `0 0 30px ${tpl.borderGlow}` : 'none',
          marginBottom: 2,
        }}>
          Eid Mubarak
        </div>

        <div style={{ marginTop: 8, marginBottom: 8 }}>
          <OrnamentalDivider color={tpl.accent} width={220} />
        </div>

        <div style={{
          width: 120, height: 120, borderRadius: '50%', overflow: 'hidden',
          border: `3px solid ${tpl.border}`,
          boxShadow: `0 0 0 1px ${tpl.border}33, 0 0 20px ${tpl.borderGlow}`,
          background: tpl.accentSoft,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, marginBottom: 10, marginTop: 4,
        }}>
          {photo ? (
            <img src={photo} alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <CrescentMoon size={32} color={`${tpl.accent}60`} />
          )}
        </div>

        <div style={{
          fontFamily: "'Cinzel', 'Playfair Display', Georgia, serif",
          fontSize: 18, fontWeight: 700, color: tpl.text,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          marginBottom: 8, textAlign: 'center',
        }}>
          {userName || 'Your Name'}
        </div>

        <div style={{ marginBottom: 8 }}>
          <OrnamentalDivider color={tpl.frameColor} width={160} />
        </div>

        <div style={{
          fontFamily: "'Crimson Text', Georgia, serif",
          fontSize: 12.5, fontStyle: 'italic', color: `${tpl.text}bb`,
          textAlign: 'center', lineHeight: 1.65, maxWidth: 360,
          letterSpacing: '0.02em',
        }}>
          "{message}"
        </div>

        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <EightPointStar size={9} color={`${tpl.accent}80`} />
          <span style={{
            fontFamily: "'Cinzel', Georgia, serif", fontSize: 9,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: `${tpl.textSecondary}99`,
          }}>
            Eid-ul-Fitr · 1447H · 2026
          </span>
          <EightPointStar size={9} color={`${tpl.accent}80`} />
        </div>
      </div>
    </div>
  );
});

// ─── Main Card Studio ─────────────────────────────────────────────────────────
const CardStudio = () => {
  const [tpl, setTpl] = useState(TEMPLATES[0]);
  const [userName, setUserName] = useState('');
  const [message, setMessage] = useState('May this blessed Eid fill your heart with joy, your home with warmth, and your life with endless blessings.');
  const [photo, setPhoto] = useState(null);
  const [showArabic, setShowArabic] = useState(true);
  const [arabicGreeting, setArabicGreeting] = useState(ARABIC_GREETINGS[0]);
  const [exporting, setExporting] = useState(false);
  const [exportDone, setExportDone] = useState(false);
  const [activeTab, setActiveTab] = useState('content');
  const cardRef = useRef(null);

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const handleDownload = useCallback(async () => {
    if (!cardRef.current || exporting) return;
    setExporting(true);
    setExportDone(false);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true, pixelRatio: 2, backgroundColor: null,
      });
      const link = document.createElement('a');
      link.download = `eid-mubarak-${(userName || 'card').toLowerCase().replace(/\s+/g, '-')}-2026.png`;
      link.href = dataUrl;
      link.click();
      setExportDone(true);
      confetti({
        particleCount: 150, spread: 100, origin: { y: 0.55 },
        colors: ['#D4AF37', '#27AE60', '#FFFFFF', '#fde68a', '#C0392B', '#9B59B6'],
        scalar: 1.2,
      });
      setTimeout(() => setExportDone(false), 3000);
    } catch (err) {
      console.error('Export failed:', err);
    } finally {
      setExporting(false);
    }
  }, [exporting, userName]);

  useEffect(() => { loadCardFonts(); }, []);

  return (
    <div style={{
      fontFamily: "'Cinzel', Georgia, serif",
      color: '#F5E6C8',
      padding: '40px 16px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <EightPointStar size={18} color="#D4AF37" />
            <CrescentMoon size={28} color="#D4AF37" />
            <EightPointStar size={22} color="#D4AF37" />
            <CrescentMoon size={28} color="#D4AF37" />
            <EightPointStar size={18} color="#D4AF37" />
          </div>
          <h1 style={{
            fontFamily: "'Cinzel Decorative', Georgia, serif",
            fontSize: 'clamp(24px, 5vw, 44px)',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #C8972A 0%, #F5D670 40%, #D4AF37 60%, #A07820 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            letterSpacing: '0.06em', lineHeight: 1.2, marginBottom: 10,
          }}>
            Eid Card Studio
          </h1>
          <div style={{ fontFamily: "'Amiri', Georgia, serif", fontSize: 18, color: 'rgba(212,175,55,0.6)', marginBottom: 10 }}>
            عيد مبارك
          </div>
          <p style={{
            fontFamily: "'Crimson Text', Georgia, serif",
            fontStyle: 'italic', fontSize: 15,
            color: 'rgba(245,230,200,0.5)', maxWidth: 480, margin: '0 auto', lineHeight: 1.6,
          }}>
            Craft a beautifully personalized Eid greeting card with Islamic artistry — ready to share in moments.
          </p>
        </div>

        {/* ─── Responsive Grid ─── */}
        <div style={{
          display: 'grid',
          gap: 28,
          alignItems: 'start',
        }} className="studio-grid">

          {/* ─── Editor Panel ─── */}
          <div style={{
            background: 'rgba(255,255,255,0.025)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(212,175,55,0.15)',
            borderRadius: 20, overflow: 'hidden',
            width: '100%', minWidth: 0,
          }}>
            {/* Tabs */}
            <div style={{
              padding: '18px 24px 0',
              borderBottom: '1px solid rgba(212,175,55,0.1)',
              display: 'flex', gap: 4, flexWrap: 'wrap',
            }}>
              {['content', 'style', 'photo'].map(tab => (
                <button key={tab} style={tabStyle(activeTab === tab)} onClick={() => setActiveTab(tab)}>
                  {tab === 'content' ? '✍️ Content' : tab === 'style' ? '🎨 Style' : '📷 Photo'}
                </button>
              ))}
            </div>

            <div style={{ padding: '24px 20px' }}>
              <AnimatePresence mode="wait">
                {activeTab === 'content' && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
                  >
                    <div>
                      <label style={labelStyle}>Recipient Name</label>
                      <input
                        type="text" value={userName}
                        onChange={e => setUserName(e.target.value)}
                        placeholder="e.g. Mahmud, Rahman..."
                        style={inputStyle}
                        onFocus={handleFocus} onBlur={handleBlur}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Blessing Message</label>
                      <textarea
                        rows={4} value={message}
                        onChange={e => setMessage(e.target.value)}
                        style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                        onFocus={handleFocus} onBlur={handleBlur}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Arabic Greeting</label>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                        {ARABIC_GREETINGS.map(g => (
                          <button
                            key={g}
                            onClick={() => { setArabicGreeting(g); setShowArabic(true); }}
                            style={{
                              padding: '6px 14px', borderRadius: 8,
                              border: `1px solid ${arabicGreeting === g && showArabic ? 'rgba(212,175,55,0.6)' : 'rgba(212,175,55,0.15)'}`,
                              background: arabicGreeting === g && showArabic ? 'rgba(212,175,55,0.12)' : 'transparent',
                              color: arabicGreeting === g && showArabic ? '#D4AF37' : 'rgba(212,175,55,0.5)',
                              cursor: 'pointer', fontFamily: "'Amiri', Georgia, serif",
                              fontSize: 14, direction: 'rtl', transition: 'all 0.2s',
                            }}
                          >
                            {g}
                          </button>
                        ))}
                        <button
                          onClick={() => setShowArabic(false)}
                          style={{
                            padding: '6px 14px', borderRadius: 8,
                            border: `1px solid ${!showArabic ? 'rgba(212,175,55,0.6)' : 'rgba(212,175,55,0.15)'}`,
                            background: !showArabic ? 'rgba(212,175,55,0.12)' : 'transparent',
                            color: !showArabic ? '#D4AF37' : 'rgba(212,175,55,0.4)',
                            cursor: 'pointer', fontFamily: "'Cinzel', Georgia, serif",
                            fontSize: 10, letterSpacing: '0.1em', transition: 'all 0.2s',
                          }}
                        >
                          NONE
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'style' && (
                  <motion.div
                    key="style"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
                  >
                    <label style={labelStyle}>Choose Theme</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      {TEMPLATES.map(t => (
                        <button
                          key={t.id}
                          onClick={() => setTpl(t)}
                          style={{
                            borderRadius: 12,
                            border: `1.5px solid ${tpl.id === t.id ? t.border : 'rgba(255,255,255,0.07)'}`,
                            overflow: 'hidden', cursor: 'pointer', background: 'transparent',
                            boxShadow: tpl.id === t.id ? `0 0 14px ${t.borderGlow}` : 'none',
                            transition: 'all 0.2s', padding: 0, position: 'relative',
                          }}
                        >
                          <div style={{ width: '100%', aspectRatio: '1', background: t.bg, position: 'relative', overflow: 'hidden' }}>
                            <GeometricPattern color={t.patternColor} opacity={0.2} patternId={`tpl-preview-${t.id}`} />
                            <div style={{
                              position: 'absolute', inset: 0,
                              display: 'flex', flexDirection: 'column',
                              alignItems: 'center', justifyContent: 'center', gap: 4,
                            }}>
                              <span style={{ fontSize: 22 }}>{t.emoji}</span>
                              <span style={{
                                fontFamily: "'Cinzel Decorative', Georgia, serif",
                                fontSize: 8, color: t.accent, letterSpacing: '0.1em',
                              }}>Eid Mubarak</span>
                            </div>
                          </div>
                          <div style={{
                            padding: '6px 8px', background: 'rgba(0,0,0,0.5)',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          }}>
                            <span style={{ fontSize: 9, fontFamily: "'Cinzel', Georgia, serif", letterSpacing: '0.1em', color: 'rgba(245,230,200,0.7)', textTransform: 'uppercase' }}>
                              {t.name}
                            </span>
                            {tpl.id === t.id && (
                              <div style={{
                                width: 14, height: 14, borderRadius: '50%',
                                background: t.accent,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9,
                              }}>✓</div>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>

                    <div style={{
                      marginTop: 14, padding: '10px 14px', borderRadius: 10,
                      background: tpl.accentSoft || 'rgba(212,175,55,0.08)',
                      border: `1px solid ${tpl.border}33`,
                      display: 'flex', alignItems: 'center', gap: 8,
                    }}>
                      <span style={{ fontSize: 18 }}>{tpl.emoji}</span>
                      <div>
                        <div style={{ fontSize: 10, color: 'rgba(212,175,55,0.6)', fontFamily: "'Cinzel', Georgia, serif", letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                          Selected Theme
                        </div>
                        <div style={{ fontSize: 13, color: tpl.accent || '#D4AF37', fontFamily: "'Crimson Text', Georgia, serif", fontStyle: 'italic' }}>
                          {tpl.name} — {tpl.mood}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'photo' && (
                  <motion.div
                    key="photo"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
                  >
                    <label style={labelStyle}>Profile Photo (Optional)</label>
                    {photo ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
                        <div style={{
                          width: 120, height: 120, borderRadius: '50%', overflow: 'hidden',
                          border: '3px solid rgba(212,175,55,0.4)',
                          boxShadow: '0 0 20px rgba(212,175,55,0.15)',
                        }}>
                          <img src={photo} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <button
                          onClick={() => setPhoto(null)}
                          style={{
                            padding: '8px 20px', borderRadius: 8,
                            border: '1px solid rgba(255,80,80,0.3)',
                            background: 'rgba(255,80,80,0.08)',
                            color: 'rgba(255,150,150,0.9)', cursor: 'pointer',
                            fontSize: 11, fontFamily: "'Cinzel', Georgia, serif", letterSpacing: '0.1em',
                          }}
                        >
                          REMOVE PHOTO
                        </button>
                      </div>
                    ) : (
                      <div style={{ position: 'relative' }}>
                        <input
                          type="file" accept="image/*" onChange={handlePhoto}
                          style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', zIndex: 2, width: '100%', height: '100%' }}
                        />
                        <div style={{
                          border: '1.5px dashed rgba(212,175,55,0.25)',
                          borderRadius: 14, padding: '36px 20px', textAlign: 'center', cursor: 'pointer',
                        }}>
                          <div style={{ color: 'rgba(212,175,55,0.45)', marginBottom: 10, display: 'flex', justifyContent: 'center' }}>
                            <UploadIcon />
                          </div>
                          <p style={{ fontFamily: "'Crimson Text', Georgia, serif", fontStyle: 'italic', color: 'rgba(245,230,200,0.4)', fontSize: 14, marginBottom: 4 }}>
                            Click to upload your photo
                          </p>
                          <p style={{ fontFamily: "'Cinzel', Georgia, serif", fontSize: 9, letterSpacing: '0.12em', color: 'rgba(245,230,200,0.25)', textTransform: 'uppercase' }}>
                            PNG, JPG, WEBP accepted
                          </p>
                        </div>
                      </div>
                    )}
                    <p style={{ fontFamily: "'Crimson Text', Georgia, serif", fontStyle: 'italic', fontSize: 12, color: 'rgba(245,230,200,0.3)', textAlign: 'center' }}>
                      Photo appears as a circular portrait in the center of the card
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Divider */}
              <div style={{ margin: '22px 0 20px', display: 'flex', justifyContent: 'center' }}>
                <OrnamentalDivider color="rgba(212,175,55,0.2)" width={240} />
              </div>

              {/* Download Button */}
              <button
                onClick={handleDownload}
                disabled={exporting}
                style={{
                  width: '100%', padding: '15px 24px', borderRadius: 12,
                  border: 'none', cursor: exporting ? 'not-allowed' : 'pointer',
                  background: exportDone
                    ? 'linear-gradient(135deg, #145A32, #1E8449)'
                    : exporting ? 'linear-gradient(135deg, #5a4200, #8a6800)'
                      : 'linear-gradient(135deg, #8B6914, #D4AF37, #C8972A)',
                  color: exportDone ? '#7DCEA0' : '#1a0800',
                  fontFamily: "'Cinzel', Georgia, serif", fontSize: 13,
                  fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  transition: 'all 0.3s',
                  boxShadow: exporting ? 'none' : '0 4px 20px rgba(212,175,55,0.3)',
                }}
              >
                {exporting ? (
                  <><span style={{ display: 'inline-block', animation: 'spin 1s linear infinite', fontSize: 16 }}>⟳</span> Generating...</>
                ) : exportDone ? (
                  <>✓ Card Downloaded!</>
                ) : (
                  <><span style={{ fontSize: 16 }}>⬇</span> Download Card · 1080 × 1080</>
                )}
              </button>
            </div>
          </div>

          {/* ─── Preview Panel ─── */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'sticky', top: 20, width: '100%', minWidth: 0 }} className="studio-preview">
            <div style={{
              fontSize: 9, fontFamily: "'Cinzel', Georgia, serif",
              letterSpacing: '0.3em', textTransform: 'uppercase',
              color: 'rgba(212,175,55,0.35)', marginBottom: 14,
            }}>
              ◆ Live Preview ◆
            </div>

            {/* Card — wrapper sized exactly to the scaled card so boxShadow wraps it perfectly */}
            <div className="card-scale-wrapper" style={{
              overflow: 'hidden',
              borderRadius: 16,
              boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(212,175,55,0.12), 0 0 40px ${tpl.borderGlow || 'rgba(212,175,55,0.08)'}`,
            }}>
              <div style={{ transform: 'scale(var(--card-scale, 1))', transformOrigin: 'top left', width: 540, height: 540 }}>
                <EidCard
                  ref={cardRef}
                  tpl={tpl} userName={userName} message={message}
                  photo={photo} showArabic={showArabic} arabicGreeting={arabicGreeting}
                />
              </div>
            </div>

            <p style={{
              marginTop: 8, fontFamily: "'Crimson Text', Georgia, serif",
              fontStyle: 'italic', fontSize: 11, color: 'rgba(212,175,55,0.28)',
            }}>
              Exports at full 1080 × 1080 px resolution
            </p>

            {/* Quick theme swatches */}
            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
              {TEMPLATES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTpl(t)}
                  title={t.name}
                  style={{
                    width: 28, height: 28, borderRadius: '50%',
                    border: `2px solid ${tpl.id === t.id ? t.border : 'rgba(255,255,255,0.1)'}`,
                    background: t.bg, cursor: 'pointer', transition: 'all 0.2s',
                    transform: tpl.id === t.id ? 'scale(1.25)' : 'scale(1)',
                    boxShadow: tpl.id === t.id ? `0 0 10px ${t.borderGlow}` : 'none',
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        textarea, input { color-scheme: dark; }

        /* ── Desktop: two-column layout ── */
        @media (min-width: 901px) {
          .studio-grid {
            grid-template-columns: minmax(0, 420px) minmax(0, 1fr);
          }
        }
        /* ── Mobile: single column, preview first ── */
        @media (max-width: 900px) {
          .studio-grid {
            grid-template-columns: 1fr !important;
          }
          .studio-preview {
            position: static !important;
            order: -1;
            margin-bottom: 20px;
          }
        }

        /* ── Card preview: wrapper sized exactly to scaled card ── */
        .card-scale-wrapper {
          --card-scale: 1;
          width: calc(540px * var(--card-scale));
          height: calc(540px * var(--card-scale));
        }
        @media (max-width: 420px) {
          .card-scale-wrapper { --card-scale: 0.52; }
        }
        @media (min-width: 421px) and (max-width: 600px) {
          .card-scale-wrapper { --card-scale: 0.65; }
        }
        @media (min-width: 601px) and (max-width: 900px) {
          .card-scale-wrapper { --card-scale: 0.82; }
        }
        @media (min-width: 901px) and (max-width: 1100px) {
          .card-scale-wrapper { --card-scale: 0.7; }
        }
        @media (min-width: 1101px) {
          .card-scale-wrapper { --card-scale: 0.84; }
        }
      `}</style>
    </div>
  );
};

export default CardStudio;
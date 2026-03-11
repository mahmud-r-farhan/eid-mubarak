// ─── Shared font URL (loaded once by either component that mounts first) ─────
export const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cinzel+Decorative:wght@400;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&family=Amiri:ital,wght@0,400;0,700;1,400&display=swap';

// ─── Input styling (used by both studios) ─────────────────────────────────────
export const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(212,175,55,0.2)',
  borderRadius: 10,
  padding: '11px 14px',
  color: '#F5E6C8',
  fontSize: 14,
  fontFamily: "'Crimson Text', Georgia, serif",
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  boxSizing: 'border-box',
};

export const labelStyle = {
  display: 'block',
  fontSize: 10,
  fontFamily: "'Cinzel', Georgia, serif",
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: 'rgba(212,175,55,0.7)',
  marginBottom: 7,
};

// ─── Focus/Blur handlers ──────────────────────────────────────────────────────
export const handleFocus = (e) => {
  e.target.style.borderColor = 'rgba(212,175,55,0.5)';
  e.target.style.boxShadow = '0 0 0 3px rgba(212,175,55,0.08)';
};

export const handleBlur = (e) => {
  e.target.style.borderColor = 'rgba(212,175,55,0.2)';
  e.target.style.boxShadow = 'none';
};

// ─── Tab button style ─────────────────────────────────────────────────────────
export const tabStyle = (active) => ({
  padding: '8px 18px',
  borderRadius: 8,
  border: 'none',
  cursor: 'pointer',
  fontSize: 11,
  fontFamily: "'Cinzel', Georgia, serif",
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  transition: 'all 0.2s',
  background: active ? 'rgba(212,175,55,0.18)' : 'transparent',
  color: active ? '#D4AF37' : 'rgba(212,175,55,0.45)',
  borderBottom: active ? '1.5px solid #D4AF37' : '1.5px solid transparent',
});

// ─── Gold gradient button style ───────────────────────────────────────────────
export const goldButtonStyle = (disabled = false) => ({
  width: '100%',
  padding: '15px 24px',
  borderRadius: 12,
  border: 'none',
  cursor: disabled ? 'not-allowed' : 'pointer',
  background: disabled
    ? 'rgba(212,175,55,0.15)'
    : 'linear-gradient(135deg, #8B6914, #D4AF37, #C8972A)',
  color: disabled ? 'rgba(212,175,55,0.35)' : '#1a0800',
  fontFamily: "'Cinzel', Georgia, serif",
  fontSize: 13,
  fontWeight: 700,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 10,
  transition: 'all 0.3s',
  boxShadow: disabled ? 'none' : '0 4px 20px rgba(212,175,55,0.3)',
});

// ─── Load Google Fonts helper (prevents duplicates) ───────────────────────────
let fontsLoaded = false;
export const loadCardFonts = () => {
  if (fontsLoaded) return;
  fontsLoaded = true;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = GOOGLE_FONTS_URL;
  document.head.appendChild(link);
};

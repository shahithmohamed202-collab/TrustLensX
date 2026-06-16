import { motion } from 'framer-motion';

/* ── GlassCard ──────────────────────────────────────────── */
export function GlassCard({ children, style, glow, onClick, className }) {
  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: glow ? `0 20px 60px ${glow}30` : '0 20px 60px rgba(0,0,0,0.4)' }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={className}
      style={{
        background: 'rgba(17,24,39,0.65)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: `1px solid ${glow ? `${glow}20` : 'rgba(0,245,255,0.08)'}`,
        borderRadius: '16px',
        padding: '24px',
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {glow && (
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: '1px',
          background: `linear-gradient(90deg, transparent, ${glow}60, transparent)`,
        }} />
      )}
      {children}
    </motion.div>
  );
}

/* ── StatCard ───────────────────────────────────────────── */
export function StatCard({ label, value, icon: Icon, accent, suffix = '', trend }) {
  return (
    <GlassCard glow={accent}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div style={{
          width: '40px', height: '40px',
          borderRadius: '10px',
          background: `${accent}18`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} color={accent} />
        </div>
        {trend !== undefined && (
          <span style={{
            fontSize: '11px', fontWeight: '600',
            color: trend >= 0 ? '#10B981' : '#EF4444',
            background: trend >= 0 ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
            padding: '3px 8px', borderRadius: '6px',
          }}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          fontSize: '28px',
          fontWeight: '800',
          color: accent,
          textShadow: `0 0 24px ${accent}60`,
          letterSpacing: '-0.5px',
          lineHeight: 1,
          marginBottom: '6px',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {value}{suffix}
      </motion.div>
      <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', fontWeight: '500' }}>
        {label}
      </div>
    </GlassCard>
  );
}

/* ── CyberButton ────────────────────────────────────────── */
export function CyberButton({ children, variant = 'primary', icon: Icon, onClick, style, size = 'md' }) {
  const variants = {
    primary: {
      background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(0,245,255,0.05))',
      border: '1px solid rgba(0,245,255,0.35)',
      color: '#00F5FF',
      shadow: '0 0 20px rgba(0,245,255,0.2)',
    },
    purple: {
      background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.08))',
      border: '1px solid rgba(124,58,237,0.35)',
      color: '#7C3AED',
      shadow: '0 0 20px rgba(124,58,237,0.2)',
    },
    solid: {
      background: 'linear-gradient(135deg, #00F5FF, #7C3AED)',
      border: '1px solid transparent',
      color: '#fff',
      shadow: '0 0 24px rgba(0,245,255,0.3)',
    },
    ghost: {
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.1)',
      color: 'rgba(255,255,255,0.7)',
      shadow: 'none',
    },
    danger: {
      background: 'rgba(239,68,68,0.12)',
      border: '1px solid rgba(239,68,68,0.35)',
      color: '#EF4444',
      shadow: '0 0 16px rgba(239,68,68,0.2)',
    },
  };

  const sizes = {
    sm: { padding: '7px 14px', fontSize: '12px', gap: '6px', iconSize: 13 },
    md: { padding: '10px 20px', fontSize: '13.5px', gap: '8px', iconSize: 15 },
    lg: { padding: '13px 28px', fontSize: '15px', gap: '10px', iconSize: 17 },
  };

  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;

  return (
    <motion.button
      whileHover={{ scale: 1.02, boxShadow: v.shadow }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: s.gap,
        padding: s.padding,
        background: v.background,
        border: v.border,
        borderRadius: '10px',
        color: v.color,
        fontSize: s.fontSize,
        fontWeight: '600',
        cursor: 'pointer',
        fontFamily: 'inherit',
        letterSpacing: '0.01em',
        transition: 'all 0.2s',
        ...style,
      }}
    >
      {Icon && <Icon size={s.iconSize} />}
      {children}
    </motion.button>
  );
}

/* ── RiskBadge ──────────────────────────────────────────── */
export function RiskBadge({ level }) {
  const configs = {
    high: { color: '#EF4444', bg: 'rgba(239,68,68,0.15)', label: 'HIGH RISK' },
    medium: { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', label: 'MEDIUM' },
    low: { color: '#10B981', bg: 'rgba(16,185,129,0.15)', label: 'LOW RISK' },
    safe: { color: '#10B981', bg: 'rgba(16,185,129,0.15)', label: 'SAFE' },
  };
  const c = configs[level] || configs.low;
  return (
    <span style={{
      fontSize: '10px',
      fontWeight: '700',
      letterSpacing: '0.12em',
      color: c.color,
      background: c.bg,
      border: `1px solid ${c.color}30`,
      padding: '3px 8px',
      borderRadius: '6px',
    }}>
      {c.label}
    </span>
  );
}

/* ── SectionHeader ──────────────────────────────────────── */
export function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div style={{ marginBottom: '32px' }}>
      {eyebrow && (
        <div style={{
          fontSize: '11px',
          fontWeight: '600',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: '#00F5FF',
          marginBottom: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <div style={{
            width: '20px', height: '1px',
            background: 'linear-gradient(90deg, #00F5FF, transparent)',
          }} />
          {eyebrow}
        </div>
      )}
      <h1 style={{
        fontSize: 'clamp(28px, 4vw, 40px)',
        fontWeight: '800',
        color: '#fff',
        letterSpacing: '-0.5px',
        lineHeight: 1.1,
        marginBottom: subtitle ? '12px' : 0,
      }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ── ScoreRing ──────────────────────────────────────────── */
export function ScoreRing({ score, size = 120, strokeWidth = 8, color = '#00F5FF', label }) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none"
            stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
          <motion.circle
            cx={size/2} cy={size/2} r={r} fill="none"
            stroke={color} strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ fontSize: size * 0.22, fontWeight: '800', color, lineHeight: 1 }}>
            {score}
          </div>
          <div style={{ fontSize: size * 0.1, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>
            /100
          </div>
        </div>
      </div>
      {label && <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontWeight: '500' }}>{label}</div>}
    </div>
  );
}

/* ── ProgressBar ────────────────────────────────────────── */
export function ProgressBar({ value, color = '#00F5FF', height = 6, label, showPercent }) {
  return (
    <div>
      {(label || showPercent) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          {label && <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>{label}</span>}
          {showPercent && <span style={{ fontSize: '12px', color, fontWeight: '600' }}>{value}%</span>}
        </div>
      )}
      <div style={{
        width: '100%', height,
        background: 'rgba(255,255,255,0.06)',
        borderRadius: height,
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${color}, ${color}aa)`,
            borderRadius: height,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
    </div>
  );
}

/* ── Divider ─────────────────────────────────────────────── */
export function Divider() {
  return (
    <div style={{
      height: '1px',
      background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.15), transparent)',
      margin: '24px 0',
    }} />
  );
}

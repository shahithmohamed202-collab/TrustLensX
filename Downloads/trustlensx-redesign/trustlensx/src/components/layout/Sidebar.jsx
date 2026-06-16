import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Shield, Briefcase, Eye, FileText,
  Clock, Bot, BarChart3, ChevronRight, Zap, X
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, accent: '#00F5FF' },
  { id: 'url-detector', label: 'URL Detector', icon: Shield, accent: '#00F5FF' },
  { id: 'job-detector', label: 'Job Detector', icon: Briefcase, accent: '#7C3AED' },
  { id: 'deepfake', label: 'Deepfake Detector', icon: Eye, accent: '#EC4899' },
  { id: 'trust-passport', label: 'Trust Passport', icon: FileText, accent: '#10B981' },
  { id: 'scam-timeline', label: 'Scam Timeline', icon: Clock, accent: '#F59E0B' },
  { id: 'ai-assistant', label: 'AI Assistant', icon: Bot, accent: '#7C3AED' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, accent: '#00F5FF' },
];

export default function Sidebar({ activePage, onNavigate, mobileOpen, onMobileClose }) {
  const [hoveredItem, setHoveredItem] = useState(null);

  const SidebarContent = () => (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      padding: '24px 16px',
    }}>
      {/* Logo */}
      <div style={{ marginBottom: '32px', paddingLeft: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
          <div style={{
            width: '32px', height: '32px',
            background: 'linear-gradient(135deg, #00F5FF, #7C3AED)',
            borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={18} color="#fff" fill="#fff" />
          </div>
          <span style={{
            fontSize: '18px',
            fontWeight: '800',
            letterSpacing: '-0.5px',
            background: 'linear-gradient(90deg, #00F5FF, #7C3AED)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            TrustLens X
          </span>
        </div>
        <div style={{
          fontSize: '10px',
          color: 'rgba(255,255,255,0.3)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          paddingLeft: '42px',
        }}>
          Cyber Intelligence
        </div>
      </div>

      {/* Section label */}
      <div style={{
        fontSize: '10px',
        color: 'rgba(255,255,255,0.25)',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        fontWeight: '600',
        paddingLeft: '8px',
        marginBottom: '8px',
      }}>
        Navigation
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          const isHovered = hoveredItem === item.id;
          const Icon = item.icon;

          return (
            <motion.button
              key={item.id}
              onClick={() => { onNavigate(item.id); onMobileClose?.(); }}
              onHoverStart={() => setHoveredItem(item.id)}
              onHoverEnd={() => setHoveredItem(null)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer',
                marginBottom: '2px',
                transition: 'all 0.2s ease',
                background: isActive
                  ? `rgba(0, 245, 255, 0.1)`
                  : isHovered
                    ? 'rgba(255,255,255,0.04)'
                    : 'transparent',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '3px',
                    height: '60%',
                    background: item.accent,
                    borderRadius: '0 2px 2px 0',
                    boxShadow: `0 0 8px ${item.accent}`,
                  }}
                />
              )}

              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isActive ? `${item.accent}20` : 'transparent',
                transition: 'all 0.2s ease',
                flexShrink: 0,
              }}>
                <Icon
                  size={16}
                  style={{
                    color: isActive ? item.accent : isHovered ? '#fff' : 'rgba(255,255,255,0.45)',
                    transition: 'color 0.2s ease',
                  }}
                />
              </div>

              <span style={{
                fontSize: '13.5px',
                fontWeight: isActive ? '600' : '400',
                color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
                transition: 'all 0.2s ease',
                flex: 1,
                textAlign: 'left',
              }}>
                {item.label}
              </span>

              {isActive && (
                <ChevronRight size={12} color={item.accent} style={{ opacity: 0.7 }} />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: '16px',
        marginTop: '16px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 12px',
          borderRadius: '10px',
          background: 'rgba(16,185,129,0.08)',
          border: '1px solid rgba(16,185,129,0.15)',
        }}>
          <div style={{
            width: '8px', height: '8px',
            borderRadius: '50%',
            background: '#10B981',
            boxShadow: '0 0 8px #10B981',
            animation: 'pulse-glow 2s ease-in-out infinite',
          }} />
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>Systems Online</span>
          <span style={{ fontSize: '11px', color: '#10B981', marginLeft: 'auto', fontWeight: '600' }}>v2.4.1</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div style={{
        position: 'fixed',
        left: '16px',
        top: '16px',
        bottom: '16px',
        width: '260px',
        background: 'rgba(11,18,32,0.8)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(0,245,255,0.08)',
        borderRadius: '20px',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
      }} className="desktop-sidebar">
        <SidebarContent />
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.7)',
                zIndex: 200,
              }}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 200 }}
              style={{
                position: 'fixed',
                left: 0, top: 0, bottom: 0,
                width: '280px',
                background: 'rgba(11,18,32,0.95)',
                backdropFilter: 'blur(24px)',
                zIndex: 210,
                borderRight: '1px solid rgba(0,245,255,0.1)',
              }}
            >
              <button
                onClick={onMobileClose}
                style={{
                  position: 'absolute', top: '16px', right: '16px',
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  color: 'rgba(255,255,255,0.5)',
                }}
              >
                <X size={20} />
              </button>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

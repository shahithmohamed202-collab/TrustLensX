import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Menu,
  AlertTriangle,
  Activity
} from 'lucide-react';

const PAGE_LABELS = {
  dashboard: 'Dashboard',
  'url-detector': 'URL Detector',
  'job-detector': 'Job Detector',
  deepfake: 'Deepfake Detector',
  'trust-passport': 'Trust Passport',
  'scam-timeline': 'Scam Timeline',
  'ai-assistant': 'AI Assistant',
  analytics: 'Analytics',
};

const NOTIFICATIONS = [
  {
    id: 1,
    type: 'danger',
    text: 'High-risk URL detected — secure-paypal-update.info',
    time: '2m ago',
  },
  {
    id: 2,
    type: 'warning',
    text: 'Suspicious job listing flagged for review',
    time: '8m ago',
  },
  {
    id: 3,
    type: 'success',
    text: 'Scan completed: 0 threats found',
    time: '15m ago',
  },
  {
    id: 4,
    type: 'danger',
    text: 'Deepfake confidence 91% — video_verification_03.mp4',
    time: '22m ago',
  },
];

export default function Navbar({
  onMobileMenuOpen,
  activePage,
}) {
  const [threatCount, setThreatCount] = useState(1247);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const clock = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setThreatCount(
        prev => prev + Math.floor(Math.random() * 3) + 1
      );

      setPulse(true);

      setTimeout(() => {
        setPulse(false);
      }, 600);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: '16px',
        left: '292px',
        right: '16px',
        height: '60px',
        background: 'rgba(11,18,32,0.78)',
        backdropFilter: 'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        border: '1px solid rgba(0,245,255,0.1)',
        borderRadius: '16px',
        zIndex: 99,
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: '16px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
      }}
      className="trustlens-navbar"
    >
      {/* Glow line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          borderRadius: '16px 16px 0 0',
          background:
            'linear-gradient(90deg, transparent, rgba(0,245,255,0.4), rgba(124,58,237,0.4), transparent)',
        }}
      />

      {/* Mobile menu */}
      <button
        onClick={onMobileMenuOpen}
        className="mobile-menu-btn"
        style={{
          display: 'none',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: 'rgba(255,255,255,0.6)',
          padding: '4px',
        }}
      >
        <Menu size={20} />
      </button>

      {/* Page Info */}
      <div style={{ flexShrink: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <div
            style={{
              fontSize: '15px',
              fontWeight: '700',
              color: '#fff',
            }}
          >
            {PAGE_LABELS[activePage] || 'TrustLens X'}
          </div>

          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '9px',
              fontWeight: '700',
              letterSpacing: '0.1em',
              color: '#00F5FF',
              background: 'rgba(0,245,255,0.1)',
              border: '1px solid rgba(0,245,255,0.2)',
              padding: '2px 6px',
              borderRadius: '5px',
            }}
            className="soc-badge"
          >
            <Activity size={9} />
            SOC
          </span>
        </div>

        <div
          style={{
            fontSize: '11px',
            color: 'rgba(255,255,255,0.3)',
            marginTop: '1px',
          }}
        >
          AI-Powered Cybersecurity Intelligence
        </div>
      </div>

      {/* Search */}
      <div
        className="navbar-search"
        style={{
          flex: 1,
          maxWidth: '360px',
          marginLeft: 'auto',
          position: 'relative',
        }}
      >
        <Search
          size={14}
          style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: searchFocused
              ? '#00F5FF'
              : 'rgba(255,255,255,0.3)',
          }}
        />

        <input
          type="text"
          placeholder="Search threats, scans, reports..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          style={{
            width: '100%',
            background: searchFocused
              ? 'rgba(0,245,255,0.05)'
              : 'rgba(255,255,255,0.04)',
            border: `1px solid ${
              searchFocused
                ? 'rgba(0,245,255,0.35)'
                : 'rgba(255,255,255,0.08)'
            }`,
            borderRadius: '10px',
            padding: '8px 12px 8px 34px',
            color: '#fff',
            fontSize: '13px',
            outline: 'none',
            fontFamily: 'inherit',
            transition: '0.2s',
          }}
        />
      </div>

      {/* Threat Counter */}
      <motion.div
        animate={
          pulse
            ? {
                scale: [1, 1.06, 1],
              }
            : {}
        }
        transition={{ duration: 0.6 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 14px',
          background: 'rgba(239,68,68,0.1)',
          border: '1px solid rgba(239,68,68,0.25)',
          borderRadius: '10px',
          flexShrink: 0,
        }}
      >
        <AlertTriangle size={13} color="#EF4444" />

        <span
          className="threat-label"
          style={{
            fontSize: '12px',
            color: 'rgba(255,255,255,0.6)',
          }}
        >
          Threats
        </span>

        <span
          style={{
            fontSize: '13px',
            fontWeight: '700',
            color: '#EF4444',
            textShadow: '0 0 10px rgba(239,68,68,0.5)',
          }}
        >
          {threatCount.toLocaleString()}
        </span>
      </motion.div>

      {/* Clock */}
      <div
        style={{
          color: '#00F5FF',
          fontSize: '12px',
          fontWeight: '600',
          minWidth: '90px',
          textAlign: 'right',
        }}
      >
        {time.toLocaleTimeString()}
      </div>

      {/* Notifications */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          style={{
            position: 'relative',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '10px',
            padding: '8px',
            cursor: 'pointer',
            color: 'rgba(255,255,255,0.6)',
            display: 'flex',
          }}
        >
          <Bell size={16} />

          <motion.div
            animate={{
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
            style={{
              position: 'absolute',
              top: '6px',
              right: '6px',
              width: '7px',
              height: '7px',
              background: '#EF4444',
              borderRadius: '50%',
              boxShadow: '0 0 8px #EF4444',
            }}
          />
        </button>

        <AnimatePresence>
          {notifOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: 8,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 8,
                scale: 0.95,
              }}
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '300px',
                background:
                  'rgba(11,18,32,0.95)',
                backdropFilter: 'blur(24px)',
                border:
                  '1px solid rgba(0,245,255,0.15)',
                borderRadius: '14px',
                padding: '12px',
                zIndex: 150,
              }}
            >
              <div
                style={{
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.4)',
                  marginBottom: '10px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                Recent Alerts
              </div>

              {NOTIFICATIONS.map(item => {
                const color =
                  item.type === 'danger'
                    ? '#EF4444'
                    : item.type === 'warning'
                    ? '#F59E0B'
                    : '#10B981';

                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      padding: '8px',
                      borderRadius: '8px',
                      background:
                        'rgba(255,255,255,0.03)',
                      marginBottom: '6px',
                    }}
                  >
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        marginTop: '4px',
                        borderRadius: '50%',
                        background: color,
                        boxShadow: `0 0 6px ${color}`,
                      }}
                    />

                    <div>
                      <div
                        style={{
                          fontSize: '12px',
                          color: 'rgba(255,255,255,0.8)',
                        }}
                      >
                        {item.text}
                      </div>

                      <div
                        style={{
                          fontSize: '11px',
                          color: 'rgba(255,255,255,0.35)',
                          marginTop: '2px',
                        }}
                      >
                        {item.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Avatar */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          background:
            'linear-gradient(135deg,#7C3AED,#EC4899)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontWeight: '700',
          cursor: 'pointer',
          boxShadow:
            '0 0 16px rgba(124,58,237,0.4)',
        }}
      >
        TX
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display:flex !important;
          }

          .trustlens-navbar {
            left:16px !important;
          }

          .navbar-search {
            display:none !important;
          }

          .soc-badge {
            display:none !important;
          }
        }

        @media (max-width: 560px) {
          .threat-label {
            display:none !important;
          }
        }
      `}</style>
    </div>
  );
}
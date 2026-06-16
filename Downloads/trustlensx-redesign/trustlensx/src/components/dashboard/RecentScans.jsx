import { motion } from 'framer-motion';
import { Shield, Briefcase, Eye, Globe } from 'lucide-react';
import { RiskBadge } from '../ui/index.jsx';

const SCANS = [
  { id: 1, type: 'URL Scan', target: 'suspicious-bank-login.ru', risk: 'high', score: 92, time: '2m ago', icon: Globe, accent: '#EF4444' },
  { id: 2, type: 'Job Detect', target: 'Senior Engineer @ CryptoVC', risk: 'medium', score: 61, time: '8m ago', icon: Briefcase, accent: '#F59E0B' },
  { id: 3, type: 'Deepfake', target: 'video_verification_01.mp4', risk: 'low', score: 18, time: '14m ago', icon: Eye, accent: '#10B981' },
  { id: 4, type: 'URL Scan', target: 'secure-paypal-update.info', risk: 'high', score: 97, time: '22m ago', icon: Globe, accent: '#EF4444' },
  { id: 5, type: 'Job Detect', target: 'Remote Sales Executive', risk: 'low', score: 14, time: '35m ago', icon: Briefcase, accent: '#10B981' },
];

export default function RecentScans() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
      {SCANS.map((scan, i) => {
        const Icon = scan.icon;
        return (
          <motion.div
            key={scan.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ backgroundColor: 'rgba(0,245,255,0.04)' }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '12px',
              borderRadius: '10px',
              transition: 'background 0.2s',
            }}
          >
            {/* Icon */}
            <div style={{
              width: '36px', height: '36px',
              borderRadius: '9px',
              background: `${scan.accent}15`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Icon size={15} color={scan.accent} />
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '13px', color: '#fff', fontWeight: '500', marginBottom: '2px' }}>
                {scan.type}
              </div>
              <div style={{
                fontSize: '12px',
                color: 'rgba(255,255,255,0.4)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {scan.target}
              </div>
            </div>

            {/* Risk score */}
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{
                fontSize: '15px',
                fontWeight: '700',
                color: scan.accent,
                textShadow: `0 0 12px ${scan.accent}60`,
                marginBottom: '3px',
                fontVariantNumeric: 'tabular-nums',
              }}>
                {scan.score}
              </div>
              <RiskBadge level={scan.risk} />
            </div>

            {/* Time */}
            <div style={{
              fontSize: '11px',
              color: 'rgba(255,255,255,0.25)',
              minWidth: '48px',
              textAlign: 'right',
            }}>
              {scan.time}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

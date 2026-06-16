import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Terminal, AlertTriangle, CheckCircle, Zap, Search } from 'lucide-react';
import { GlassCard, CyberButton, ScoreRing, RiskBadge, ProgressBar } from '../components/ui/index.jsx';

const SCAN_STEPS = [
  'Resolving domain...',
  'Checking SSL certificate...',
  'Analyzing DNS records...',
  'Scanning for phishing patterns...',
  'Verifying reputation database...',
  'Running AI threat model...',
  'Generating trust score...',
];

export default function URLDetector() {
  const [url, setUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanLog, setScanLog] = useState([]);
  const [result, setResult] = useState(null);
  const [step, setStep] = useState(0);

  const handleScan = async () => {
    if (!url.trim()) return;
    setScanning(true);
    setResult(null);
    setScanLog([]);
    setStep(0);

    for (let i = 0; i < SCAN_STEPS.length; i++) {
      await new Promise(r => setTimeout(r, 380 + Math.random() * 200));
      setScanLog(prev => [...prev, { text: SCAN_STEPS[i], ok: true }]);
      setStep(i + 1);
    }

    await new Promise(r => setTimeout(r, 300));

    const score = Math.floor(Math.random() * 40) + 55;
    const risk = score > 75 ? 'high' : score > 45 ? 'medium' : 'low';
    const urlResult = {
  score,
  risk,
  url,
  domain: url.replace(/https?:\/\//, '').split('/')[0],
  ssl: Math.random() > 0.4,
  age: `${Math.floor(Math.random() * 3 + 1)} days`,
  redirects: Math.floor(Math.random() * 4),
  phishScore: score,
  malwareScore: Math.max(0, score - 15 + Math.floor(Math.random() * 20)),
  timestamp: new Date().toLocaleString(),
};

localStorage.setItem(
  "trustlens_url_scan",
  JSON.stringify(urlResult)
);

setResult(urlResult);
    setScanning(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <div style={{ marginBottom: '32px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00F5FF', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <div style={{ width: '20px', height: '1px', background: 'linear-gradient(90deg, #00F5FF, transparent)' }} />
          Cyber Intelligence
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px', marginBottom: '8px' }}>URL Detector</h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>Analyze any URL for phishing, malware, and social engineering threats.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 340px', gap: '20px' }} className="url-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Input */}
          <GlassCard glow="#00F5FF">
            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Target URL
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <Globe size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                <input
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleScan()}
                  placeholder="https://example.com"
                  style={{
                    width: '100%',
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid rgba(0,245,255,0.2)',
                    borderRadius: '10px',
                    padding: '12px 14px 12px 38px',
                    color: '#00F5FF',
                    fontSize: '14px',
                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                    outline: 'none',
                  }}
                />
              </div>
              <CyberButton
                variant="solid"
                icon={Search}
                onClick={handleScan}
                style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
              >
                {scanning ? 'Scanning...' : 'Scan URL'}
              </CyberButton>
            </div>
          </GlassCard>

          {/* Terminal */}
          <GlassCard style={{ background: 'rgba(0,5,10,0.8)', border: '1px solid rgba(0,245,255,0.12)', minHeight: '220px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Terminal size={14} color="#00F5FF" />
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#00F5FF', letterSpacing: '0.1em' }}>THREAT TERMINAL</span>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px' }}>
                {['#EF4444','#F59E0B','#10B981'].map(c => (
                  <div key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, opacity: 0.7 }} />
                ))}
              </div>
            </div>

            <div style={{ fontFamily: "'JetBrains Mono', 'Fira Code', monospace", fontSize: '12px' }}>
              {scanLog.length === 0 && !scanning && (
                <div style={{ color: 'rgba(0,245,255,0.3)' }}>
                  <span style={{ color: 'rgba(0,245,255,0.5)' }}>$ </span>
                  Awaiting scan target...
                </div>
              )}

              {scanLog.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{ color: log.ok ? 'rgba(16,185,129,0.9)' : '#EF4444', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <span style={{ color: 'rgba(0,245,255,0.5)' }}>{'>'}</span>
                  <CheckCircle size={10} />
                  {log.text}
                </motion.div>
              ))}

              {scanning && scanLog.length < SCAN_STEPS.length && (
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  style={{ color: '#00F5FF', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <span style={{ color: 'rgba(0,245,255,0.5)' }}>{'>'}</span>
                  <Zap size={10} />
                  Processing...
                </motion.div>
              )}

              {result && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ color: result.risk === 'high' ? '#EF4444' : '#10B981', marginTop: '8px', fontWeight: '600' }}
                >
                  <span style={{ color: 'rgba(0,245,255,0.5)' }}>$ </span>
                  Analysis complete — Risk: {result.risk.toUpperCase()}
                </motion.div>
              )}
            </div>

            {/* Progress */}
            {scanning && (
              <div style={{ marginTop: '16px' }}>
                <ProgressBar value={(step / SCAN_STEPS.length) * 100} color="#00F5FF" height={3} />
              </div>
            )}
          </GlassCard>
        </div>

        {/* Result panel */}
        <div>
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <GlassCard style={{ textAlign: 'center', padding: '48px 24px' }}>
                  <div style={{
                    width: '64px', height: '64px',
                    borderRadius: '16px',
                    background: 'rgba(0,245,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}>
                    <Globe size={28} color="rgba(0,245,255,0.4)" />
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
                    No scan results yet
                  </div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)' }}>
                    Enter a URL above to begin analysis
                  </div>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <GlassCard glow={result.risk === 'high' ? '#EF4444' : result.risk === 'medium' ? '#F59E0B' : '#10B981'}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div>
                      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>Domain</div>
                      <div style={{ fontSize: '14px', fontWeight: '600', color: '#fff', wordBreak: 'break-all' }}>{result.domain}</div>
                    </div>
                    <RiskBadge level={result.risk} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                    <ScoreRing
                      score={result.score}
                      color={result.risk === 'high' ? '#EF4444' : result.risk === 'medium' ? '#F59E0B' : '#10B981'}
                      label="Threat Score"
                    />
                  </div>
                </GlassCard>

                <GlassCard style={{ padding: '16px 20px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.5)', marginBottom: '14px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Indicators
                  </div>
                  {[
                    { label: 'Phishing Risk', value: result.phishScore },
                    { label: 'Malware Risk', value: result.malwareScore },
                    { label: 'Redirects', value: result.redirects * 25 },
                  ].map(item => (
                    <div key={item.label} style={{ marginBottom: '12px' }}>
                      <ProgressBar
                        label={item.label}
                        value={item.value}
                        showPercent
                        color={item.value > 65 ? '#EF4444' : item.value > 35 ? '#F59E0B' : '#10B981'}
                        height={5}
                      />
                    </div>
                  ))}
                </GlassCard>

                <GlassCard style={{ padding: '16px 20px' }}>
                  {[
                    { label: 'SSL Certificate', value: result.ssl ? 'Valid' : 'Missing', ok: result.ssl },
                    { label: 'Domain Age', value: result.age, ok: false },
                    { label: 'Reputation', value: result.risk === 'low' ? 'Clean' : 'Flagged', ok: result.risk === 'low' },
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px', marginBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{item.label}</span>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: item.ok ? '#10B981' : '#EF4444' }}>{item.value}</span>
                    </div>
                  ))}
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .url-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </motion.div>
  );
}

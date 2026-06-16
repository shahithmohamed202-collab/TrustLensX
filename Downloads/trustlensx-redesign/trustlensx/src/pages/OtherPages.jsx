import jsPDF from "jspdf";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, AlertTriangle, CheckCircle, DollarSign, Phone, Search, FileText, QrCode, Download, Clock, Zap, Bot, Send } from 'lucide-react';
import { GlassCard, CyberButton, ScoreRing, RiskBadge, ProgressBar, StatCard } from '../components/ui/index.jsx';
import { useEffect } from "react";
/* ── Job Detector ─────────────────────────────────────── */
export function JobDetector() {
  const [job, setJob] = useState({ title: '', company: '', salary: '', contact: '' });
  const [result, setResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  const analyze = async () => {
    setScanning(true);
    await new Promise(r => setTimeout(r, 1800));
    const riskScore = Math.floor(Math.random() * 80) + 10;
    const risk = riskScore > 65 ? 'high' : riskScore > 35 ? 'medium' : 'low';
    const jobResult = {
  risk,
  riskScore,
  title: job.title,
  company: job.company,
  salary: job.salary,
  contact: job.contact,
  indicators: [
    { label: 'Unrealistic Salary', value: Math.floor(Math.random() * 70) + 20, flag: Math.random() > 0.5 },
    { label: 'Vague Job Description', value: Math.floor(Math.random() * 80) + 10, flag: Math.random() > 0.4 },
    { label: 'Suspicious Contact', value: Math.floor(Math.random() * 60) + 15, flag: Math.random() > 0.6 },
    { label: 'No Company Presence', value: Math.floor(Math.random() * 50) + 10, flag: Math.random() > 0.7 },
  ],
  timestamp: new Date().toLocaleString(),
};

localStorage.setItem(
  "trustlens_job_scan",
  JSON.stringify(jobResult)
);

setResult(jobResult);
    setScanning(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ marginBottom: '32px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7C3AED', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <div style={{ width: '20px', height: '1px', background: 'linear-gradient(90deg, #7C3AED, transparent)' }} />
          Fraud Detection
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px', marginBottom: '8px' }}>Fake Job Detector</h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>Identify fraudulent job postings and recruitment scams.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: '20px' }} className="job-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <GlassCard glow="#7C3AED">
            <div style={{ fontSize: '13px', fontWeight: '600', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Job Details</div>
            {[
              { key: 'title', label: 'Job Title', placeholder: 'e.g. Senior Software Engineer', icon: Briefcase },
              { key: 'company', label: 'Company', placeholder: 'e.g. Tech Corp Inc.', icon: Briefcase },
              { key: 'salary', label: 'Salary Offered', placeholder: 'e.g. $15,000/month', icon: DollarSign },
              { key: 'contact', label: 'Recruiter Contact', placeholder: 'e.g. recruit@gmail.com', icon: Phone },
            ].map(field => {
              const Icon = field.icon;
              return (
                <div key={field.key} style={{ marginBottom: '14px' }}>
                  <label style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '6px' }}>{field.label}</label>
                  <div style={{ position: 'relative' }}>
                    <Icon size={13} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.25)' }} />
                    <input
                      value={job[field.key]}
                      onChange={e => setJob(p => ({ ...p, [field.key]: e.target.value }))}
                      placeholder={field.placeholder}
                      style={{
                        width: '100%',
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid rgba(124,58,237,0.2)',
                        borderRadius: '10px',
                        padding: '10px 12px 10px 34px',
                        color: '#fff',
                        fontSize: '13px',
                        outline: 'none',
                        fontFamily: 'inherit',
                      }}
                    />
                  </div>
                </div>
              );
            })}
            <CyberButton variant="purple" icon={Search} onClick={analyze} style={{ width: '100%', justifyContent: 'center' }}>
              {scanning ? 'Analyzing...' : 'Analyze Job Listing'}
            </CyberButton>
          </GlassCard>
        </div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <GlassCard style={{ textAlign: 'center', padding: '48px 24px' }}>
                <Briefcase size={40} color="rgba(124,58,237,0.3)" style={{ margin: '0 auto 16px' }} />
                <div style={{ fontSize: '14px', fontWeight: '600', color: 'rgba(255,255,255,0.35)' }}>Enter job details to analyze</div>
              </GlassCard>
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <GlassCard glow={result.risk === 'high' ? '#EF4444' : '#7C3AED'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ fontSize: '15px', fontWeight: '700', color: '#fff' }}>Fraud Assessment</div>
                  <RiskBadge level={result.risk} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <ScoreRing score={result.riskScore} color={result.risk === 'high' ? '#EF4444' : result.risk === 'medium' ? '#F59E0B' : '#10B981'} label="Fraud Risk" />
                </div>
              </GlassCard>

              <GlassCard style={{ padding: '16px 20px' }}>
                <div style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.4)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Suspicious Indicators</div>
                {result.indicators.map(ind => (
                  <div key={ind.label} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    {ind.flag ? <AlertTriangle size={13} color="#F59E0B" /> : <CheckCircle size={13} color="#10B981" />}
                    <div style={{ flex: 1 }}>
                      <ProgressBar label={ind.label} value={ind.value} showPercent
                        color={ind.flag ? '#F59E0B' : '#10B981'} height={4} />
                    </div>
                  </div>
                ))}
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <style>{`@media (max-width: 900px) { .job-grid { grid-template-columns: 1fr !important; } }`}</style>
    </motion.div>
  );
}

/* ── Trust Passport ───────────────────────────────────── */
export function TrustPassport() {
  const [jobReport, setJobReport] = useState(null);
const [urlReport, setUrlReport] = useState(null);
const [deepfakeReport, setDeepfakeReport] = useState(null);
const [trustScore, setTrustScore] = useState(0);
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const exportPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.text("TrustLens X Security Passport", 20, 20);

  doc.setFontSize(12);
  doc.text("Status: VERIFIED", 20, 40);
  doc.text("Trust Score: 94%", 20, 50);
  doc.text("Scans Done: 127", 20, 60);
  doc.text("Threats Blocked: 43", 20, 70);

  doc.text("Verification Results", 20, 90);

  doc.text("✓ Identity Verification", 25, 105);
  doc.text("✓ Email Security Check", 25, 115);
  doc.text("✓ Device Trust", 25, 125);
  doc.text("⚠ Behavioral Analysis", 25, 135);
  doc.text("✓ Social Engineering Resistance", 25, 145);

  doc.save("TrustLensX_Passport.pdf");
};
  const generate = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 2000));
    setGenerated(true);
    setGenerating(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ marginBottom: '32px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#10B981', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <div style={{ width: '20px', height: '1px', background: 'linear-gradient(90deg, #10B981, transparent)' }} />
          Identity Verification
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px', marginBottom: '8px' }}>Trust Passport</h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>Your digital security identity — export and share your trust credentials.</p>
      </div>

      <AnimatePresence mode="wait">
        {!generated ? (
          <motion.div key="gen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <GlassCard style={{ textAlign: 'center', padding: '64px 40px', maxWidth: '520px', margin: '0 auto' }}>
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                style={{
                  width: '80px', height: '80px', borderRadius: '20px',
                  background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(0,245,255,0.1))',
                  border: '1px solid rgba(16,185,129,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 24px',
                }}
              >
                <FileText size={36} color="#10B981" />
              </motion.div>
              <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#fff', marginBottom: '10px' }}>Generate Your Trust Passport</h2>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, marginBottom: '28px' }}>
                Compile all your scan results, verification checks, and trust metrics into a shareable digital passport.
              </p>
              <CyberButton variant="solid" icon={FileText} size="lg" onClick={generate} style={{ justifyContent: 'center' }}>
                {generating ? 'Generating...' : 'Generate Passport'}
              </CyberButton>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div key="passport" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }} className="passport-grid">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <GlassCard glow="#10B981" style={{ position: 'relative', overflow: 'hidden' }}>
                  <div style={{
                    position: 'absolute', top: 0, right: 0,
                    width: '200px', height: '200px',
                    background: 'radial-gradient(circle, rgba(16,185,129,0.1), transparent 70%)',
                    pointerEvents: 'none',
                  }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                    <div>
                      <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#10B981', textTransform: 'uppercase', marginBottom: '6px' }}>
                        Digital Security Passport
                      </div>
                      <div style={{ fontSize: '22px', fontWeight: '800', color: '#fff' }}>TrustLens X</div>
                    </div>
                    <div style={{
                      padding: '6px 14px',
                      background: 'rgba(16,185,129,0.15)',
                      border: '1px solid rgba(16,185,129,0.3)',
                      borderRadius: '8px',
                      fontSize: '11px', fontWeight: '700', color: '#10B981',
                    }}>
                      VERIFIED
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
                    {[
                      { label: 'Trust Score', value: '94', color: '#10B981' },
                      { label: 'Scans Done', value: '127', color: '#00F5FF' },
                      { label: 'Threats Blocked', value: '43', color: '#EF4444' },
                    ].map(s => (
                      <div key={s.label} style={{ textAlign: 'center', padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                        <div style={{ fontSize: '26px', fontWeight: '800', color: s.color, textShadow: `0 0 16px ${s.color}60`, marginBottom: '4px' }}>{s.value}</div>
                        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {[
                    { label: 'Identity Verification', pass: true },
                    { label: 'Email Security Check', pass: true },
                    { label: 'Device Trust', pass: true },
                    { label: 'Behavioral Analysis', pass: false },
                    { label: 'Social Engineering Resistance', pass: true },
                  ].map(check => (
                    <div key={check.label} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      {check.pass ? <CheckCircle size={14} color="#10B981" /> : <AlertTriangle size={14} color="#F59E0B" />}
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{check.label}</span>
                      <span style={{ marginLeft: 'auto', fontSize: '11px', fontWeight: '600', color: check.pass ? '#10B981' : '#F59E0B' }}>
                        {check.pass ? 'PASSED' : 'WARNING'}
                      </span>
                    </div>
                  ))}
                </GlassCard>

                <CyberButton
  variant="solid"
  icon={Download}
  size="lg"
  onClick={exportPDF}
  style={{
    width: '100%',
    justifyContent: 'center'
  }}
>
  Export PDF Passport
</CyberButton>
              </div>

              <GlassCard style={{ textAlign: 'center', padding: '32px 20px' }}>
                <div style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.4)', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Verification QR</div>
                <div style={{
                  width: '160px', height: '160px',
                  background: 'rgba(16,185,129,0.06)',
                  border: '1px solid rgba(16,185,129,0.2)',
                  borderRadius: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px',
                }}>
                  <QrCode size={80} color="rgba(16,185,129,0.5)" />
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.6 }}>
                  Scan to verify this passport's authenticity
                </div>
                <div style={{ marginTop: '20px', padding: '10px', background: 'rgba(16,185,129,0.08)', borderRadius: '8px' }}>
                  <div style={{ fontSize: '10px', color: '#10B981', letterSpacing: '0.1em' }}>PASSPORT ID</div>
                  <div style={{ fontSize: '12px', color: '#fff', fontFamily: 'monospace', marginTop: '4px' }}>TLX-2024-A7K9</div>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`@media (max-width: 900px) { .passport-grid { grid-template-columns: 1fr !important; } }`}</style>
    </motion.div>
  );
}

/* ── Scam Timeline ────────────────────────────────────── */
const TIMELINE_EVENTS = [
  { id: 1, time: '09:14 AM', type: 'Phishing URL', desc: 'Malicious link detected targeting banking credentials', risk: 'high', color: '#EF4444' },
  { id: 2, time: '10:32 AM', type: 'Fake Job Post', desc: 'Fraudulent senior engineer position with unrealistic pay', risk: 'medium', color: '#F59E0B' },
  { id: 3, time: '11:05 AM', type: 'Deepfake Video', desc: 'Manipulated CEO video used in vishing attempt', risk: 'high', color: '#EF4444' },
  { id: 4, time: '12:18 PM', type: 'Safe Scan', desc: 'Routine URL verification — no threats found', risk: 'low', color: '#10B981' },
  { id: 5, time: '01:44 PM', type: 'Social Engineering', desc: 'Suspicious recruiter contact pattern detected', risk: 'medium', color: '#F59E0B' },
  { id: 6, time: '03:02 PM', type: 'Malware URL', desc: 'Drive-by download site identified and blocked', risk: 'high', color: '#EF4444' },
];

export function ScamTimeline() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ marginBottom: '32px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#F59E0B', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <div style={{ width: '20px', height: '1px', background: 'linear-gradient(90deg, #F59E0B, transparent)' }} />
          Attack History
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px', marginBottom: '8px' }}>Scam Timeline</h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>Visual history of detected threats and attack patterns.</p>
      </div>

      <div style={{ position: 'relative', maxWidth: '720px' }}>
        {/* Vertical line */}
        <div style={{ position: 'absolute', left: '20px', top: '24px', bottom: '24px', width: '1px', background: 'linear-gradient(180deg, #00F5FF, rgba(0,245,255,0.1))' }} />

        {TIMELINE_EVENTS.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{ display: 'flex', gap: '24px', marginBottom: '20px', paddingLeft: '8px' }}
          >
            {/* Node */}
            <div style={{ position: 'relative', flexShrink: 0, width: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                style={{
                  width: '14px', height: '14px',
                  borderRadius: '50%',
                  background: event.color,
                  boxShadow: `0 0 12px ${event.color}`,
                  border: `2px solid ${event.color}40`,
                  zIndex: 1,
                }}
              />
            </div>

            {/* Card */}
            <motion.div
              whileHover={{ x: 4 }}
              style={{
                flex: 1,
                background: 'rgba(17,24,39,0.65)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${event.color}20`,
                borderLeft: `3px solid ${event.color}`,
                borderRadius: '12px',
                padding: '16px 20px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#fff' }}>{event.type}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={10} />{event.time}
                  </span>
                  <RiskBadge level={event.risk} />
                </div>
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{event.desc}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ── AI Assistant ─────────────────────────────────────── */
const STARTER_MSGS = [
  { role: 'assistant', text: 'Hello! I\'m your TrustLens AI assistant. I can help you analyze threats, explain security concepts, and guide you through the platform. What would you like to know?' }
];

export function AIAssistant() {
  const [messages, setMessages] = useState(STARTER_MSGS);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);

  const QUICK = ['Scan a suspicious URL', 'What is a deepfake?', 'How to spot fake jobs?', 'Generate my Trust Passport'];

  const sendMsg = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages(p => [...p, { role: 'user', text: msg }]);
    setTyping(true);
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));

    const replies = {
      'Scan a suspicious URL': 'Navigate to the URL Detector module and paste the link. I\'ll analyze it for phishing, malware, and social engineering signals in real-time.',
      'What is a deepfake?': 'A deepfake is AI-generated or manipulated media where someone\'s likeness is replaced with another person\'s. TrustLens X uses neural network analysis to detect subtle inconsistencies in facial movements, lighting, and metadata.',
      'How to spot fake jobs?': 'Red flags include: unusually high salaries, vague descriptions, Gmail/Yahoo recruiter contacts, requests for personal info upfront, and companies with no online presence. Use our Job Detector for automated analysis.',
      'Generate my Trust Passport': 'Head to the Trust Passport module and click Generate Passport. It compiles all your scan history into a shareable, verifiable credential with a QR code.',
    };
    const reply = replies[msg] || `That's a great question about "${msg}". Based on our threat intelligence database, I can help you analyze this further. Would you like me to run a specific scan or provide more detail on any aspect of cybersecurity?`;

    setMessages(p => [...p, { role: 'assistant', text: reply }]);
    setTyping(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 140px)' }}>
      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7C3AED', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <div style={{ width: '20px', height: '1px', background: 'linear-gradient(90deg, #7C3AED, transparent)' }} />
          Cyber Intelligence
        </div>
        <h1 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px' }}>AI Assistant</h1>
      </div>

      <GlassCard style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden' }}>
        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'flex',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                gap: '10px',
              }}
            >
              {msg.role === 'assistant' && (
                <div style={{
                  width: '32px', height: '32px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #7C3AED, #00F5FF)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Bot size={16} color="#fff" />
                </div>
              )}
              <div style={{
                maxWidth: '72%',
                padding: '12px 16px',
                borderRadius: msg.role === 'user' ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
                background: msg.role === 'user'
                  ? 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(124,58,237,0.15))'
                  : 'rgba(255,255,255,0.04)',
                border: msg.role === 'user'
                  ? '1px solid rgba(0,245,255,0.2)'
                  : '1px solid rgba(255,255,255,0.07)',
                fontSize: '14px',
                lineHeight: 1.65,
                color: 'rgba(255,255,255,0.85)',
              }}>
                {msg.text}
              </div>
            </motion.div>
          ))}

          {typing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #7C3AED, #00F5FF)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Bot size={16} color="#fff" />
              </div>
              <div style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '4px 16px 16px 16px', display: 'flex', gap: '4px', alignItems: 'center' }}>
                {[0, 1, 2].map(i => (
                  <motion.div key={i}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                    style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#7C3AED' }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Quick actions */}
        <div style={{ padding: '0 24px 12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {QUICK.map(q => (
            <button
              key={q}
              onClick={() => sendMsg(q)}
              style={{
                padding: '5px 12px',
                background: 'rgba(124,58,237,0.1)',
                border: '1px solid rgba(124,58,237,0.25)',
                borderRadius: '20px',
                color: 'rgba(255,255,255,0.6)',
                fontSize: '12px',
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.2s',
              }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: '12px 20px 20px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMsg()}
              placeholder="Ask about threats, scams, security..."
              style={{
                flex: 1,
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(124,58,237,0.2)',
                borderRadius: '12px',
                padding: '12px 16px',
                color: '#fff',
                fontSize: '14px',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
            <CyberButton variant="purple" icon={Send} onClick={() => sendMsg()} style={{ flexShrink: 0 }}>
              Send
            </CyberButton>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

/* ── Analytics ────────────────────────────────────────── */
export function Analytics() {
  const bars = [65, 82, 47, 91, 38, 74, 55, 88, 62, 76, 43, 69];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ marginBottom: '32px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00F5FF', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <div style={{ width: '20px', height: '1px', background: 'linear-gradient(90deg, #00F5FF, transparent)' }} />
          Threat Intelligence
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px', marginBottom: '8px' }}>Analytics</h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>Platform-wide threat trends and detection metrics.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Scans This Month', value: '4,821', accent: '#00F5FF', icon: Zap, trend: 18 },
          { label: 'Threats Detected', value: '312', accent: '#EF4444', icon: AlertTriangle, trend: -5 },
          { label: 'Avg Trust Score', value: '87', accent: '#10B981', icon: CheckCircle, trend: 3 },
          { label: 'AI Accuracy', value: '99.2%', accent: '#7C3AED', icon: Zap, trend: 0.1 },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <StatCard {...s} suffix={s.value.includes('%') ? '' : ''} />
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }} className="analytics-grid">
        <GlassCard>
          <div style={{ fontSize: '15px', fontWeight: '700', color: '#fff', marginBottom: '4px' }}>Threats by Month</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginBottom: '24px' }}>2024 detection activity</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '160px' }}>
            {bars.map((val, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', height: '100%' }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', width: '100%' }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{ delay: i * 0.05, duration: 0.6, ease: 'easeOut' }}
                    style={{
                      width: '100%',
                      background: val > 75 ? 'linear-gradient(180deg, #EF4444, rgba(239,68,68,0.4))' :
                        val > 50 ? 'linear-gradient(180deg, #00F5FF, rgba(0,245,255,0.4))' :
                          'linear-gradient(180deg, #7C3AED, rgba(124,58,237,0.4))',
                      borderRadius: '4px 4px 0 0',
                      boxShadow: val > 75 ? '0 0 8px rgba(239,68,68,0.4)' : '0 0 8px rgba(0,245,255,0.2)',
                    }}
                  />
                </div>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)' }}>{months[i]}</div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div style={{ fontSize: '15px', fontWeight: '700', color: '#fff', marginBottom: '4px' }}>Threat Breakdown</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginBottom: '24px' }}>By category</div>
          {[
            { label: 'Phishing URLs', value: 42, color: '#EF4444' },
            { label: 'Fake Job Posts', value: 28, color: '#F59E0B' },
            { label: 'Deepfakes', value: 18, color: '#EC4899' },
            { label: 'Malware Links', value: 12, color: '#7C3AED' },
          ].map(item => (
            <div key={item.label} style={{ marginBottom: '14px' }}>
              <ProgressBar label={item.label} value={item.value} showPercent color={item.color} height={6} />
            </div>
          ))}
        </GlassCard>
      </div>
      <style>{`@media (max-width: 900px) { .analytics-grid { grid-template-columns: 1fr !important; } }`}</style>
    </motion.div>
  );
}

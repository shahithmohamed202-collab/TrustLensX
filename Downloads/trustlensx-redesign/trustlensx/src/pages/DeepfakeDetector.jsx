import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Eye, CheckCircle, AlertTriangle, Zap, Image } from 'lucide-react';
import { GlassCard, CyberButton, ScoreRing, RiskBadge, ProgressBar } from '../components/ui/index.jsx';

const SCAN_STEPS = [
  { label: 'Analyzing Neural Patterns...', duration: 900 },
  { label: 'Checking Facial Consistency...', duration: 800 },
  { label: 'Inspecting Metadata...', duration: 600 },
  { label: 'Authenticity Engine Running...', duration: 1100 },
  { label: 'Generating confidence score...', duration: 500 },
];

export default function DeepfakeDetector() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [result, setResult] = useState(null);
  const fileRef = useRef();

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setResult(null);
    const reader = new FileReader();
    reader.onload = e => setPreview(e.target.result);
    reader.readAsDataURL(f);
  };

  const onDrop = useCallback(e => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, []);

  const handleScan = async () => {
    if (!file) return;
    setScanning(true);
    setCurrentStep(0);

    for (let i = 0; i < SCAN_STEPS.length; i++) {
      setCurrentStep(i);
      await new Promise(r => setTimeout(r, SCAN_STEPS[i].duration));
    }

    const formData = new FormData();
formData.append("file", file);

try {
const response = await fetch(
"YOUR_BACKEND_API_URL",
{
method: "POST",
body: formData,
}
);

const apiResult = await response.json();

const deepfakeResult = {
fileName: file?.name || "Unknown",
deepfakeScore: apiResult.deepfakeScore,
authenticity: apiResult.authenticity,
risk: apiResult.risk,
confidence: apiResult.confidence,
faceConsistency: apiResult.faceConsistency,
metadataIntact: apiResult.metadataIntact,
blinkPattern: apiResult.blinkPattern,
verdict: apiResult.verdict,
timestamp: new Date().toLocaleString(),
};

localStorage.setItem(
"trustlens_deepfake_scan",
JSON.stringify(deepfakeResult)
);

setResult(deepfakeResult);
} catch (error) {
console.error("Deepfake detection failed:", error);

setResult({
fileName: file?.name || "Unknown",
deepfakeScore: 0,
authenticity: 0,
risk: "high",
confidence: 0,
faceConsistency: 0,
metadataIntact: false,
blinkPattern: false,
verdict: "Analysis Failed",
timestamp: new Date().toLocaleString(),
});
}

    setScanning(false);
    setCurrentStep(-1);
  };

  const progress = scanning ? ((currentStep + 1) / SCAN_STEPS.length) * 100 : 0;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <div style={{ marginBottom: '32px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#EC4899', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <div style={{ width: '20px', height: '1px', background: 'linear-gradient(90deg, #EC4899, transparent)' }} />
          Media Analysis
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px', marginBottom: '8px' }}>Deepfake Detector</h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>AI-powered analysis to detect manipulated images and videos.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 340px', gap: '20px' }} className="df-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Upload zone */}
          <motion.div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => fileRef.current?.click()}
            animate={{
              borderColor: dragging ? '#EC4899' : 'rgba(236,72,153,0.2)',
              boxShadow: dragging ? '0 0 30px rgba(236,72,153,0.2)' : 'none',
            }}
            style={{
              background: 'rgba(17,24,39,0.65)',
              backdropFilter: 'blur(20px)',
              border: `2px dashed ${dragging ? '#EC4899' : 'rgba(236,72,153,0.2)'}`,
              borderRadius: '16px',
              padding: '40px 24px',
              cursor: 'pointer',
              textAlign: 'center',
              transition: 'all 0.2s',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <input ref={fileRef} type="file" accept="image/*,video/*" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />

            {preview ? (
              <div>
                <img src={preview} alt="Preview" style={{ maxHeight: '200px', maxWidth: '100%', borderRadius: '10px', marginBottom: '12px', objectFit: 'contain' }} />
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>{file?.name}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>Click to change</div>
              </div>
            ) : (
              <div>
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    width: '64px', height: '64px',
                    borderRadius: '16px',
                    background: 'rgba(236,72,153,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}
                >
                  <Upload size={28} color="#EC4899" />
                </motion.div>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#fff', marginBottom: '8px' }}>
                  Drop image or video here
                </div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>
                  Supports JPG, PNG, MP4, MOV · Max 50MB
                </div>
              </div>
            )}
          </motion.div>

          {/* Scan steps */}
          <GlassCard style={{ background: 'rgba(0,5,10,0.8)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Eye size={14} color="#EC4899" />
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#EC4899', letterSpacing: '0.1em' }}>ANALYSIS ENGINE</span>
            </div>

            {SCAN_STEPS.map((s, i) => {
              const isDone = scanning && i < currentStep;
              const isActive = scanning && i === currentStep;
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '8px 0',
                  borderBottom: i < SCAN_STEPS.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  opacity: !scanning ? 0.3 : isDone ? 0.7 : isActive ? 1 : 0.3,
                  transition: 'opacity 0.3s',
                }}>
                  <div style={{
                    width: '20px', height: '20px',
                    borderRadius: '50%',
                    background: isDone ? 'rgba(16,185,129,0.15)' : isActive ? 'rgba(236,72,153,0.15)' : 'rgba(255,255,255,0.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {isDone ? (
                      <CheckCircle size={11} color="#10B981" />
                    ) : isActive ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}>
                        <Zap size={11} color="#EC4899" />
                      </motion.div>
                    ) : (
                      <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
                    )}
                  </div>
                  <span style={{
                    fontSize: '13px',
                    color: isActive ? '#EC4899' : isDone ? '#10B981' : 'rgba(255,255,255,0.4)',
                    fontFamily: isActive ? "'JetBrains Mono', monospace" : 'inherit',
                    fontWeight: isActive ? '500' : '400',
                  }}>
                    {s.label}
                  </span>
                </div>
              );
            })}

            {scanning && (
              <div style={{ marginTop: '16px' }}>
                <ProgressBar value={progress} color="#EC4899" height={3} />
              </div>
            )}
          </GlassCard>

          <CyberButton
            variant="solid"
            icon={Eye}
            size="lg"
            onClick={handleScan}
            style={{
              width: '100%',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(236,72,153,0.08))',
              border: '1px solid rgba(236,72,153,0.35)',
              color: '#EC4899',
            }}
          >
            {scanning ? 'Analyzing...' : 'Analyze Media'}
          </CyberButton>
        </div>

        {/* Results */}
        <div>
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <GlassCard style={{ textAlign: 'center', padding: '48px 24px' }}>
                  <div style={{
                    width: '64px', height: '64px', borderRadius: '16px',
                    background: 'rgba(236,72,153,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}>
                    <Image size={28} color="rgba(236,72,153,0.4)" />
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
                    No analysis yet
                  </div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)' }}>
                    Upload media and run analysis
                  </div>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <GlassCard glow={result.risk === 'high' ? '#EF4444' : result.risk === 'medium' ? '#F59E0B' : '#10B981'}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div style={{ fontSize: '15px', fontWeight: '700', color: '#fff' }}>AI Verdict</div>
                    <RiskBadge level={result.risk} />
                  </div>
                  <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                    <ScoreRing
                      score={result.deepfakeScore}
                      color={result.risk === 'high' ? '#EF4444' : result.risk === 'medium' ? '#F59E0B' : '#10B981'}
                      label="Deepfake Score"
                    />
                  </div>
                  <div style={{
                    textAlign: 'center',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: result.risk === 'low' ? '#10B981' : '#EF4444',
                    padding: '10px',
                    background: result.risk === 'low' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                    borderRadius: '8px',
                  }}>
                    {result.verdict}
                  </div>
                </GlassCard>

                <GlassCard style={{ padding: '16px 20px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.4)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Metrics</div>
                  {[
                    { label: 'Confidence', value: result.confidence },
                    { label: 'Face Consistency', value: result.faceConsistency },
                    { label: 'Authenticity', value: result.authenticity },
                  ].map(m => (
                    <div key={m.label} style={{ marginBottom: '12px' }}>
                      <ProgressBar label={m.label} value={m.value} showPercent
                        color={m.value > 70 ? '#10B981' : m.value > 40 ? '#F59E0B' : '#EF4444'} height={5} />
                    </div>
                  ))}
                </GlassCard>

                <GlassCard style={{ padding: '16px 20px' }}>
                  {[
                    { label: 'Metadata', value: result.metadataIntact ? 'Intact' : 'Modified', ok: result.metadataIntact },
                    { label: 'Blink Pattern', value: result.blinkPattern ? 'Natural' : 'Anomalous', ok: result.blinkPattern },
                    { label: 'Confidence', value: `${result.confidence}%`, ok: result.confidence > 80 },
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
        @media (max-width: 900px) { .df-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </motion.div>
  );
}

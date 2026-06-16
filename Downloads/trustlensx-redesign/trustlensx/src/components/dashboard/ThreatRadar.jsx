import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const BLIPS = [
  { angle: 40, radius: 0.35, color: '#EF4444', size: 4 },
  { angle: 120, radius: 0.55, color: '#F59E0B', size: 3 },
  { angle: 200, radius: 0.25, color: '#10B981', size: 3 },
  { angle: 310, radius: 0.7, color: '#EF4444', size: 5 },
  { angle: 265, radius: 0.45, color: '#F59E0B', size: 3 },
  { angle: 78, radius: 0.8, color: '#10B981', size: 2.5 },
];

export default function ThreatRadar() {
  const canvasRef = useRef(null);
  const frameRef = useRef(0);
  const sweepRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const cx = size / 2, cy = size / 2;
    const maxR = size / 2 - 8;

    function drawRadar() {
      ctx.clearRect(0, 0, size, size);

      // Background
      ctx.beginPath();
      ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,10,20,0.6)';
      ctx.fill();

      // Rings
      [0.25, 0.5, 0.75, 1].forEach(f => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * f, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0,245,255,0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Cross hairs
      ctx.strokeStyle = 'rgba(0,245,255,0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, cy - maxR); ctx.lineTo(cx, cy + maxR); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - maxR, cy); ctx.lineTo(cx + maxR, cy); ctx.stroke();

      // Diagonal lines
      [45, 135].forEach(deg => {
        const rad = (deg * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(rad) * maxR, cy + Math.sin(rad) * maxR);
        ctx.lineTo(cx - Math.cos(rad) * maxR, cy - Math.sin(rad) * maxR);
        ctx.stroke();
      });

      // Sweep gradient
      const sweep = sweepRef.current;
      const sweepGrad = ctx.createConicalGradient
        ? null
        : null;

      // Draw sweep as a filled arc
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweep);
      const gradient = ctx.createLinearGradient(0, 0, maxR, 0);
      gradient.addColorStop(0, 'rgba(0,245,255,0.45)');
      gradient.addColorStop(1, 'rgba(0,245,255,0)');

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR, -Math.PI * 0.25, 0);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Sweep line
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(maxR, 0);
      ctx.strokeStyle = 'rgba(0,245,255,0.8)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // Blips
      BLIPS.forEach(b => {
        const rad = (b.angle * Math.PI) / 180;
        const bx = cx + Math.cos(rad) * maxR * b.radius;
        const by = cy + Math.sin(rad) * maxR * b.radius;

        // Glow
        const glow = ctx.createRadialGradient(bx, by, 0, bx, by, b.size * 4);
        glow.addColorStop(0, b.color + 'aa');
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(bx, by, b.size * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(bx, by, b.size, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
      });

      // Center dot
      const cGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 10);
      cGlow.addColorStop(0, 'rgba(0,245,255,1)');
      cGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = cGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#00F5FF';
      ctx.fill();

      sweepRef.current += 0.025;
      frameRef.current = requestAnimationFrame(drawRadar);
    }

    drawRadar();
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      <div style={{ position: 'relative' }}>
        <canvas
          ref={canvasRef}
          width={260}
          height={260}
          style={{
            borderRadius: '50%',
            boxShadow: '0 0 40px rgba(0,245,255,0.15), inset 0 0 40px rgba(0,0,0,0.5)',
          }}
        />
        {/* Ping animation */}
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{
            position: 'absolute',
            inset: '-8px',
            borderRadius: '50%',
            border: '1px solid rgba(0,245,255,0.3)',
          }}
        />
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '16px' }}>
        {[
          { color: '#EF4444', label: 'High' },
          { color: '#F59E0B', label: 'Medium' },
          { color: '#10B981', label: 'Low' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '8px', height: '8px', borderRadius: '50%',
              background: item.color,
              boxShadow: `0 0 6px ${item.color}`,
            }} />
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

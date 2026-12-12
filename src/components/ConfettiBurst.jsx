import React, { useEffect, useRef } from 'react';

const COLORS = ['#ffe58f', '#f2c96d', '#5ce1ff', '#3870ff', '#ffffff', '#ff9f43'];

export default function ConfettiBurst({ triggerKey, originY = 0.38, particleCount = 100 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!triggerKey) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 640 ? Math.floor(particleCount * 0.65) : particleCount;
    const pieces = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 9.5 + 3.5;
      return {
        x: width * (0.2 + Math.random() * 0.6),
        y: height * originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 6 - 2.5,
        w: Math.random() * 8 + 4,
        h: Math.random() * 4.5 + 2.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 0,
        maxLife: 125 + Math.random() * 50,
      };
    });

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (let i = 0; i < pieces.length; i++) {
        const p = pieces[i];
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        alive = true;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.17;
        p.vx *= 0.99;
        p.rot += p.vRot;

        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (alive) {
        animId = window.requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    animId = window.requestAnimationFrame(animate);
    return () => {
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [triggerKey, originY, particleCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        pointerEvents: 'none',
      }}
    />
  );
}

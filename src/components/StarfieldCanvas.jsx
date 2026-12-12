import React, { useEffect, useRef } from 'react';

export default function StarfieldCanvas({ intensity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let goldDust = [];
    let shootingStars = [];
    let scrollOffset = 0;

    const handleScroll = () => {
      scrollOffset = window.scrollY || 0;
    };

    const initParticles = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const starCount = Math.floor((isMobile ? 95 : 190) * intensity);
      const dustCount = Math.floor((isMobile ? 18 : 38) * intensity);

      stars = Array.from({ length: starCount }, () => {
        const isGold = Math.random() < 0.24;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.55 + 0.35,
          depth: Math.random() * 0.45 + 0.1,
          baseAlpha: Math.random() * 0.65 + 0.25,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          phase: Math.random() * Math.PI * 2,
          color: isGold ? '250, 227, 162' : '216, 229, 255',
        };
      });

      goldDust = Array.from({ length: dustCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.7,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -Math.random() * 0.24 - 0.06,
        alpha: Math.random() * 0.4 + 0.15,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const spawnShootingStar = () => {
      if (prefersReduced || shootingStars.length > 1) return;
      shootingStars.push({
        x: Math.random() * width * 0.75,
        y: Math.random() * height * 0.4,
        len: Math.random() * 90 + 70,
        speed: Math.random() * 9 + 11,
        angle: Math.PI / 5 + (Math.random() - 0.5) * 0.15,
        life: 0,
        maxLife: 42,
      });
    };

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReduced
          ? 1
          : 0.55 + 0.45 * Math.sin(tick * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * twinkle;
        const py = ((s.y - scrollOffset * s.depth * 0.18) % height + height) % height;

        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (s.r > 1.45) {
          ctx.beginPath();
          ctx.arc(s.x, py, s.r * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${(alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }

      for (let i = 0; i < goldDust.length; i++) {
        const d = goldDust[i];
        if (!prefersReduced) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y < -10) d.y = height + 10;
          if (d.x < -10) d.x = width + 10;
          if (d.x > width + 10) d.x = -10;
        }
        const glow = prefersReduced ? 0.8 : 0.5 + 0.5 * Math.sin(tick * 0.025 + d.phase);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 198, 124, ${(d.alpha * glow).toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced && tick % 260 === 90 && Math.random() < 0.72) {
        spawnShootingStar();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.life += 1;
        const progress = st.life / st.maxLife;
        const opacity = Math.sin(progress * Math.PI);
        const dx = Math.cos(st.angle) * st.speed;
        const dy = Math.sin(st.angle) * st.speed;
        st.x += dx;
        st.y += dy;

        const tailX = st.x - Math.cos(st.angle) * st.len;
        const tailY = st.y - Math.sin(st.angle) * st.len;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 244, 212, ${(opacity * 0.95).toFixed(3)})`);
        grad.addColorStop(0.4, `rgba(230, 198, 124, ${(opacity * 0.45).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(230, 198, 124, 0)');

        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        if (st.life >= st.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    initParticles();
    window.addEventListener('resize', initParticles);
    window.addEventListener('scroll', handleScroll, { passive: true });
    render();

    return () => {
      window.removeEventListener('resize', initParticles);
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  );
}

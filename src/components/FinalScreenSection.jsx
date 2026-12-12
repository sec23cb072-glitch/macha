import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ArrowUp } from 'lucide-react';

export default function FinalScreenSection({ onCelebrate, onReplayIntro }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="finale"
      style={{
        position: 'relative',
        zIndex: 2,
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '5.5rem 1.5rem 4.5rem',
        overflow: 'hidden',
      }}
    >
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          width: 'min(920px, 130vw)',
          height: 'min(920px, 130vw)',
          borderRadius: '50%',
          background:
            'conic-gradient(from 0deg, rgba(56, 112, 255, 0.18), rgba(242, 201, 109, 0.14), rgba(92, 225, 255, 0.12), rgba(242, 201, 109, 0.14), rgba(56, 112, 255, 0.18))',
          filter: 'blur(55px)',
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85 }}
        style={{ maxWidth: '840px', position: 'relative' }}
      >
        <div className="section-tag">
          <span>🚀</span>
          <span>Forever &amp; Always // Squad For Life</span>
        </div>

        <h2
          className="display-bold"
          style={{
            fontSize: 'clamp(2.45rem, 6.8vw, 5rem)',
            lineHeight: 1.05,
            margin: '0.5rem 0 1.8rem',
            textShadow: '0 0 42px rgba(56, 112, 255, 0.35)',
          }}
        >
          <span className="gold-shimmer-text">HAPPY BIRTHDAY,</span>
          <br />
          <span style={{ color: '#ffffff' }}>MY CONSTANT.</span>
        </h2>

        <p
          style={{
            fontSize: 'clamp(1.12rem, 2.4vw, 1.42rem)',
            color: 'var(--text-ivory)',
            lineHeight: 1.72,
            maxWidth: '680px',
            margin: '0 auto 1.65rem',
            fontWeight: 500,
          }}
        >
          Gokul, you&apos;re not just a chapter in my life. You&apos;re one of the people who make
          my life worth remembering.
        </p>

        <p
          style={{
            fontSize: 'clamp(1.06rem, 2.2vw, 1.24rem)',
            color: 'var(--text-moonlight)',
            lineHeight: 1.85,
            marginBottom: '2.6rem',
          }}
        >
          Stay happy. Stay crazy. Keep winning.
          <br />
          <span className="display-bold" style={{ color: 'var(--gold-bright)', fontSize: '1.15em' }}>
            And please, never disappear from my life, macha. ❤️
          </span>
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.9rem',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <button type="button" className="btn-gold-cinematic" onClick={onCelebrate}>
            <Zap size={17} />
            <span>Hype Up Gokul</span>
          </button>

          <button type="button" className="btn-ghost-midnight" onClick={onReplayIntro}>
            <span>Replay Intro</span>
          </button>

          <button type="button" className="btn-ghost-midnight" onClick={scrollToTop}>
            <ArrowUp size={15} />
            <span>Back to Top</span>
          </button>
        </div>

        <p
          style={{
            marginTop: '3.8rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          MY CONSTANT // A UNIVERSE CALLED GOKUL
        </p>
      </motion.div>
    </footer>
  );
}

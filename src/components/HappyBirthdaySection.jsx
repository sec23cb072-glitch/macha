import React from 'react';
import { motion } from 'framer-motion';
import { PartyPopper, ArrowDown } from 'lucide-react';

export default function HappyBirthdaySection({ onCelebrateMore }) {
  const scrollToNext = () => {
    const el = document.getElementById('special');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="birthday"
      className="universe-section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        paddingTop: '6.5rem',
        paddingBottom: '4rem',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(780px, 95vw)',
          height: 'min(480px, 70vw)',
          background:
            'radial-gradient(ellipse at center, rgba(56, 112, 255, 0.25) 0%, rgba(242, 201, 109, 0.14) 45%, transparent 75%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="section-tag">
          <span>🎉</span>
          <span>A Universe Called Gokul // Day One</span>
        </div>

        <h1
          className="display-bold"
          style={{
            fontSize: 'clamp(2.6rem, 8vw, 5.6rem)',
            margin: '0.5rem auto 1.5rem',
            maxWidth: '940px',
            lineHeight: 1.04,
          }}
        >
          <span className="gold-shimmer-text">HAPPY BIRTHDAY,</span>
          <br />
          <span style={{ color: '#ffffff' }}>MACHAAAA!</span> <span>❤️</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          style={{
            fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)',
            color: 'var(--text-moonlight)',
            maxWidth: '660px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.75,
            fontWeight: 500,
          }}
        >
          Another year older, but for me, you&apos;ll always be that same Gokul who stood beside
          me whenever I needed someone.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <button type="button" className="btn-gold-cinematic" onClick={onCelebrateMore}>
            <PartyPopper size={18} />
            <span>Blast Confetti</span>
          </button>

          <button type="button" className="btn-ghost-midnight" onClick={scrollToNext}>
            <span>Keep Scrolling, Macha</span>
            <ArrowDown size={16} />
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          marginTop: '4rem',
          color: 'var(--electric-cyan)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.3rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll Down</span>
        <ArrowDown size={15} />
      </motion.div>
    </section>
  );
}

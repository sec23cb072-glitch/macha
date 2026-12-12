import React from 'react';
import { motion } from 'framer-motion';

export default function LandingCurtain({ onOpenSurprise }) {
  return (
    <motion.section
      key="landing-curtain"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.06,
        filter: 'blur(12px)',
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
        textAlign: 'center',
        background:
          'radial-gradient(circle at 50% 42%, rgba(28, 64, 150, 0.45) 0%, rgba(5, 11, 28, 0.94) 58%, rgba(2, 4, 10, 0.99) 100%)',
        backdropFilter: 'blur(4px)',
      }}
    >
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          width: 'min(560px, 90vw)',
          height: 'min(560px, 90vw)',
          borderRadius: '50%',
          border: '1.5px dashed rgba(92, 225, 255, 0.22)',
          boxShadow: 'inset 0 0 90px rgba(56, 112, 255, 0.18)',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: '-4px',
            left: '50%',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#5ce1ff',
            boxShadow: '0 0 16px #5ce1ff',
          }}
        />
      </motion.div>

      <div style={{ position: 'relative', maxWidth: '780px', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="section-tag"
        >
          <span>⚡</span>
          <span>Birthday Edition // My Constant</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5 }}
          className="display-bold"
          style={{
            fontSize: 'clamp(1.35rem, 3.2vw, 2.2rem)',
            color: 'var(--text-ivory)',
            lineHeight: 1.32,
            marginBottom: '0.35rem',
          }}
        >
          Some people enter your life...
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.15 }}
          className="display-bold"
          style={{
            fontSize: 'clamp(1.35rem, 3.2vw, 2.2rem)',
            color: 'var(--electric-cyan)',
            lineHeight: 1.32,
            marginBottom: '1.9rem',
          }}
        >
          And some people become a part of your life.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.88, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
          className="display-bold"
          style={{
            fontSize: 'clamp(3.1rem, 10vw, 6.4rem)',
            letterSpacing: '0.03em',
            marginBottom: '1.3rem',
            textShadow: '0 0 42px rgba(56, 112, 255, 0.45)',
          }}
        >
          <span className="gold-shimmer-text">GOKUL</span>{' '}
          <span style={{ display: 'inline-block' }}>❤️</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 2.35 }}
          style={{
            fontSize: 'clamp(1rem, 2.1vw, 1.15rem)',
            color: 'var(--text-moonlight)',
            maxWidth: '580px',
            margin: '0 auto 2.4rem',
            lineHeight: 1.7,
            fontWeight: 500,
          }}
        >
          Today isn&apos;t just your birthday. Today is a celebration of one of the best things
          life gave me.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.75 }}
        >
          <button
            type="button"
            className="btn-gold-cinematic pulse-gold-glow"
            onClick={onOpenSurprise}
          >
            <span>OPEN YOUR SURPRISE 🎁</span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}

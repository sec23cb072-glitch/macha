import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ShieldCheck } from 'lucide-react';

export default function FriendshipPromiseSection({ isSealed, onSealPromise }) {
  return (
    <section id="promise" className="universe-section">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="midnight-card"
        style={{
          padding: 'clamp(2.5rem, 6vw, 4.2rem) clamp(1.5rem, 4vw, 3rem)',
          textAlign: 'center',
          maxWidth: '820px',
          margin: '0 auto',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-38%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '540px',
            height: '540px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(92, 225, 255, 0.16) 0%, rgba(56, 112, 255, 0.14) 42%, transparent 72%)',
            pointerEvents: 'none',
          }}
        />

        <div className="section-tag">
          <span>🤝</span>
          <span>Our Friendship Promise // Bro Code</span>
        </div>

        <h2
          className="display-bold"
          style={{
            fontSize: 'clamp(2.15rem, 5.2vw, 3.8rem)',
            margin: '0.4rem 0 2rem',
            lineHeight: 1.08,
          }}
        >
          <span className="gold-shimmer-text">ONE PROMISE, MACHAAAA?</span>
        </h2>

        {!isSealed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ position: 'relative', display: 'inline-block', padding: '0.8rem 0' }}
          >
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.12, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                inset: '-8px',
                borderRadius: '18px',
                border: '1.5px solid rgba(92, 225, 255, 0.55)',
                pointerEvents: 'none',
              }}
            />

            <button
              type="button"
              className="btn-gold-cinematic pulse-gold-glow"
              onClick={onSealPromise}
            >
              <Zap size={17} />
              <span>Lock In The Promise</span>
            </button>
          </motion.div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{
                maxWidth: '650px',
                margin: '0 auto',
                paddingTop: '0.5rem',
              }}
            >
              <p
                style={{
                  fontSize: 'clamp(1.1rem, 2.3vw, 1.32rem)',
                  color: 'var(--text-ivory)',
                  lineHeight: 1.75,
                  marginBottom: '1.15rem',
                  fontWeight: 500,
                }}
              >
                Whatever happens in life, let&apos;s never let distance, misunderstandings,
                responsibilities or time destroy this friendship.
              </p>

              <p
                style={{
                  fontSize: 'clamp(1.08rem, 2.2vw, 1.26rem)',
                  color: 'var(--text-moonlight)',
                  lineHeight: 1.75,
                  marginBottom: '1.15rem',
                }}
              >
                I&apos;ll always wish to see you happy, successful and smiling.
              </p>

              <p
                className="display-bold gold-shimmer-text"
                style={{
                  fontSize: 'clamp(1.22rem, 2.5vw, 1.52rem)',
                  lineHeight: 1.55,
                  marginBottom: '2rem',
                }}
              >
                And whenever life gets difficult, remember you&apos;ve got me too.
              </p>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.52rem 1.25rem',
                  borderRadius: '10px',
                  border: '1.5px solid rgba(92, 225, 255, 0.5)',
                  background: 'rgba(92, 225, 255, 0.12)',
                  color: 'var(--electric-cyan)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                <ShieldCheck size={16} />
                <span>BRO CODE LOCKED FOR LIFE</span>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </section>
  );
}

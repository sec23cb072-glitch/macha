import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap } from 'lucide-react';

export default function SpecialSurpriseSection({ onRevealSurprise }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClickBox = () => {
    setIsOpen(true);
    if (onRevealSurprise) onRevealSurprise();
  };

  return (
    <section id="surprise" className="universe-section" style={{ textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        style={{ marginBottom: '2.6rem' }}
      >
        <div className="section-tag">
          <span>🎁</span>
          <span>A Special Surprise</span>
        </div>
        <h2
          className="display-bold"
          style={{
            fontSize: 'clamp(2.1rem, 4.8vw, 3.4rem)',
            color: 'var(--text-ivory)',
            marginBottom: '0.75rem',
          }}
        >
          Mystery <span className="gold-shimmer-text">Gift Drop</span>
        </h2>
        <p style={{ color: 'var(--text-moonlight)', maxWidth: '500px', margin: '0 auto' }}>
          Tap the crate below to unlock the final drop, Gokul.
        </p>
      </motion.div>

      <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem 0 2rem' }}>
        <motion.button
          type="button"
          onClick={handleClickBox}
          aria-label="Open special birthday gift box"
          whileHover={{ scale: 1.07, rotate: -2 }}
          whileTap={{ scale: 0.94 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } }}
          style={{
            position: 'relative',
            width: '215px',
            height: '215px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '8px',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(92, 225, 255, 0.3) 0%, rgba(242, 201, 109, 0.22) 45%, transparent 72%)',
              filter: 'blur(20px)',
              zIndex: 0,
            }}
          />

          <div
            aria-hidden="true"
            style={{
              position: 'relative',
              zIndex: 3,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              marginBottom: '-5px',
            }}
          >
            <div
              style={{
                width: '38px',
                height: '24px',
                borderRadius: '18px 18px 4px 18px',
                border: '2.5px solid #ffe58f',
                background: 'linear-gradient(135deg, #5ce1ff, #3870ff)',
                transform: 'rotate(-16deg)',
                marginRight: '-4px',
              }}
            />
            <div
              style={{
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#ffe58f',
                zIndex: 2,
                boxShadow: '0 0 14px rgba(255,229,143,0.85)',
              }}
            />
            <div
              style={{
                width: '38px',
                height: '24px',
                borderRadius: '18px 18px 18px 4px',
                border: '2.5px solid #ffe58f',
                background: 'linear-gradient(135deg, #5ce1ff, #3870ff)',
                transform: 'rotate(16deg)',
                marginLeft: '-4px',
              }}
            />
          </div>

          <motion.div
            animate={isOpen ? { y: -18, rotate: -7 } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'relative',
              zIndex: 2,
              width: '172px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #1a3a8a 0%, #0d1d47 100%)',
              border: '2px solid rgba(92, 225, 255, 0.72)',
              boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                bottom: 0,
                width: '26px',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(90deg, #e0a93b, #ffe58f, #e0a93b)',
              }}
            />
          </motion.div>

          <div
            style={{
              position: 'relative',
              zIndex: 1,
              width: '154px',
              height: '114px',
              marginTop: '-2px',
              borderRadius: '0 0 14px 14px',
              background: 'linear-gradient(160deg, #132c6b 0%, #070f28 100%)',
              border: '2px solid rgba(92, 225, 255, 0.55)',
              borderTop: 'none',
              boxShadow: '0 24px 48px rgba(0, 0, 0, 0.65)',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                bottom: 0,
                width: '26px',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(90deg, #c9922b, #ffe58f, #c9922b)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '48%',
                left: 0,
                right: 0,
                height: '22px',
                transform: 'translateY(-50%)',
                background: 'linear-gradient(180deg, #c9922b, #ffe58f, #c9922b)',
              }}
            />
            <Zap
              size={22}
              color="#071026"
              fill="#071026"
              style={{ position: 'relative', zIndex: 2 }}
            />
          </div>
        </motion.button>
      </div>

      <p
        style={{
          fontFamily: 'var(--font-mono)',
          color: 'var(--electric-cyan)',
          fontSize: '0.78rem',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
        }}
      >
        Click to Pop Open
      </p>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 85,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem 1.5rem',
              textAlign: 'center',
              background:
                'radial-gradient(circle at 50% 45%, rgba(30, 72, 168, 0.56) 0%, rgba(5, 11, 28, 0.97) 60%, #02040a 100%)',
              backdropFilter: 'blur(18px)',
            }}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close surprise message"
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                border: '1.5px solid rgba(92, 225, 255, 0.45)',
                background: 'rgba(11, 23, 54, 0.85)',
                color: '#ffe58f',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{ maxWidth: '880px' }}
            >
              <div className="section-tag" style={{ marginBottom: '2rem' }}>
                <span>⚡</span>
                <span>100% Real // Zero Cap</span>
              </div>

              <h3
                className="display-bold"
                style={{
                  fontSize: 'clamp(2rem, 5.8vw, 4.35rem)',
                  lineHeight: 1.12,
                  color: 'var(--text-ivory)',
                  marginBottom: '1.5rem',
                }}
              >
                IF I COULD CHOOSE MY FRIENDS AGAIN,
                <br />
                <span className="gold-shimmer-text">I WOULD STILL CHOOSE YOU.</span>
              </h3>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="display-bold"
                style={{
                  fontSize: 'clamp(1.6rem, 4vw, 2.85rem)',
                  color: 'var(--electric-cyan)',
                  letterSpacing: '0.06em',
                  marginBottom: '2.8rem',
                  textShadow: '0 0 32px rgba(92, 225, 255, 0.5)',
                }}
              >
                EVERY SINGLE TIME.
              </motion.p>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                type="button"
                className="btn-gold-cinematic"
                onClick={() => setIsOpen(false)}
              >
                Back to the Party
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

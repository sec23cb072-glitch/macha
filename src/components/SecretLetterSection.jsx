import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LockOpen, RotateCcw, Terminal } from 'lucide-react';

export default function SecretLetterSection({ isOpen, onToggleOpen }) {
  return (
    <section id="letter" className="universe-section">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        style={{ textAlign: 'center', marginBottom: '2.8rem' }}
      >
        <div className="section-tag">
          <span>🔓</span>
          <span>The Letter I Never Said Out Loud</span>
        </div>
        <h2
          className="display-bold"
          style={{
            fontSize: 'clamp(2.1rem, 4.8vw, 3.4rem)',
            color: 'var(--text-ivory)',
            marginBottom: '0.75rem',
          }}
        >
          Unfiltered <span className="gold-shimmer-text">Real Talk</span>
        </h2>
        <p style={{ color: 'var(--text-moonlight)', maxWidth: '520px', margin: '0 auto' }}>
          {isOpen
            ? 'Zero awkward small talk. Just the real stuff I usually keep to myself.'
            : 'Locked in the bro vault. Hit unlock when you want to read the real talk.'}
        </p>
      </motion.div>

      <div style={{ maxWidth: '780px', margin: '0 auto' }}>
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="locked-vault"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              onClick={() => onToggleOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onToggleOpen(true);
              }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="midnight-card"
              style={{
                maxWidth: '540px',
                margin: '0 auto',
                padding: '2.8rem 2rem',
                cursor: 'pointer',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                background:
                  'linear-gradient(155deg, rgba(16, 36, 86, 0.92), rgba(5, 11, 26, 0.96))',
                border: '1.5px solid rgba(92, 225, 255, 0.4)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.8rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--electric-cyan)',
                }}
              >
                <span>FILE // TO_GOKUL.TXT</span>
                <span>STATUS: SEALED</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1.25rem',
                }}
              >
                <motion.div
                  animate={{ rotate: [0, -6, 6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    width: '74px',
                    height: '74px',
                    borderRadius: '20px',
                    background: 'linear-gradient(135deg, rgba(242, 201, 109, 0.22), rgba(56, 112, 255, 0.3))',
                    border: '2px solid var(--gold-bright)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--gold-bright)',
                    boxShadow: '0 0 28px rgba(92, 225, 255, 0.25)',
                  }}
                >
                  <Terminal size={30} />
                </motion.div>

                <div>
                  <p
                    className="display-bold"
                    style={{
                      fontSize: '1.65rem',
                      color: 'var(--text-ivory)',
                      marginBottom: '0.3rem',
                    }}
                  >
                    FOR GOKUL ONLY
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: 'var(--text-moonlight)',
                    }}
                  >
                    Tap to crack open the real-talk note
                  </p>
                </div>

                <span
                  className="btn-gold-cinematic"
                  style={{ padding: '0.75rem 1.55rem', fontSize: '0.84rem' }}
                >
                  <LockOpen size={16} />
                  <span>Unlock Real Talk</span>
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.article
              key="unlocked-letter"
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="midnight-card"
              style={{
                position: 'relative',
                padding: 'clamp(1.85rem, 5vw, 3.4rem)',
                borderRadius: '24px',
                background:
                  'linear-gradient(165deg, rgba(14, 30, 70, 0.94) 0%, rgba(6, 12, 29, 0.98) 100%)',
                border: '1.5px solid rgba(92, 225, 255, 0.38)',
                boxShadow:
                  '0 28px 72px rgba(0, 0, 0, 0.72), 0 0 50px rgba(56, 112, 255, 0.16)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  paddingBottom: '1.25rem',
                  marginBottom: '1.75rem',
                  borderBottom: '1px solid rgba(174, 190, 226, 0.18)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--electric-cyan)',
                }}
              >
                <span>⚡ UNLOCKED // BEST_FRIEND_REAL_TALK</span>
                <span style={{ color: 'var(--gold-bright)' }}>TO: GOKUL</span>
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(1.02rem, 2.05vw, 1.15rem)',
                  lineHeight: 1.82,
                  color: '#eef3ff',
                  fontWeight: 400,
                }}
              >
                <p
                  className="display-bold"
                  style={{
                    color: 'var(--gold-bright)',
                    fontSize: 'clamp(1.4rem, 2.8vw, 1.75rem)',
                    marginBottom: '1.3rem',
                  }}
                >
                  Dear Gokul,
                </p>

                <p style={letterParagraph}>
                  Macha, I don&apos;t know whether I have ever properly told you how much you mean
                  to me.
                </p>

                <p style={letterParagraph}>
                  Whenever I feel even a little distressed, I immediately run to you. Sometimes I
                  don&apos;t even know how to explain what&apos;s happening in my mind, but somehow
                  talking to you makes things feel lighter.
                </p>

                <p style={letterParagraph}>
                  You&apos;ve stood by my side in moments when I needed someone the most.
                </p>

                <p style={letterParagraph}>
                  I may not say thank you every day. I may not express my feelings properly. But
                  please understand one thing: your presence in my life means more than you could
                  ever imagine.
                </p>

                <p style={letterParagraph}>
                  I don&apos;t know what the future holds. We might get busy, our lives might
                  change, and we might travel different paths.
                </p>

                <p style={letterParagraph}>
                  But one thing I genuinely wish is that we never become strangers.
                </p>

                <div
                  style={{
                    margin: '1.9rem 0',
                    padding: '1.35rem 1.5rem',
                    borderLeft: '4px solid var(--electric-cyan)',
                    background:
                      'linear-gradient(90deg, rgba(92, 225, 255, 0.12), rgba(242, 201, 109, 0.08))',
                    borderRadius: '0 14px 14px 0',
                  }}
                >
                  <p
                    className="display-bold gold-shimmer-text"
                    style={{
                      fontSize: 'clamp(1.18rem, 2.4vw, 1.45rem)',
                      lineHeight: 1.5,
                      marginBottom: '0.45rem',
                    }}
                  >
                    Macha, enaku nee thaa macha best friend.
                  </p>
                  <p
                    className="display-bold gold-shimmer-text"
                    style={{
                      fontSize: 'clamp(1.18rem, 2.4vw, 1.45rem)',
                      lineHeight: 1.5,
                    }}
                  >
                    Unna naa ennaikum miss panida koodathu macha.
                  </p>
                </div>

                <p style={letterParagraph}>
                  No matter where life takes us, I hope we always find our way back to each other.
                </p>

                <p style={letterParagraph}>Thank you for being my person.</p>

                <p
                  className="display-bold"
                  style={{ ...letterParagraph, color: 'var(--gold-bright)', fontSize: '1.25rem' }}
                >
                  Happy Birthday, Gokul.
                </p>

                <div style={{ marginTop: '2rem' }}>
                  <p style={{ color: 'var(--text-moonlight)', fontSize: '0.95rem' }}>
                    With endless love,
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-hand)',
                      fontSize: '2.1rem',
                      color: 'var(--gold-bright)',
                      lineHeight: 1.2,
                      marginTop: '0.15rem',
                    }}
                  >
                    Your best friend ❤️
                  </p>
                </div>
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-ghost-midnight"
                  onClick={() => onToggleOpen(false)}
                >
                  <RotateCcw size={14} />
                  <span>Lock Vault Again</span>
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

const letterParagraph = {
  marginBottom: '1.15rem',
};

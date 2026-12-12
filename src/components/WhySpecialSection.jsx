import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, Users, ShieldCheck, Zap } from 'lucide-react';

const REASONS = [
  {
    id: 'first-call',
    number: '01',
    tag: 'SPEED DIAL #1',
    title: 'MY FIRST CALL',
    text: "Whenever something goes wrong, you're the first person I want to talk to. I don't even have to think twice before coming to you.",
    Icon: PhoneCall,
    glow: 'rgba(242, 201, 109, 0.25)',
  },
  {
    id: 'safe-place',
    number: '02',
    tag: 'ZERO FILTER',
    title: 'MY SAFE PLACE',
    text: "I don't have to pretend to be strong around you. I can be myself.",
    Icon: ShieldCheck,
    glow: 'rgba(92, 225, 255, 0.24)',
  },
  {
    id: 'never-left',
    number: '03',
    tag: 'ALWAYS SOLID',
    title: 'YOU NEVER LEFT',
    text: "Through difficult days, confusion, stress and countless little problems, you've been there.",
    Icon: Zap,
    glow: 'rgba(242, 201, 109, 0.24)',
  },
  {
    id: 'brother',
    number: '04',
    tag: 'BRO CODE',
    title: 'MY BROTHER BY CHOICE',
    text: 'Maybe we weren’t born brothers, but life gave me someone who feels like one.',
    Icon: Users,
    glow: 'rgba(56, 112, 255, 0.3)',
  },
];

export default function WhySpecialSection() {
  return (
    <section id="special" className="universe-section">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        style={{ textAlign: 'center', marginBottom: '3.2rem' }}
      >
        <div className="section-tag">
          <span>★</span>
          <span>Why You Are Special</span>
        </div>
        <h2
          className="display-bold"
          style={{
            fontSize: 'clamp(2.1rem, 5vw, 3.45rem)',
            color: 'var(--text-ivory)',
            marginBottom: '0.85rem',
          }}
        >
          Certified <span className="gold-shimmer-text">Day-One Legend</span>
        </h2>
        <p
          style={{
            color: 'var(--text-moonlight)',
            maxWidth: '580px',
            margin: '0 auto',
            fontSize: '1.02rem',
          }}
        >
          No fake hype, just real facts about why you&apos;re my go-to person through everything.
        </p>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.4rem',
        }}
      >
        {REASONS.map((card, idx) => {
          const IconComponent = card.Icon;
          return (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
              className="midnight-card"
              style={{
                padding: '1.85rem 1.65rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '268px',
                overflow: 'hidden',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-30px',
                  right: '-30px',
                  width: '140px',
                  height: '140px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${card.glow} 0%, transparent 70%)`,
                  pointerEvents: 'none',
                }}
              />

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.35rem',
                  }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'rgba(56, 112, 255, 0.2)',
                      border: '1.5px solid rgba(92, 225, 255, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--electric-cyan)',
                    }}
                  >
                    <IconComponent size={21} />
                  </div>

                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.26rem 0.6rem',
                      borderRadius: '6px',
                      background: 'rgba(242, 201, 109, 0.14)',
                      border: '1px solid rgba(242, 201, 109, 0.35)',
                      color: 'var(--gold-bright)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {card.number} // {card.tag}
                  </span>
                </div>

                <h3
                  className="display-bold"
                  style={{
                    fontSize: '1.22rem',
                    letterSpacing: '0.02em',
                    color: 'var(--gold-bright)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {card.title}
                </h3>

                <p
                  style={{
                    color: 'var(--text-ivory)',
                    fontSize: '0.96rem',
                    lineHeight: 1.68,
                    opacity: 0.94,
                  }}
                >
                  &ldquo;{card.text}&rdquo;
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.5rem',
                  height: '3px',
                  width: '48px',
                  borderRadius: '999px',
                  background: 'linear-gradient(90deg, var(--gold-bright), var(--electric-cyan))',
                }}
              />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

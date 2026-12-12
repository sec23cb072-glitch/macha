import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'birthday', label: 'Intro' },
  { id: 'special', label: 'Real Ones' },
  { id: 'memories', label: 'Squad Pics' },
  { id: 'letter', label: 'Real Talk' },
  { id: 'promise', label: 'Bro Code' },
  { id: 'surprise', label: 'Gift Drop' },
  { id: 'finale', label: 'My Constant' },
];

export default function NavigationDots() {
  const [activeId, setActiveId] = useState('birthday');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.05 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 45,
          padding: '0.85rem clamp(1rem, 4vw, 2.5rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(180deg, rgba(3,6,15,0.88) 0%, rgba(3,6,15,0) 100%)',
          pointerEvents: 'none',
        }}
      >
        <button
          type="button"
          onClick={() => scrollTo('birthday')}
          style={{
            pointerEvents: 'auto',
            background: 'rgba(11, 23, 54, 0.72)',
            border: '1px solid rgba(242, 201, 109, 0.3)',
            borderRadius: '10px',
            padding: '0.4rem 0.85rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--text-ivory)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <span style={{ color: 'var(--electric-cyan)', fontSize: '0.9rem' }}>⚡</span>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.95rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: 800,
            }}
          >
            GOKUL <span style={{ color: 'var(--gold-champagne)', fontSize: '0.75rem' }}>// BDAY</span>
          </span>
        </button>

        <nav
          aria-label="Universe sections"
          className="desktop-nav-links"
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            padding: '0.32rem 0.45rem',
            borderRadius: '12px',
            background: 'rgba(10, 20, 48, 0.74)',
            border: '1px solid rgba(92, 225, 255, 0.22)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {SECTIONS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                style={{
                  background: isActive ? 'rgba(242, 201, 109, 0.2)' : 'transparent',
                  color: isActive ? 'var(--gold-bright)' : 'var(--text-moonlight)',
                  border: isActive ? '1px solid rgba(242, 201, 109, 0.35)' : '1px solid transparent',
                  borderRadius: '8px',
                  padding: '0.34rem 0.7rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav-links {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}

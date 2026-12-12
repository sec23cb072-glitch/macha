import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX, Upload, RotateCcw } from 'lucide-react';

export default function MusicPlayer({
  isPlaying,
  onTogglePlay,
  volume,
  onVolumeChange,
  customTrackName,
  onUploadTrack,
  onResetTrack,
}) {
  const [expanded, setExpanded] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadTrack(file.name, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1.25rem',
        right: '1.25rem',
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '0.6rem',
      }}
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="midnight-card"
            style={{
              padding: '1rem 1.15rem',
              width: '272px',
              borderRadius: '18px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.75rem',
              }}
            >
              <span
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--gold-champagne)',
                  fontWeight: 600,
                }}
              >
                Soundtrack
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--text-moonlight)',
                  maxWidth: '150px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
                title={customTrackName || 'Midnight Crew (Groove)'}
              >
                {customTrackName || 'Midnight Crew (Groove)'}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                marginBottom: '0.85rem',
              }}
            >
              <button
                type="button"
                onClick={() => onVolumeChange(volume > 0 ? 0 : 0.42)}
                aria-label={volume === 0 ? 'Unmute audio' : 'Mute audio'}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-moonlight)',
                  cursor: 'pointer',
                  display: 'flex',
                }}
              >
                {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                aria-label="Music volume"
                style={{
                  flex: 1,
                  accentColor: '#e6c67c',
                  cursor: 'pointer',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-ghost-midnight"
                onClick={() => fileInputRef.current?.click()}
                style={{
                  flex: 1,
                  padding: '0.48rem 0.75rem',
                  fontSize: '0.76rem',
                }}
              >
                <Upload size={13} />
                {customTrackName ? 'Change Song' : 'Upload Song'}
              </button>
              {customTrackName && (
                <button
                  type="button"
                  className="btn-ghost-midnight"
                  onClick={onResetTrack}
                  title="Restore default ambient score"
                  style={{
                    padding: '0.48rem 0.68rem',
                    fontSize: '0.76rem',
                  }}
                >
                  <RotateCcw size={13} />
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          padding: '0.38rem 0.5rem 0.38rem 0.42rem',
          borderRadius: '999px',
          background: 'rgba(8, 16, 36, 0.84)',
          border: '1px solid rgba(230, 198, 124, 0.35)',
          backdropFilter: 'blur(14px)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.48)',
        }}
      >
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '1px solid rgba(250, 227, 162, 0.45)',
            background: isPlaying
              ? 'linear-gradient(135deg, #e6c67c, #b88b3a)'
              : 'rgba(230, 198, 124, 0.14)',
            color: isPlaying ? '#090e1c' : '#fae3a2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
          }}
        >
          {isPlaying ? <Pause size={15} /> : <Play size={15} style={{ marginLeft: '2px' }} />}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label="Toggle music settings"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-ivory)',
            padding: '0.25rem 0.55rem',
            cursor: 'pointer',
            fontSize: '0.78rem',
            fontWeight: 500,
          }}
        >
          <Music2 size={14} color="#e6c67c" />
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            {isPlaying ? 'Playing' : 'Music'}
            <span
              aria-hidden="true"
              style={{
                display: 'inline-flex',
                alignItems: 'flex-end',
                gap: '2px',
                height: '12px',
              }}
            >
              {[0.5, 1, 0.7].map((h, i) => (
                <motion.span
                  key={i}
                  animate={
                    isPlaying
                      ? { height: ['4px', `${Math.round(h * 12)}px`, '5px'] }
                      : { height: '4px' }
                  }
                  transition={{
                    duration: 0.75 + i * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    width: '2px',
                    borderRadius: '2px',
                    background: '#e6c67c',
                    display: 'block',
                  }}
                />
              ))}
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}

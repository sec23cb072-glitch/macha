import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  ImagePlus,
  Pencil,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  SlidersHorizontal,
  Plus,
} from 'lucide-react';
import { loadMemories, saveMemory, deleteMemory } from '../utils/storage';

const STARTER_FRAMES = [
  { id: 'slot-1', order: 0, tilt: -2.4, imageUrl: '', date: '', caption: '' },
  { id: 'slot-2', order: 1, tilt: 1.8, imageUrl: '', date: '', caption: '' },
  { id: 'slot-3', order: 2, tilt: -1.3, imageUrl: '', date: '', caption: '' },
  { id: 'slot-4', order: 3, tilt: 2.3, imageUrl: '', date: '', caption: '' },
];

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxDim = 1500;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function MemoryLaneSection({ editMode, onToggleEditMode }) {
  const [frames, setFrames] = useState(STARTER_FRAMES);
  const [editingId, setEditingId] = useState(null);
  const [draftDate, setDraftDate] = useState('');
  const [draftCaption, setDraftCaption] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const replaceInputRef = useRef(null);
  const replaceTargetIdRef = useRef(null);
  const multiInputRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    loadMemories().then((saved) => {
      if (!mounted) return;
      if (saved && saved.length > 0) {
        setFrames(saved);
      } else {
        setFrames(STARTER_FRAMES);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const persistFrame = async (frame) => {
    await saveMemory(frame);
  };

  const handleReplaceTrigger = (frameId) => {
    replaceTargetIdRef.current = frameId;
    replaceInputRef.current?.click();
  };

  const handleSingleFileSelected = async (e) => {
    const file = e.target.files?.[0];
    const targetId = replaceTargetIdRef.current;
    e.target.value = '';
    if (!file || !targetId) return;

    try {
      const dataUrl = await compressImageFile(file);
      setFrames((prev) => {
        const next = prev.map((item) =>
          item.id === targetId ? { ...item, imageUrl: dataUrl } : item
        );
        const updated = next.find((f) => f.id === targetId);
        if (updated) persistFrame(updated);
        return next;
      });
    } catch {
    }
  };

  const handleBatchFiles = async (fileList) => {
    const imageFiles = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) return;

    const compressedUrls = [];
    for (const file of imageFiles) {
      try {
        const url = await compressImageFile(file);
        compressedUrls.push(url);
      } catch {
      }
    }
    if (compressedUrls.length === 0) return;

    setFrames((prev) => {
      const next = [...prev];
      let urlIdx = 0;

      for (let i = 0; i < next.length && urlIdx < compressedUrls.length; i++) {
        if (!next[i].imageUrl) {
          next[i] = { ...next[i], imageUrl: compressedUrls[urlIdx] };
          persistFrame(next[i]);
          urlIdx += 1;
        }
      }

      while (urlIdx < compressedUrls.length) {
        const tilts = [-2.5, 1.9, -1.4, 2.4, -1.9, 1.3];
        const newFrame = {
          id: `mem-${Date.now()}-${urlIdx}`,
          order: next.length,
          tilt: tilts[next.length % tilts.length],
          imageUrl: compressedUrls[urlIdx],
          date: '',
          caption: '',
        };
        next.push(newFrame);
        persistFrame(newFrame);
        urlIdx += 1;
      }

      return next;
    });
  };

  const handleAddEmptyFrame = () => {
    const tilts = [-2.2, 1.7, -1.5, 2.3];
    const newFrame = {
      id: `slot-${Date.now()}`,
      order: frames.length,
      tilt: tilts[frames.length % tilts.length],
      imageUrl: '',
      date: '',
      caption: '',
    };
    setFrames((prev) => [...prev, newFrame]);
    persistFrame(newFrame);
  };

  const handleRemoveFrame = async (frameId) => {
    if (frames.length <= 1) {
      const cleared = { ...frames[0], imageUrl: '', date: '', caption: '' };
      setFrames([cleared]);
      await persistFrame(cleared);
      return;
    }
    setFrames((prev) => prev.filter((f) => f.id !== frameId));
    await deleteMemory(frameId);
  };

  const startEditingText = (frame) => {
    setEditingId(frame.id);
    setDraftDate(frame.date || '');
    setDraftCaption(frame.caption || '');
  };

  const saveEditingText = (frameId) => {
    setFrames((prev) => {
      const next = prev.map((f) =>
        f.id === frameId
          ? { ...f, date: draftDate.trim(), caption: draftCaption.trim() }
          : f
      );
      const updated = next.find((f) => f.id === frameId);
      if (updated) persistFrame(updated);
      return next;
    });
    setEditingId(null);
  };

  const filledFrames = frames.filter((f) => Boolean(f.imageUrl));
  const visibleFrames = editMode ? frames : filledFrames.length > 0 ? filledFrames : frames;

  const openLightbox = (frameId) => {
    const idx = filledFrames.findIndex((f) => f.id === frameId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <section id="memories" className="universe-section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        style={{ textAlign: 'center', marginBottom: '2.6rem' }}
      >
        <div className="section-tag">
          <span>📸</span>
          <span>Our Memory Lane</span>
        </div>
        <h2
          className="display-bold"
          style={{
            fontSize: 'clamp(2.15rem, 5vw, 3.6rem)',
            color: 'var(--text-ivory)',
            marginBottom: '0.85rem',
          }}
        >
          Little moments. <span className="gold-shimmer-text">Infinite memories.</span>
        </h2>
        <p
          style={{
            color: 'var(--text-moonlight)',
            maxWidth: '580px',
            margin: '0 auto 1.75rem',
            fontSize: '1rem',
          }}
        >
          Every photograph holds a chapter only the two of us understand. Add our real moments,
          dates, and captions below — everything stays saved right here on your device.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {editMode && (
            <>
              <button
                type="button"
                className="btn-gold-cinematic"
                style={{ padding: '0.72rem 1.45rem', fontSize: '0.82rem' }}
                onClick={() => multiInputRef.current?.click()}
              >
                <ImagePlus size={16} />
                <span>Upload Photos</span>
              </button>

              <button
                type="button"
                className="btn-ghost-midnight"
                onClick={handleAddEmptyFrame}
              >
                <Plus size={15} />
                <span>Add Frame</span>
              </button>
            </>
          )}

          <button
            type="button"
            className="btn-ghost-midnight"
            onClick={onToggleEditMode}
            title="Switch between customizing photos and clean gift presentation mode"
          >
            {editMode ? <Eye size={15} /> : <SlidersHorizontal size={15} />}
            <span>{editMode ? 'Preview Gift Mode' : 'Customize Photos'}</span>
          </button>
        </div>
      </motion.div>

      {editMode && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleBatchFiles(e.dataTransfer.files);
          }}
          onClick={() => multiInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') multiInputRef.current?.click();
          }}
          style={{
            border: `1.5px dashed ${isDragging ? '#fae3a2' : 'rgba(230, 198, 124, 0.32)'}`,
            background: isDragging
              ? 'rgba(230, 198, 124, 0.1)'
              : 'rgba(11, 22, 48, 0.4)',
            borderRadius: '18px',
            padding: '1.15rem 1.5rem',
            textAlign: 'center',
            marginBottom: '2.75rem',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
          }}
        >
          <p style={{ color: 'var(--text-moonlight)', fontSize: '0.9rem' }}>
            <strong style={{ color: 'var(--gold-bright)' }}>Drag &amp; drop photos here</strong>{' '}
            or click to select multiple photographs from your device
          </p>
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))',
          gap: '2.1rem 1.75rem',
          alignItems: 'start',
        }}
      >
        {visibleFrames.map((frame, index) => {
          const isEditingThis = editingId === frame.id;
          return (
            <motion.div
              key={frame.id}
              initial={{ opacity: 0, y: 26, rotate: frame.tilt || 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: frame.tilt || 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              style={{ position: 'relative' }}
            >
              <motion.div
                animate={{ y: [0, index % 2 === 0 ? -5 : 5, 0] }}
                transition={{
                  duration: 5 + (index % 3),
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="polaroid-frame"
              >
                <div
                  onClick={() => {
                    if (frame.imageUrl && !isEditingThis) {
                      openLightbox(frame.id);
                    } else if (editMode && !frame.imageUrl) {
                      handleReplaceTrigger(frame.id);
                    }
                  }}
                  style={{
                    position: 'relative',
                    aspectRatio: '4 / 4.3',
                    width: '100%',
                    borderRadius: '3px',
                    overflow: 'hidden',
                    background:
                      'linear-gradient(145deg, #0b1630 0%, #050a18 100%)',
                    cursor: frame.imageUrl || editMode ? 'pointer' : 'default',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {frame.imageUrl ? (
                    <img
                      src={frame.imageUrl}
                      alt={frame.caption || 'Friendship memory with Gokul'}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        padding: '1.25rem',
                        textAlign: 'center',
                        color: 'var(--text-moonlight)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.65rem',
                      }}
                    >
                      <div
                        style={{
                          width: '50px',
                          height: '50px',
                          borderRadius: '50%',
                          border: '1px solid rgba(230, 198, 124, 0.38)',
                          background: 'rgba(230, 198, 124, 0.1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--gold-champagne)',
                        }}
                      >
                        <Camera size={22} />
                      </div>
                      <span
                        style={{
                          fontSize: '0.86rem',
                          color: 'var(--gold-bright)',
                          fontWeight: 500,
                        }}
                      >
                        {editMode ? 'Tap to add photo' : 'Memory Frame Ready'}
                      </span>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {editMode
                          ? 'Upload a favorite moment with Gokul'
                          : 'Switch to Customize Photos to upload'}
                      </span>
                    </div>
                  )}

                  {editMode && frame.imageUrl && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        position: 'absolute',
                        top: '0.5rem',
                        right: '0.5rem',
                        display: 'flex',
                        gap: '0.35rem',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleReplaceTrigger(frame.id)}
                        title="Replace photo"
                        aria-label="Replace photo"
                        style={polaroidActionStyle}
                      >
                        <Camera size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveFrame(frame.id)}
                        title="Remove frame"
                        aria-label="Remove frame"
                        style={polaroidActionStyle}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}

                  {editMode && !frame.imageUrl && frames.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFrame(frame.id);
                      }}
                      title="Remove empty frame"
                      aria-label="Remove empty frame"
                      style={{ ...polaroidActionStyle, position: 'absolute', top: '0.5rem', right: '0.5rem' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>

                <div style={{ paddingTop: '0.9rem', minHeight: '64px' }}>
                  {isEditingThis ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      <input
                        type="text"
                        placeholder="Date (optional, e.g., Oct 2024)"
                        value={draftDate}
                        onChange={(e) => setDraftDate(e.target.value)}
                        style={polaroidInputStyle}
                      />
                      <input
                        type="text"
                        placeholder="Write a real caption..."
                        value={draftCaption}
                        onChange={(e) => setDraftCaption(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEditingText(frame.id);
                        }}
                        style={polaroidInputStyle}
                      />
                      <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.2rem' }}>
                        <button
                          type="button"
                          onClick={() => saveEditingText(frame.id)}
                          style={{
                            flex: 1,
                            padding: '0.35rem',
                            borderRadius: '6px',
                            border: 'none',
                            background: '#132859',
                            color: '#fae3a2',
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          style={{
                            padding: '0.35rem 0.65rem',
                            borderRadius: '6px',
                            border: '1px solid #d4cbb8',
                            background: 'transparent',
                            color: '#4b5563',
                            fontSize: '0.76rem',
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                      }}
                    >
                      <div>
                        <p className="polaroid-caption">
                          {frame.caption || (editMode ? 'Add a caption...' : '✦')}
                        </p>
                        {frame.date && <p className="polaroid-date">{frame.date}</p>}
                      </div>

                      {editMode && (
                        <button
                          type="button"
                          onClick={() => startEditingText(frame)}
                          aria-label="Edit date and caption"
                          title="Edit date & caption"
                          style={{
                            background: 'rgba(19, 40, 89, 0.1)',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '0.35rem',
                            color: '#1b3b82',
                            cursor: 'pointer',
                            flexShrink: 0,
                          }}
                        >
                          <Pencil size={13} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*"
        onChange={handleSingleFileSelected}
        style={{ display: 'none' }}
      />
      <input
        ref={multiInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => {
          handleBatchFiles(e.target.files);
          e.target.value = '';
        }}
        style={{ display: 'none' }}
      />

      <AnimatePresence>
        {lightboxIndex !== null && filledFrames[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(2, 4, 10, 0.92)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo view"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                border: '1px solid rgba(230, 198, 124, 0.4)',
                background: 'rgba(11, 22, 48, 0.85)',
                color: '#fae3a2',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={20} />
            </button>

            {filledFrames.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev - 1 + filledFrames.length) % filledFrames.length);
                  }}
                  aria-label="Previous photo"
                  style={{ ...lightboxNavStyle, left: '1rem' }}
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev + 1) % filledFrames.length);
                  }}
                  aria-label="Next photo"
                  style={{ ...lightboxNavStyle, right: '1rem' }}
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <motion.div
              key={filledFrames[lightboxIndex].id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="polaroid-frame"
              style={{ maxWidth: 'min(520px, 92vw)', width: '100%' }}
            >
              <img
                src={filledFrames[lightboxIndex].imageUrl}
                alt={filledFrames[lightboxIndex].caption || 'Memory with Gokul'}
                style={{
                  width: '100%',
                  maxHeight: '68vh',
                  objectFit: 'contain',
                  background: '#050a18',
                  borderRadius: '3px',
                }}
              />
              {(filledFrames[lightboxIndex].caption || filledFrames[lightboxIndex].date) && (
                <div style={{ paddingTop: '0.85rem', textAlign: 'center' }}>
                  {filledFrames[lightboxIndex].caption && (
                    <p className="polaroid-caption" style={{ fontSize: '1.55rem' }}>
                      {filledFrames[lightboxIndex].caption}
                    </p>
                  )}
                  {filledFrames[lightboxIndex].date && (
                    <p className="polaroid-date">{filledFrames[lightboxIndex].date}</p>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

const polaroidActionStyle = {
  width: '30px',
  height: '30px',
  borderRadius: '50%',
  border: '1px solid rgba(250, 227, 162, 0.45)',
  background: 'rgba(6, 11, 24, 0.82)',
  color: '#fae3a2',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
};

const polaroidInputStyle = {
  width: '100%',
  padding: '0.42rem 0.58rem',
  borderRadius: '6px',
  border: '1px solid #d5ccb8',
  background: '#fffdf9',
  color: '#1c2230',
  fontSize: '0.82rem',
  fontFamily: 'var(--font-sans)',
  outline: 'none',
};

const lightboxNavStyle = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  width: '44px',
  height: '44px',
  borderRadius: '50%',
  border: '1px solid rgba(230, 198, 124, 0.35)',
  background: 'rgba(11, 22, 48, 0.8)',
  color: '#fae3a2',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 5,
};

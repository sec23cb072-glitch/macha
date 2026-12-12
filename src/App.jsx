import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StarfieldCanvas from './components/StarfieldCanvas';
import ConfettiBurst from './components/ConfettiBurst';
import LandingCurtain from './components/LandingCurtain';
import NavigationDots from './components/NavigationDots';
import HappyBirthdaySection from './components/HappyBirthdaySection';
import WhySpecialSection from './components/WhySpecialSection';
import MemoryLaneSection from './components/MemoryLaneSection';
import SecretLetterSection from './components/SecretLetterSection';
import FriendshipPromiseSection from './components/FriendshipPromiseSection';
import SpecialSurpriseSection from './components/SpecialSurpriseSection';
import FinalScreenSection from './components/FinalScreenSection';
import MusicPlayer from './components/MusicPlayer';
import {
  loadPrefs,
  savePrefs,
  loadCustomAudio,
  saveCustomAudio,
  clearCustomAudio,
} from './utils/storage';
import { musicEngine } from './utils/ambientAudio';

export default function App() {
  const [initialPrefs] = useState(() => loadPrefs());

  const [hasEntered, setHasEntered] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(initialPrefs.musicVolume);
  const [customTrackName, setCustomTrackName] = useState(initialPrefs.customTrackName);
  const [letterOpened, setLetterOpened] = useState(initialPrefs.letterOpened);
  const [promiseSealed, setPromiseSealed] = useState(initialPrefs.promiseSealed);
  const [galleryEditMode, setGalleryEditMode] = useState(initialPrefs.galleryEditMode);

  useEffect(() => {
    musicEngine.setVolume(initialPrefs.musicVolume);
    loadCustomAudio().then((record) => {
      if (record?.dataUrl) {
        musicEngine.setCustomTrack(record.dataUrl);
        setCustomTrackName(record.fileName || 'Custom Track');
      }
    });
    return () => {
      musicEngine.stop();
    };
  }, [initialPrefs.musicVolume]);

  const triggerConfetti = () => {
    setConfettiKey((prev) => prev + 1);
  };

  const handleOpenSurprise = async () => {
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setTimeout(() => {
      triggerConfetti();
    }, 320);

    try {
      await musicEngine.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = async () => {
    if (isPlaying) {
      musicEngine.pause();
      setIsPlaying(false);
    } else {
      try {
        await musicEngine.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleVolumeChange = (nextVol) => {
    setVolume(nextVol);
    musicEngine.setVolume(nextVol);
    savePrefs({ musicVolume: nextVol });
  };

  const handleUploadTrack = async (fileName, dataUrl) => {
    await saveCustomAudio(fileName, dataUrl);
    musicEngine.setCustomTrack(dataUrl);
    setCustomTrackName(fileName);
    try {
      await musicEngine.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleResetTrack = async () => {
    await clearCustomAudio();
    musicEngine.setCustomTrack(null);
    setCustomTrackName('');
    if (isPlaying) {
      try {
        await musicEngine.play();
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleToggleLetter = (nextOpen) => {
    setLetterOpened(nextOpen);
    savePrefs({ letterOpened: nextOpen });
  };

  const handleSealPromise = () => {
    setPromiseSealed(true);
    savePrefs({ promiseSealed: true });
    triggerConfetti();
  };

  const handleToggleGalleryEdit = () => {
    setGalleryEditMode((prev) => {
      const next = !prev;
      savePrefs({ galleryEditMode: next });
      return next;
    });
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setHasEntered(false);
  };

  return (
    <div className="universe-shell">
      <div className="nebula-backdrop" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
      <StarfieldCanvas intensity={hasEntered ? 1 : 1.25} />
      <ConfettiBurst triggerKey={confettiKey} />

      <AnimatePresence mode="wait">
        {!hasEntered && <LandingCurtain onOpenSurprise={handleOpenSurprise} />}
      </AnimatePresence>

      {hasEntered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <NavigationDots />

          <main>
            <HappyBirthdaySection onCelebrateMore={triggerConfetti} />

            <div className="constellation-divider" />
            <WhySpecialSection />

            <div className="constellation-divider" />
            <MemoryLaneSection
              editMode={galleryEditMode}
              onToggleEditMode={handleToggleGalleryEdit}
            />

            <div className="constellation-divider" />
            <SecretLetterSection isOpen={letterOpened} onToggleOpen={handleToggleLetter} />

            <div className="constellation-divider" />
            <FriendshipPromiseSection
              isSealed={promiseSealed}
              onSealPromise={handleSealPromise}
            />

            <div className="constellation-divider" />
            <SpecialSurpriseSection onRevealSurprise={triggerConfetti} />

            <div className="constellation-divider" />
            <FinalScreenSection
              onCelebrate={triggerConfetti}
              onReplayIntro={handleReplayIntro}
            />
          </main>
        </motion.div>
      )}

      <MusicPlayer
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        volume={volume}
        onVolumeChange={handleVolumeChange}
        customTrackName={customTrackName}
        onUploadTrack={handleUploadTrack}
        onResetTrack={handleResetTrack}
      />
    </div>
  );
}

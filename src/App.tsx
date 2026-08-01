import { useState, useEffect } from 'react';
import { CHAPTERS } from './data/chapters';
import { LoadingScreen } from './components/LoadingScreen';
import { StorybookCover } from './components/StorybookCover';
import { StorybookPages } from './components/StorybookPages';
import { Navigation } from './components/Navigation';
import { FriendshipQuiz } from './components/FriendshipQuiz';
import { PolaroidGallery } from './components/PolaroidGallery';
import { CertificateGenerator } from './components/CertificateGenerator';
import { AudioPlayer } from './components/AudioPlayer';
import { PresentationControls } from './components/PresentationControls';
import { Footer } from './components/Footer';

export function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [yourName, setYourName] = useState('Fenil');
  const [friendName, setFriendName] = useState('Rahul');
  const [currentChapterId, setCurrentChapterId] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false); // AUTO-SCROLL OFF BY DEFAULT AS REQUESTED!
  const [timerProgress, setTimerProgress] = useState(0);

  // Automated presentation slideshow loop (when user turns auto-play ON manually)
  useEffect(() => {
    if (!isBookOpen || !isAutoPlaying) return;

    const SLIDE_DURATION_MS = 7000;
    const UPDATE_INTERVAL_MS = 100;
    const step = (UPDATE_INTERVAL_MS / SLIDE_DURATION_MS) * 100;

    const interval = setInterval(() => {
      setTimerProgress((prev) => {
        if (prev >= 100) {
          setCurrentChapterId((curr) => {
            const next = curr >= CHAPTERS.length ? 1 : curr + 1;
            const el = document.getElementById(`chapter-${next}`);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
            return next;
          });
          return 0;
        }
        return prev + step;
      });
    }, UPDATE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isBookOpen, isAutoPlaying, currentChapterId]);

  // Keyboard navigation shortcuts (ArrowRight, ArrowLeft, Space)
  useEffect(() => {
    if (!isBookOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        handlePrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsAutoPlaying((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBookOpen, currentChapterId]);

  // Track active chapter based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      CHAPTERS.forEach((ch) => {
        const element = document.getElementById(`chapter-${ch.chapterNumber}`);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setCurrentChapterId(ch.chapterNumber);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectChapter = (chId: number) => {
    setTimerProgress(0);
    setCurrentChapterId(chId);
    const el = document.getElementById(`chapter-${chId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNext = () => {
    setTimerProgress(0);
    const next = currentChapterId >= CHAPTERS.length ? 1 : currentChapterId + 1;
    setCurrentChapterId(next);
    const el = document.getElementById(`chapter-${next}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrev = () => {
    setTimerProgress(0);
    const prev = currentChapterId <= 1 ? CHAPTERS.length : currentChapterId - 1;
    setCurrentChapterId(prev);
    const el = document.getElementById(`chapter-${prev}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white font-sans antialiased overflow-x-hidden select-none">
      
      {/* Loading Screen Overlay */}
      {!hasStarted && (
        <LoadingScreen
          yourName={yourName}
          setYourName={setYourName}
          friendName={friendName}
          setFriendName={setFriendName}
          onStart={() => setHasStarted(true)}
        />
      )}

      {/* 3D Storybook Cover Interface */}
      {hasStarted && !isBookOpen && (
        <StorybookCover
          onOpenBook={() => setIsBookOpen(true)}
          yourName={yourName}
          friendName={friendName}
        />
      )}

      {/* Main Single Storybook Pages Experience */}
      {isBookOpen && (
        <>
          {/* Floating Header Navigation */}
          <Navigation
            yourName={yourName}
            setYourName={setYourName}
            friendName={friendName}
            setFriendName={setFriendName}
            currentChapterId={currentChapterId}
          />

          {/* Floating Audio Controller for "Die With A Smile" */}
          <AudioPlayer autoPlay={true} />

          {/* Storybook Presentation Controls */}
          <PresentationControls
            isPlaying={isAutoPlaying}
            onTogglePlay={() => setIsAutoPlaying(!isAutoPlaying)}
            onPrev={handlePrev}
            onNext={handleNext}
            onSelectChapter={handleSelectChapter}
            currentChapterId={currentChapterId}
            totalChapters={CHAPTERS.length}
            progressPercent={timerProgress}
          />

          {/* Single Open Storybook Layout with 14 Sequential Pages */}
          <main className="pb-28">
            <StorybookPages
              yourName={yourName}
              friendName={friendName}
            />

            {/* Interactive Friendship Compatibility Quiz */}
            <FriendshipQuiz
              yourName={yourName}
              friendName={friendName}
            />

            {/* Interactive Memory Polaroid Gallery with Custom Real Photo Upload */}
            <PolaroidGallery
              yourName={yourName}
              friendName={friendName}
            />

            {/* Personalized Friendship Certificate Generator with Theme Selector */}
            <CertificateGenerator
              yourName={yourName}
              friendName={friendName}
            />
          </main>

          {/* Footer with Fenil Limbachiya Credits & ₹20,000 Custom Website Order Banner */}
          <Footer />
        </>
      )}

    </div>
  );
}

export default App;

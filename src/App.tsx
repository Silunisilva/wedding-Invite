import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {EnvelopeGate} from './components/EnvelopeGate';
import {HeroSection} from './components/HeroSection';
import {SaveTheDateCalendarSection} from './components/SaveTheDateCalendarSection';
import {StoryGallerySection} from './components/StoryGallerySection';
import {EventTimelineSection} from './components/EventTimelineSection';
import {RsvpSection} from './components/RsvpSection';
import {Footer} from './components/Footer';
import {AudioController} from './components/AudioController';
import {audioEngine} from './utils/audioEngine';

export default function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const handleStartMusic = () => {
    setIsMusicPlaying(true);
    void audioEngine.start();
  };

  const handleToggleMusic = () => {
    setIsMusicPlaying((prev) => {
      const next = !prev;
      audioEngine.setMuted(!next);
      return next;
    });
  };

  const handleReplayEnvelope = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
    setEnvelopeOpened(false);
  };

  return (
    <div className="min-h-screen bg-[#EEE4DA] text-[#4D0E13]">
      <AnimatePresence mode="wait">
        {!envelopeOpened ? (
          <EnvelopeGate
            key="envelope-screen"
            onTriggerMusic={handleStartMusic}
            onComplete={() => setEnvelopeOpened(true)}
          />
        ) : (
          <motion.div
            key="invitation-experience"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.7, ease: [0.22, 1, 0.36, 1]}}
            className="relative"
          >
            <main>
              <HeroSection />
              <SaveTheDateCalendarSection />
              <StoryGallerySection />
              <EventTimelineSection />
              <RsvpSection />
            </main>
            <Footer onReplayEnvelope={handleReplayEnvelope} />
          </motion.div>
        )}
      </AnimatePresence>

      {envelopeOpened && (
        <AudioController
          isPlaying={isMusicPlaying}
          onToggle={handleToggleMusic}
        />
      )}
    </div>
  );
}

import React from 'react';
import {motion} from 'motion/react';
import {Volume2, VolumeX} from 'lucide-react';

interface AudioControllerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioController: React.FC<AudioControllerProps> = ({
  isPlaying,
  onToggle,
}) => {
  return (
    <motion.div
      initial={{opacity: 0, y: 16}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
      className="fixed bottom-5 right-5 z-40"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        aria-pressed={isPlaying}
        className="flex items-center gap-2.5 h-11 px-4 rounded-full bg-[#EEE4DA]/95 text-[#4D0E13] border border-[#C8A49F] backdrop-blur-md shadow-[0_12px_28px_-6px_rgba(77,14,19,0.22)] hover:bg-[#D8C4AC] hover:text-[#4D0E13] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F] whitespace-nowrap shrink-0"
      >
        {isPlaying ? (
          <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
        ) : (
          <VolumeX className="w-4 h-4 opacity-70 shrink-0" aria-hidden="true" />
        )}

        <span
          aria-hidden="true"
          className="flex items-end gap-[3px] h-3.5 w-5 justify-center"
        >
          {[0.55, 1, 0.7, 0.9].map((maxScale, idx) => (
            <motion.span
              key={idx}
              animate={
                isPlaying
                  ? {
                      scaleY: [0.3, maxScale, 0.35],
                    }
                  : {scaleY: 0.25}
              }
              transition={
                isPlaying
                  ? {
                      duration: 0.9 + idx * 0.14,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                      delay: idx * 0.12,
                    }
                  : {duration: 0.2}
              }
              style={{transformOrigin: 'bottom'}}
              className="w-[2px] h-3.5 rounded-full bg-current"
            />
          ))}
        </span>

        <span className="text-xs font-medium tracking-[0.12em] uppercase">
          {isPlaying ? 'Sound' : 'Muted'}
        </span>
      </button>
    </motion.div>
  );
};

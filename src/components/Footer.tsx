import React from 'react';
import {motion} from 'motion/react';
import {COUPLE} from '../data/weddingData';
import {BotanicalOrnament} from './BotanicalOrnament';

interface FooterProps {
  onReplayEnvelope: () => void;
}

export const Footer: React.FC<FooterProps> = ({onReplayEnvelope}) => {
  return (
    <footer className="relative overflow-hidden taupe-surface text-[#4D0E13] pt-14 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-8 border-t border-[#D8C4AC]">
      {/* Subtle Layered Creme, Sand & Dusty Pink Ribbon Wave Accent at Bottom */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 sm:h-16"
      >
        <path
          d="M0,45 C320,88 640,8 980,46 C1180,68 1330,54 1440,36 L1440,90 L0,90 Z"
          fill="#EEE4DA"
          fillOpacity="0.45"
        />
        <path
          d="M0,62 C420,26 860,92 1440,52 L1440,90 L0,90 Z"
          fill="#C8A49F"
          fillOpacity="0.38"
        />
        <path
          d="M0,48 C360,12 820,86 1440,38"
          fill="none"
          stroke="#C8A49F"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
      </svg>

      <motion.div
        initial={{opacity: 0, y: 36, scale: 0.96}}
        whileInView={{opacity: 1, y: 0, scale: 1}}
        viewport={{once: false, amount: 0.25}}
        transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
        className="relative z-10 max-w-[1200px] mx-auto flex flex-col items-center text-center"
      >
        <BotanicalOrnament
          variant="crown"
          className="w-16 text-[#4D0E13]/80 mb-2"
        />

        <p className="font-serif text-3xl sm:text-4xl font-medium tracking-[0.14em] text-[#4D0E13]">
          {COUPLE.monogram}
        </p>

        <BotanicalOrnament
          variant="divider"
          className="w-40 mt-4 text-[#4D0E13]/65"
        />

        <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#4D0E13]/85">
          {COUPLE.dateShort} · {COUPLE.venueSummary} · {COUPLE.city}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.16em] text-[#4D0E13]">
          <a
            href="#invitation"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="hover:text-[#6E2B30] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Back to Top
          </a>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={onReplayEnvelope}
            className="hover:text-[#6E2B30] hover:underline underline-offset-4 transition-colors cursor-pointer uppercase tracking-[0.16em] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D0E13] rounded-sm"
          >
            Replay Envelope
          </button>
        </div>
      </motion.div>
    </footer>
  );
};

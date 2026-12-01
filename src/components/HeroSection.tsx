import React, {useEffect, useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {MapPin} from 'lucide-react';
import {COUPLE} from '../data/weddingData';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): CountdownState {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {days, hours, minutes, seconds};
}

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() =>
    calculateTimeLeft(COUPLE.targetIso),
  );
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(COUPLE.targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdownUnits = [
    {label: 'Days', value: String(timeLeft.days).padStart(2, '0')},
    {label: 'Hours', value: String(timeLeft.hours).padStart(2, '0')},
    {label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0')},
    {label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0')},
  ];

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {stiffness: 90, damping: 24});
  const bgY = useTransform(smoothScroll, [0, 1], ['0%', '10%']);
  const portraitY = useTransform(smoothScroll, [0, 1], [0, 20]);
  const copyY = useTransform(smoothScroll, [0, 1], [0, -16]);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className="relative min-h-screen w-full overflow-hidden bg-[#EEE4DA] text-[#4D0E13] border-b border-[#D8C4AC] flex items-center"
    >
      {/* 1. Ambient Hero Background Video (hero.mp4) */}
      <motion.div
        style={{y: bgY}}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        {!videoFailed && (
          <video
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center scale-[1.04]"
          >
            <source src={COUPLE.heroVideoUrl} type="video/mp4" />
          </video>
        )}
        {/* Creme, Sand & Dusty Pink Atmospheric Veil Over Video */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#EEE4DA]/92 via-[#EEE4DA]/78 to-[#EEE4DA]/64" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(216,196,172,0.28)_0%,rgba(200,164,159,0.14)_56%,transparent_100%)]" />
      </motion.div>

      {/* Subtle Fine Cotton Paper Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 cotton-paper-grain opacity-80"
      />

      {/* Soft Sunlight Botanical Leaf Shadow in Top-Left Corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 420"
        className="pointer-events-none select-none absolute -top-10 -left-10 z-10 w-[240px] sm:w-[340px] lg:w-[410px] h-auto text-[#4D0E13] opacity-[0.09] blur-[8px]"
      >
        <g fill="currentColor">
          <path d="M12 -8 C78 44, 152 108, 250 185 C150 118, 72 56, 2 10 Z" />
          <ellipse cx="78" cy="36" rx="46" ry="15" transform="rotate(-18 78 36)" />
          <ellipse cx="144" cy="64" rx="50" ry="16" transform="rotate(-32 144 64)" />
          <ellipse cx="46" cy="94" rx="48" ry="15" transform="rotate(34 46 94)" />
          <ellipse cx="118" cy="128" rx="54" ry="17" transform="rotate(18 118 128)" />
          <ellipse cx="192" cy="112" rx="46" ry="14" transform="rotate(-24 192 112)" />
          <ellipse cx="168" cy="172" rx="52" ry="15" transform="rotate(28 168 172)" />
          <ellipse cx="238" cy="162" rx="44" ry="13" transform="rotate(-12 238 162)" />
          <ellipse cx="96" cy="196" rx="46" ry="14" transform="rotate(42 96 196)" />
        </g>
      </svg>

      {/* 2. Aligned Editorial Grid: Curved Arch Card (Left) + Transparent Blended Couple Portrait (Right) */}
      <div className="relative z-20 w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
        {/* Left Column: Larger, High-Visibility Curved Arch Invitation Card */}
        <motion.div
          style={{y: copyY}}
          className="order-2 lg:order-1 lg:col-span-6 flex items-center justify-center will-change-transform"
        >
          <motion.div
            initial={{opacity: 0, y: 24, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
            className="relative w-full max-w-[550px] bg-[#EEE4DA]/97 backdrop-blur-md border border-[#D8C4AC] rounded-t-[260px] sm:rounded-t-[300px] rounded-b-[4px] px-7 pt-14 pb-9 sm:px-12 sm:pt-16 sm:pb-11 shadow-[0_28px_70px_-18px_rgba(77,14,19,0.18)] overflow-hidden flex flex-col items-center text-center"
          >
            {/* Delicate Inner Dusty Pink Curved Arch Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3.5 rounded-t-[248px] sm:rounded-t-[288px] rounded-b-[2px] border border-[#C8A49F]/85"
            />

            <div className="relative z-10 w-full flex flex-col items-center">
              {/* Diagonal Split Monogram: H / C */}
              <div
                aria-label="Hansi and Chamith monogram"
                className="relative w-44 h-30 sm:w-52 sm:h-36 select-none"
              >
                <span className="absolute left-3 top-0 font-serif font-normal text-[4.75rem] sm:text-[5.75rem] leading-none text-[#4D0E13]">
                  H
                </span>
                <svg
                  viewBox="0 0 120 120"
                  className="absolute inset-0 m-auto w-28 h-28 sm:w-32 sm:h-32 text-[#C8A49F]"
                  aria-hidden="true"
                >
                  <line
                    x1="92"
                    y1="14"
                    x2="28"
                    y2="106"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                <span className="absolute right-3 bottom-0 font-serif font-normal text-[4.75rem] sm:text-[5.75rem] leading-none text-[#4D0E13]">
                  C
                </span>
              </div>

              {/* Couple Names & Poetic Script Lead-in */}
              <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.34em] font-semibold text-[#4D0E13]">
                {COUPLE.bride.toUpperCase()} &amp; {COUPLE.groom.toUpperCase()}
              </p>
              <p className="mt-1.5 font-script text-[2.25rem] sm:text-[2.7rem] leading-tight text-[#4D0E13]">
                Together for a lifetime
              </p>

              {/* Delicate Hand-Drawn Heart Accent */}
              <svg
                viewBox="0 0 32 30"
                className="w-5 h-5 sm:w-6 sm:h-6 my-3 text-[#4D0E13]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 26.5C15.5 26 4.2 17.5 3.6 10.4C3.1 5.6 7.1 2.8 11.1 3.7C13.6 4.3 15.2 6.2 16 8C16.8 6.2 18.6 4.3 21.1 3.7C25.1 2.8 28.9 5.6 28.4 10.4C27.8 17.5 16.5 26 16 26.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Invitation Sentence */}
              <p className="max-w-[400px] text-sm sm:text-base leading-relaxed font-serif font-medium text-[#4D0E13]">
                Together with our families, we joyfully invite you to celebrate
                the beginning of our forever.
              </p>

              {/* Hairline-Framed 2-Column Date & Time Lockup */}
              <div className="mt-6 w-full max-w-[390px] border-t border-b border-[#C8A49F] py-4 grid grid-cols-2 divide-x divide-[#C8A49F]">
                <div className="px-4 flex flex-col items-center">
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.26em] font-semibold text-[#4D0E13]/85">
                    January
                  </span>
                  <span className="mt-1 font-serif text-4xl sm:text-[2.75rem] leading-none font-semibold text-[#4D0E13]">
                    16
                  </span>
                  <span className="mt-1.5 text-[11px] sm:text-xs tracking-[0.26em] font-semibold text-[#4D0E13]/85">
                    2027
                  </span>
                </div>
                <div className="px-4 flex flex-col items-center">
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.26em] font-semibold text-[#4D0E13]/85">
                    Saturday
                  </span>
                  <span className="mt-1 font-serif text-4xl sm:text-[2.75rem] leading-none font-semibold text-[#4D0E13] tabular-nums">
                    08.30
                  </span>
                  <span className="mt-1.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-[#4D0E13]/85">
                    A.M. · Poruwa
                  </span>
                </div>
              </div>

              {/* Script Sign-off With Dusty Pink Underline */}
              <div className="mt-5 flex flex-col items-center">
                <p className="font-script text-[2.1rem] sm:text-[2.45rem] leading-none text-[#4D0E13]">
                  You are invited
                </p>
                <span
                  aria-hidden="true"
                  className="mt-1.5 w-28 h-[1.5px] bg-[#C8A49F]"
                />
              </div>

              {/* Venue Pin & Location */}
              <div className="mt-5 flex flex-col items-center">
                <MapPin
                  className="w-4 h-4 sm:w-5 sm:h-5 text-[#4D0E13]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <p className="mt-1.5 text-xs sm:text-sm uppercase tracking-[0.24em] font-semibold text-[#4D0E13]">
                  Paradise Inn Bolgoda
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs uppercase tracking-[0.24em] font-medium text-[#4D0E13]/85">
                  {COUPLE.city}
                </p>
              </div>

              {/* Compact Live Ticking Countdown */}
              <div
                aria-label="Live countdown to wedding day"
                className="mt-6 w-full max-w-[390px] rounded-[2px] border border-[#D8C4AC] bg-[#F7F1EB]/88 px-3 py-3"
              >
                <div className="grid grid-cols-4 divide-x divide-[#D8C4AC]">
                  {countdownUnits.map((unit) => (
                    <div
                      key={unit.label}
                      className="px-2 flex flex-col items-center"
                    >
                      <div className="relative h-8 flex items-center justify-center overflow-hidden">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={unit.value}
                            initial={{y: 8, opacity: 0}}
                            animate={{y: 0, opacity: 1}}
                            exit={{y: -8, opacity: 0}}
                            transition={{duration: 0.25, ease: [0.22, 1, 0.36, 1]}}
                            className="font-serif text-xl sm:text-2xl font-semibold text-[#4D0E13] tabular-nums tracking-tight"
                          >
                            {unit.value}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-medium text-[#4D0E13]/85">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Alpha-Transparent Couple Portrait Aligned Centrally With Arch Card */}
        <motion.div
          style={{y: portraitY}}
          initial={{opacity: 0, scale: 0.97}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 1.0, delay: 0.08, ease: [0.22, 1, 0.36, 1]}}
          className="order-1 lg:order-2 lg:col-span-6 flex items-center justify-center will-change-transform"
        >
          <div className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[640px] flex items-center justify-center">
            <img
              src={COUPLE.heroPoster}
              alt={`${COUPLE.bride} and ${COUPLE.groom} wedding portrait illustration`}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[50vh] sm:max-h-[58vh] lg:max-h-[88vh] object-contain object-center select-none drop-shadow-[0_14px_28px_rgba(77,14,19,0.08)] [mask-image:radial-gradient(ellipse_90%_90%_at_50%_46%,black_74%,transparent_100%)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

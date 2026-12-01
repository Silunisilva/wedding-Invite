import React, {useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {COUPLE} from '../data/weddingData';

interface EnvelopeGateProps {
  onTriggerMusic: () => void;
  onComplete: () => void;
}

export const EnvelopeGate: React.FC<EnvelopeGateProps> = ({
  onTriggerMusic,
  onComplete,
}) => {
  const [stage, setStage] = useState<'sealed' | 'unsealing' | 'opening' | 'rising'>(
    'sealed',
  );
  const stageRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, {stiffness: 110, damping: 22});
  const smoothY = useSpring(pointerY, {stiffness: 110, damping: 22});

  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const shadowOffsetX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const shadowOffsetY = useTransform(smoothY, [-0.5, 0.5], [26, 16]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stage !== 'sealed' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    pointerX.set(0);
    pointerY.set(0);
    onTriggerMusic();

    // 1. Wax seal gently releases first
    setStage('unsealing');

    // 2. Smooth 3D top flap unfolds upward
    window.setTimeout(() => {
      setStage('opening');
    }, 240);

    // 3. After flap has cleared past 90deg and opened, card glides smoothly upward out of pocket
    window.setTimeout(() => {
      setStage('rising');
    }, 980);

    // 4. Transition smoothly into main invitation
    window.setTimeout(() => {
      onComplete();
    }, 1920);
  };

  const isSealDetached = stage !== 'sealed';
  const isFlapOpening = stage === 'opening' || stage === 'rising';
  const isCardRising = stage === 'rising';

  return (
    <motion.div
      key="envelope-gate"
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{opacity: 1}}
      exit={{opacity: 0, transition: {duration: 0.85, ease: [0.22, 1, 0.36, 1]}}}
      className="relative min-h-screen w-full overflow-hidden bg-[#E2D6C7] flex flex-col items-center justify-center px-4 py-10 sm:px-8"
    >
      {/* Ambient Softly Blurred Backdrop for Wide Viewports */}
      <img
        src={COUPLE.envelopeBackdrop}
        alt=""
        referrerPolicy="no-referrer"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-80 pointer-events-none select-none"
      />

      {/* Centered Organic Floral Cutout Frame (1.webp) Aligned Behind the Envelope */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <img
          src={COUPLE.envelopeBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full sm:w-auto sm:max-w-[min(100%,860px)] object-cover sm:object-contain object-center sm:[mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)]"
        />
      </div>

      {/* Editorial Title Above Envelope */}
      <motion.div
        initial={{opacity: 0, y: 14}}
        animate={{opacity: isCardRising ? 0 : 1, y: isCardRising ? -18 : 0}}
        transition={{duration: 0.75, ease: [0.22, 1, 0.36, 1]}}
        className="relative z-10 mb-6 sm:mb-8 text-center flex flex-col items-center"
      >
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#6E2B30] font-medium">
          A Love Letter to Forever
        </p>
        <h1
          className="mt-1.5 font-serif italic font-normal text-[#4D0E13] tracking-[0.03em] leading-tight"
          style={{fontSize: 'clamp(2.5rem, 5.2vw, 3.9rem)'}}
        >
          {COUPLE.bride} &amp; {COUPLE.groom}
        </h1>
      </motion.div>

      {/* Physical 3D Warm Cream-Ivory Cotton Envelope With Realistic Multi-Stage Opening */}
      <motion.div
        initial={{opacity: 0, y: 24, scale: 0.96}}
        animate={{
          scale: isCardRising ? 1.03 : 1,
          y: isCardRising ? 68 : 0,
          opacity: isCardRising ? 0 : 1,
        }}
        transition={{
          duration: isCardRising ? 0.95 : 0.85,
          delay: isCardRising ? 0.18 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 w-full max-w-[500px]"
        style={{perspective: '2000px'}}
      >
        <motion.div
          style={{
            rotateX: stage === 'sealed' ? tiltRotateX : 0,
            rotateY: stage === 'sealed' ? tiltRotateY : 0,
            transformStyle: 'preserve-3d',
          }}
          transition={{duration: 0.5, ease: [0.22, 1, 0.36, 1]}}
          className="relative mx-auto w-full aspect-[1.48/1]"
        >
          {/* Natural Soft Drop Shadow */}
          <motion.div
            aria-hidden="true"
            style={{x: shadowOffsetX, y: shadowOffsetY}}
            animate={{
              opacity: isCardRising ? 0.08 : 0.24,
              scale: isCardRising ? 0.94 : 1,
            }}
            transition={{duration: 0.7}}
            className="absolute inset-x-5 -bottom-4 h-10 rounded-full bg-[#4E3524] blur-xl pointer-events-none"
          />

          {/* 1. Envelope Back Pocket & Soft Buttercream Paper Base (Z = 0px) */}
          <div
            className="absolute inset-0 rounded-[2px] bg-[#F2EADA] border border-[#DDD3BE] shadow-[0_24px_48px_-14px_rgba(78,53,36,0.28),0_2px_6px_rgba(78,53,36,0.1)] overflow-hidden z-0"
            style={{transform: 'translateZ(0px)'}}
          >
            <div className="absolute inset-x-3 top-2 bottom-1/3 rounded-t-[2px] bg-[#EAE0CC] border border-[#D8CCB6]" />
            {/* Inner pocket ambient shadow that softly lifts as flap opens */}
            <motion.div
              aria-hidden="true"
              animate={{opacity: isFlapOpening ? 0.08 : 0.22}}
              transition={{duration: 0.75, ease: 'easeOut'}}
              className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#6E5942]/30 to-transparent pointer-events-none"
            />
          </div>

          {/* 2. Ivory Invitation Card Inside Pocket (Z = 6px) */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{transform: 'translateZ(6px)', transformStyle: 'preserve-3d'}}
          >
            <motion.div
              initial={{y: 12, scale: 0.96}}
              animate={
                isCardRising
                  ? {y: -210, scale: 1.08}
                  : isFlapOpening
                    ? {y: -18, scale: 0.985}
                    : {y: 12, scale: 0.96}
              }
              transition={{
                duration: isCardRising ? 0.92 : 0.72,
                delay: isFlapOpening && !isCardRising ? 0.34 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-x-4 sm:inset-x-7 top-4 bottom-4 bg-[#FAF6EE] cotton-paper-grain rounded-[2px] border border-[#DDD2BE] shadow-[0_14px_34px_rgba(78,53,36,0.2)] flex flex-col items-center justify-start pt-5 sm:pt-7 px-5 text-center"
            >
              <div className="w-full h-full border border-[#C8A49F] flex flex-col items-center justify-start pt-4 sm:pt-6 px-4 relative bg-[#EEE4DA]/65">
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#6E2B30]">
                  {COUPLE.dateDisplay}
                </span>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold tracking-[0.08em] text-[#4D0E13]">
                  {COUPLE.bride.toUpperCase()} &amp; {COUPLE.groom.toUpperCase()}
                </h2>
                <div className="mt-2.5 w-20 h-[1px] bg-[#C8A49F]" />
                <p className="mt-2.5 text-xs sm:text-sm font-serif italic text-[#6E2B30]">
                  {COUPLE.venueSummary}
                </p>
              </div>
            </motion.div>
          </div>

          {/* 3. Front Smooth Curved-Flap Envelope Pocket (Z = 12px) */}
          <div
            className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-[2px]"
            style={{transform: 'translateZ(12px)'}}
          >
            <svg
              viewBox="0 0 640 432"
              preserveAspectRatio="none"
              className="w-full h-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="envLeftFlap" x1="0%" y1="0%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#EFE7D6" />
                  <stop offset="70%" stopColor="#F5EFE0" />
                  <stop offset="100%" stopColor="#E6DCC7" />
                </linearGradient>
                <linearGradient id="envRightFlap" x1="100%" y1="0%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#EFE7D6" />
                  <stop offset="70%" stopColor="#F4EEDF" />
                  <stop offset="100%" stopColor="#E5DBC6" />
                </linearGradient>
                <linearGradient id="envBottomFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#F9F4E8" />
                  <stop offset="48%" stopColor="#F3ECDC" />
                  <stop offset="100%" stopColor="#EAE1CE" />
                </linearGradient>
                <filter id="bottomFlapShadow" x="-5%" y="-10%" width="110%" height="120%">
                  <feDropShadow dx="0" dy="-2" stdDeviation="4" floodColor="#6E5942" floodOpacity="0.14" />
                </filter>
              </defs>

              <path
                d="M0 0 C18 44 260 202 320 230 C255 272 22 400 0 432 Z"
                fill="url(#envLeftFlap)"
                stroke="#D8CEB9"
                strokeWidth="0.9"
              />

              <path
                d="M640 0 C622 44 380 202 320 230 C385 272 618 400 640 432 Z"
                fill="url(#envRightFlap)"
                stroke="#D8CEB9"
                strokeWidth="0.9"
              />

              <path
                d="M0 432 C34 395 235 230 296 205 C312 199 328 199 344 205 C405 230 606 395 640 432 Z"
                fill="url(#envBottomFlap)"
                stroke="#D7CCB6"
                strokeWidth="1"
                filter="url(#bottomFlapShadow)"
              />
            </svg>
          </div>

          {/* 4. Top Smooth Rounded-Tip Flap: stays Z = 16px while unfolding forward (0 -> -90deg),
                 then transitions smoothly behind the rising card once unfolded */}
          <motion.div
            animate={{
              zIndex: isCardRising ? 4 : isFlapOpening ? 8 : 30,
            }}
            transition={{
              zIndex: {delay: isFlapOpening && !isCardRising ? 0.44 : 0},
            }}
            className="absolute inset-x-0 top-0 h-[59%] pointer-events-none"
            style={{
              transform: isCardRising ? 'translateZ(2px)' : 'translateZ(16px)',
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              initial={{rotateX: 0}}
              animate={{
                rotateX: isFlapOpening ? -178 : stage === 'unsealing' ? -6 : 0,
              }}
              transition={{
                duration: isFlapOpening ? 0.92 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full h-full"
            >
              {/* Outer Smooth Buttercream-Ivory Flap Face */}
              <div
                className="absolute inset-0 drop-shadow-[0_6px_12px_rgba(78,53,36,0.16)]"
                style={{backfaceVisibility: 'hidden'}}
              >
                <svg
                  viewBox="0 0 640 255"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="envTopFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#F5EFE0" />
                      <stop offset="68%" stopColor="#F8F3E6" />
                      <stop offset="100%" stopColor="#EFE7D5" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 0 H640 C634 32 612 52 574 78 L346 234 C328 246 312 246 294 234 L66 78 C28 52 6 32 0 0 Z"
                    fill="url(#envTopFlap)"
                    stroke="#D6CBB4"
                    strokeWidth="1.1"
                  />
                </svg>
              </div>

              {/* Inner Ivory Lining Revealed Smoothly as Flap Folds Back */}
              <div
                className="absolute inset-0"
                style={{
                  transform: 'rotateX(180deg)',
                  backfaceVisibility: 'hidden',
                }}
              >
                <svg
                  viewBox="0 0 640 255"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0 H640 C634 32 612 52 574 78 L346 234 C328 246 312 246 294 234 L66 78 C28 52 6 32 0 0 Z"
                    fill="#EAE0CC"
                    stroke="#D6CBB4"
                    strokeWidth="1.1"
                  />
                </svg>
              </div>
            </motion.div>
          </motion.div>

          {/* 5. Metallic Burnished Gold-Bronze Heart Wax Seal (Always Z = 52px, z-50 ON TOP!) */}
          <div
            className="absolute left-1/2 top-[55%] z-50 flex flex-col items-center"
            style={{
              transform: 'translate3d(-50%, -50%, 52px)',
              transformStyle: 'preserve-3d',
            }}
          >
            <AnimatePresence>
              {!isSealDetached && (
                <motion.div
                  initial={{opacity: 0, scale: 0.85}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{
                    opacity: 0,
                    scale: 0.88,
                    y: -14,
                    rotate: -8,
                    transition: {duration: 0.36, ease: [0.22, 1, 0.36, 1]},
                  }}
                  transition={{duration: 0.65, delay: 0.15}}
                >
                  <button
                    type="button"
                    onClick={handleOpen}
                    aria-label="Tap gold heart wax seal to open wedding invitation"
                    className="group relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9C785B] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent cursor-pointer"
                  >
                    <motion.div
                      whileHover={{scale: 1.07}}
                      whileTap={{scale: 0.93}}
                      transition={{type: 'spring', stiffness: 360, damping: 22}}
                      className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center drop-shadow-[0_10px_18px_rgba(62,40,18,0.42)]"
                    >
                      <svg
                        viewBox="0 0 120 120"
                        className="w-full h-full"
                        aria-hidden="true"
                      >
                        <defs>
                          <radialGradient id="goldWaxOuter" cx="34%" cy="28%" r="74%">
                            <stop offset="0%" stopColor="#F0D4A0" />
                            <stop offset="35%" stopColor="#CFA467" />
                            <stop offset="74%" stopColor="#9C6F3B" />
                            <stop offset="100%" stopColor="#63401B" />
                          </radialGradient>
                          <radialGradient id="goldWaxDish" cx="40%" cy="34%" r="68%">
                            <stop offset="0%" stopColor="#E6C388" />
                            <stop offset="65%" stopColor="#BE9254" />
                            <stop offset="100%" stopColor="#855C2D" />
                          </radialGradient>
                          <linearGradient id="heartRelief" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#F5DCAB" />
                            <stop offset="55%" stopColor="#C79B5D" />
                            <stop offset="100%" stopColor="#7C5326" />
                          </linearGradient>
                        </defs>

                        <path
                          d="M60 4C71 4 79 11 89 15C99 19 109 28 112 40C115 51 117 61 114 73C111 85 104 97 93 105C82 113 71 116 59 115C47 114 35 110 25 102C15 94 7 82 6 69C5 56 8 44 13 33C18 22 27 14 38 9C47 5 53 4 60 4Z"
                          fill="url(#goldWaxOuter)"
                          stroke="#5E3C19"
                          strokeWidth="1.2"
                        />

                        <circle
                          cx="60"
                          cy="60"
                          r="40"
                          fill="url(#goldWaxDish)"
                          stroke="#F4DAB0"
                          strokeWidth="1.1"
                          strokeOpacity="0.65"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="38.5"
                          fill="none"
                          stroke="#5A3917"
                          strokeWidth="1.2"
                          strokeOpacity="0.55"
                        />

                        <g transform="translate(60 61)">
                          <path
                            d="M-2 -14 C-11 -26 -28 -22 -27 -6 C-26 9 -8 23 -1 30 C7 22 26 6 27 -10 C28 -24 11 -27 -2 -14 Z"
                            fill="none"
                            stroke="#4B2D10"
                            strokeWidth="6.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M-2 -14 C-11 -26 -28 -22 -27 -6 C-26 9 -8 23 -1 30 C7 22 26 6 27 -10 C28 -24 11 -27 -2 -14 Z"
                            fill="none"
                            stroke="url(#heartRelief)"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M-1 -9 C-7 -17 -19 -14 -18 -4 C-17 6 -5 16 -1 21 C5 15 17 4 18 -7 C19 -16 7 -18 -1 -9 Z"
                            fill="none"
                            stroke="#4B2D10"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M-1 -9 C-7 -17 -19 -14 -18 -4 C-17 6 -5 16 -1 21 C5 15 17 4 18 -7 C19 -16 7 -18 -1 -9 Z"
                            fill="none"
                            stroke="#EAD09E"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      </svg>
                    </motion.div>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>

      {/* Clean Open CTA Below Envelope */}
      <motion.div
        animate={{opacity: isSealDetached ? 0 : 1, y: isSealDetached ? 8 : 0}}
        transition={{duration: 0.3}}
        className="relative z-10 mt-7 sm:mt-9 flex flex-col items-center text-center"
      >
        <button
          type="button"
          onClick={handleOpen}
          className="min-h-[44px] px-6 py-2.5 text-xs sm:text-sm uppercase tracking-[0.26em] font-medium text-[#4D0E13] bg-[#EEE4DA]/90 hover:bg-[#D8C4AC] hover:text-[#4D0E13] border border-[#C8A49F] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F] rounded-[2px] whitespace-nowrap"
        >
          Open the Invitation
        </button>
      </motion.div>
    </motion.div>
  );
};

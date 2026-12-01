import React, {useEffect, useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {
  COUPLE,
  FAMILY_BLESSINGS,
  GALLERY_PHOTOS,
  type GalleryPhoto,
} from '../data/weddingData';
import {BotanicalOrnament} from './BotanicalOrnament';

interface FillRevealPlateProps {
  photo: GalleryPhoto;
  index: number;
  colSpanClass: string;
  aspectClass: string;
  arched?: boolean;
  onSelect: (index: number) => void;
}

const FillRevealPlate: React.FC<FillRevealPlateProps> = ({
  photo,
  index,
  colSpanClass,
  aspectClass,
  arched = false,
  onSelect,
}) => {
  const [imageError, setImageError] = useState(false);
  const figureRef = useRef<HTMLDivElement>(null);

  const {scrollYProgress} = useScroll({
    target: figureRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {stiffness: 100, damping: 24});
  const parallaxY = useTransform(
    smoothProgress,
    [0, 1],
    [photo.parallaxOffset * 1.6, -photo.parallaxOffset * 1.6],
  );

  return (
    <div ref={figureRef} className={`${colSpanClass}`}>
      <motion.figure
        style={{y: parallaxY}}
        className="group flex flex-col will-change-transform"
      >
        <motion.div
          initial={{opacity: 0, y: 56, scale: 0.95}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: false, amount: 0.2, margin: '-40px 0px'}}
          transition={{
            duration: 0.85,
            delay: (index % 3) * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
      {/* Emptied Champagne & Ivory Card Frame */}
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`View ${photo.title} in lightbox`}
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#E6D7C5]/65 border border-[#D8C4AC] ${
          arched ? 'rounded-t-[180px] rounded-b-[4px]' : 'rounded-[3px]'
        } shadow-[0_18px_44px_-22px_rgba(77,14,19,0.18)] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8E5B5D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EEE4DA]`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#E8DACB]"
        >
          <BotanicalOrnament variant="sprig" className="w-16 text-[#8E5B5D] mb-2" />
          <span className="font-serif text-base text-[#4D0E13]">
            {photo.title}
          </span>
        </div>

        {/* Fill-Up Card Reveal Animation */}
        {!imageError && (
          <motion.div
            initial={{clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.65}}
            whileInView={{clipPath: 'inset(0% 0% 0% 0%)', opacity: 1}}
            viewport={{once: false, amount: 0.22}}
            transition={{
              duration: 1.05,
              delay: 0.12 + (index % 3) * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-full h-full"
          >
            <motion.img
              src={photo.src}
              alt={photo.alt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              initial={{scale: 1.1}}
              whileInView={{scale: 1}}
              viewport={{once: false, amount: 0.22}}
              transition={{
                duration: 1.2,
                delay: 0.12 + (index % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        )}

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-2 z-20 border border-[#F7F1EB]/75 ${
            arched ? 'rounded-t-[170px] rounded-b-[2px]' : 'rounded-[2px]'
          }`}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#EEE4DA]/94 via-[#EEE4DA]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
          <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#4D0E13]">
            Inspect Photograph
          </span>
          <span className="text-xs font-serif italic text-[#6E2B30]">
            {photo.figureNumber}
          </span>
        </div>
      </button>

        </motion.div>
      <motion.figcaption
        initial={{opacity: 0, y: 14}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: false, amount: 0.3}}
        transition={{duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1]}}
        className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-[#D8C4AC] pb-3"
      >
        <div>
          <p className="font-serif text-lg sm:text-xl font-medium text-[#4D0E13]">
            {photo.title}
          </p>
          <p className="mt-0.5 text-xs text-[#6E2B30]">
            {photo.figureNumber} · {photo.location}
          </p>
        </div>
      </motion.figcaption>
      </motion.figure>
    </div>
  );
};

export const StoryGallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const spreadRef = useRef<HTMLDivElement>(null);

  const {scrollYProgress: spreadProgress} = useScroll({
    target: spreadRef,
    offset: ['start end', 'end start'],
  });
  const smoothSpread = useSpring(spreadProgress, {stiffness: 90, damping: 22});
  const cardTiltY = useTransform(smoothSpread, [0, 1], [18, -18]);
  const quoteArchY = useTransform(smoothSpread, [0, 1], [14, -14]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  return (
    <section
      id="story"
      className="relative bg-[#EEE4DA] cotton-paper-grain text-[#5E1D22] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#D8C4AC] overflow-hidden"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Balanced Spread: Official Card + Families Tribute */}
        <div
          ref={spreadRef}
          className="mb-24 sm:mb-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
        >
          {/* Left: Arched Official Card Display */}
          <motion.div
            style={{y: cardTiltY}}
            className="lg:col-span-5 flex flex-col items-center justify-center will-change-transform"
          >
            <motion.div
              initial={{opacity: 0, x: -44, y: 36, scale: 0.95}}
              whileInView={{opacity: 1, x: 0, y: 0, scale: 1}}
              viewport={{once: false, amount: 0.2, margin: '-40px 0px'}}
              transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
              className="w-full flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                aria-label="Inspect official printed wedding invitation card"
                className="group relative w-full max-w-[390px] p-3 sm:p-4 bg-[#E6D7C5]/65 border border-[#D8C4AC] rounded-t-[200px] rounded-b-[4px] shadow-[0_24px_56px_-20px_rgba(77,14,19,0.18)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8E5B5D]"
              >
                <div className="relative overflow-hidden rounded-t-[190px] rounded-b-[2px] border border-[#D8C4AC] bg-[#F7F1EB]">
                  <motion.div
                    initial={{clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.65}}
                    whileInView={{clipPath: 'inset(0% 0% 0% 0%)', opacity: 1}}
                    viewport={{once: false, amount: 0.22}}
                    transition={{duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1]}}
                  >
                    <img
                      src={GALLERY_PHOTOS[0].src}
                      alt={GALLERY_PHOTOS[0].alt}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[3/4] object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 py-3 px-4 bg-gradient-to-t from-[#EEE4DA]/94 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                    <span className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#4D0E13]">
                      Tap to Enlarge Official Card
                    </span>
                  </div>
                </div>
              </button>
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#6E2B30]">
                Plate 01 · Official Printed Keepsake
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Families & Blessings Tribute */}
          <motion.div
            initial={{opacity: 0, x: 48, y: 24, scale: 0.97}}
            whileInView={{opacity: 1, x: 0, y: 0, scale: 1}}
            viewport={{once: false, amount: 0.2, margin: '-40px 0px'}}
            transition={{duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1]}}
            className="lg:col-span-7 relative bg-[#F7F1EB] border border-[#D8C4AC] p-8 sm:p-12 flex flex-col justify-center text-center lg:text-left shadow-[0_18px_46px_-26px_rgba(77,14,19,0.14)]"
          >
            <BotanicalOrnament
              variant="corner"
              className="pointer-events-none absolute top-2 right-2 w-20 h-20 rotate-90 text-[#C8A49F]/55"
            />

            <motion.div
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: false, amount: 0.25}}
              transition={{duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1]}}
            >
              <BotanicalOrnament
                variant="crown"
                className="w-16 text-[#8E5B5D] mx-auto lg:mx-0 mb-3"
              />

              <p className="text-xs uppercase tracking-[0.26em] text-[#6E2B30] font-medium">
                {FAMILY_BLESSINGS.lead}
              </p>
            </motion.div>

            <div className="mt-7 space-y-6">
              <motion.div
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: false, amount: 0.25}}
                transition={{duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1]}}
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E2B30] mb-1.5">
                  In Loving Memory Of Bride&apos;s Parents
                </p>
                {FAMILY_BLESSINGS.brideParents.map((parent) => (
                  <p
                    key={parent}
                    className="font-serif text-xl sm:text-2xl text-[#4D0E13]"
                  >
                    {parent}
                  </p>
                ))}
              </motion.div>

              <motion.div
                initial={{opacity: 0, scaleX: 0.5}}
                whileInView={{opacity: 1, scaleX: 1}}
                viewport={{once: false, amount: 0.25}}
                transition={{duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1]}}
                className="flex items-center justify-center lg:justify-start gap-4"
              >
                <span className="h-[1px] w-12 bg-[#D8C4AC]" />
                <span className="text-xs uppercase tracking-[0.24em] font-serif italic text-[#6E2B30]">
                  {FAMILY_BLESSINGS.connector}
                </span>
                <span className="h-[1px] w-12 bg-[#D8C4AC]" />
              </motion.div>

              <motion.div
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: false, amount: 0.25}}
                transition={{duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1]}}
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E2B30] mb-1.5">
                  Groom&apos;s Parents
                </p>
                {FAMILY_BLESSINGS.groomParents.map((parent) => (
                  <p
                    key={parent}
                    className="font-serif text-xl sm:text-2xl text-[#4D0E13]"
                  >
                    {parent}
                  </p>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{scaleX: 0}}
              whileInView={{scaleX: 1}}
              viewport={{once: false, amount: 0.25}}
              transition={{duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1]}}
              style={{transformOrigin: 'left'}}
              className="my-7 border-t border-[#D8C4AC]"
            />

            <motion.p
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: false, amount: 0.25}}
              transition={{duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1]}}
              className="text-sm sm:text-base leading-relaxed text-[#5E1D22]"
            >
              {FAMILY_BLESSINGS.invitationLine}{' '}
              <span className="font-serif italic text-[#4D0E13] font-semibold">
                {COUPLE.bride} &amp; {COUPLE.groom}
              </span>
              .
            </motion.p>
          </motion.div>
        </div>

        {/* Balanced Chapter I Header */}
        <motion.div
          initial={{opacity: 0, y: 44, scale: 0.97}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: false, amount: 0.22, margin: '-40px 0px'}}
          transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#6E2B30] font-medium">
            Chapter I · Curated Portraits
          </p>
          <h2
            className="mt-3 font-serif font-medium leading-[1.08] text-[#4D0E13]"
            style={{fontSize: 'clamp(2.1rem, 4.2vw, 3.4rem)'}}
          >
            Timeless Together &amp; Cherished Moments
          </h2>
          <motion.div
            initial={{scaleX: 0.3, opacity: 0}}
            whileInView={{scaleX: 1, opacity: 1}}
            viewport={{once: false, amount: 0.25}}
            transition={{duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1]}}
            className="mt-4 flex justify-center"
          >
            <BotanicalOrnament variant="divider" className="w-44 text-[#8E5B5D]" />
          </motion.div>
          <p className="mt-4 text-sm sm:text-base leading-[1.75] text-[#5E1D22]">
            Honoring timeless Sri Lankan heritage and quiet elegance, each portrait
            captures the warmth of our families and the anticipation of our celebration
            at the Grand Ballroom in Bolgoda.
          </p>
        </motion.div>

        {/* Balanced 12-Column Composition With Scroll Parallax */}
        <div className="space-y-12 sm:space-y-16">
          {/* Row 1: 7 + 5 = 12 cols */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-end">
            <FillRevealPlate
              photo={GALLERY_PHOTOS[1]}
              index={1}
              colSpanClass="md:col-span-7"
              aspectClass="aspect-[16/10]"
              onSelect={setActiveIndex}
            />
            <FillRevealPlate
              photo={GALLERY_PHOTOS[3]}
              index={3}
              colSpanClass="md:col-span-5"
              aspectClass="aspect-[4/4]"
              arched
              onSelect={setActiveIndex}
            />
          </div>

          {/* Row 2: 4 + 4 + 4 = 12 cols */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-stretch">
            <FillRevealPlate
              photo={GALLERY_PHOTOS[2]}
              index={2}
              colSpanClass="md:col-span-4"
              aspectClass="aspect-[4/5]"
              onSelect={setActiveIndex}
            />

            {/* Center Antique Bronze Quote Arch */}
            <motion.div
              style={{y: quoteArchY}}
              className="md:col-span-4 flex flex-col will-change-transform"
            >
              <motion.div
                initial={{opacity: 0, y: 56, scale: 0.94}}
                whileInView={{opacity: 1, y: 0, scale: 1}}
                viewport={{once: false, amount: 0.2, margin: '-40px 0px'}}
                transition={{duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1]}}
                className="flex flex-col"
              >
                <div className="w-full aspect-[4/5] taupe-surface text-[#4D0E13] border border-[#C8A49F] p-8 sm:p-9 rounded-t-[180px] rounded-b-[4px] flex flex-col justify-between shadow-[0_22px_50px_-20px_rgba(77,14,19,0.16)] relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-t-[170px] rounded-b-[2px] border border-[#EEE4DA]/75"
                  />
                  <div className="relative z-10 flex justify-center pt-5">
                    <BotanicalOrnament
                      variant="crown"
                      className="w-14 text-[#4D0E13]/75"
                    />
                  </div>
                  <blockquote className="relative z-10 my-4 font-serif italic text-2xl sm:text-[1.6rem] leading-snug text-center text-[#4D0E13]">
                    “Two lives woven together with family grace, morning blessings, and a
                    lifetime of quiet joy.”
                  </blockquote>
                  <div className="relative z-10 border-t border-[#C8A49F]/70 pt-4 text-center text-xs uppercase tracking-[0.22em] text-[#6E2B30]">
                    16th January 2027 · Bolgoda
                  </div>
                </div>
                <div className="mt-3.5 border-b border-[#D8C4AC] pb-3">
                  <p className="font-serif text-lg sm:text-xl font-medium text-[#4D0E13]">
                    Our Promise
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E2B30]">
                    {COUPLE.monogram} · Wedding Monograph
                  </p>
                </div>
              </motion.div>
            </motion.div>

            <FillRevealPlate
              photo={GALLERY_PHOTOS[4]}
              index={4}
              colSpanClass="md:col-span-4"
              aspectClass="aspect-[4/5]"
              onSelect={setActiveIndex}
            />
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#D8C4AC]/86 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{scale: 0.96, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              exit={{scale: 0.96, opacity: 0}}
              transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#F7F1EB] border border-[#D8C4AC] p-3 sm:p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D8C4AC]">
                <div className="text-xs text-[#6E2B30]">
                  <span className="font-medium text-[#4D0E13]">
                    {activePhoto.figureNumber}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{activePhoto.location}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close photo lightbox"
                  className="w-11 h-11 inline-flex items-center justify-center bg-[#EEE4DA] text-[#4D0E13] border border-[#D8C4AC] hover:bg-[#C8A49F] hover:text-[#4D0E13] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative mt-3 bg-[#E6D7C5]/55 flex items-center justify-center overflow-hidden max-h-[65vh]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#D8C4AC]">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#4D0E13]">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#5E1D22] max-w-xl">
                    {activePhoto.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + GALLERY_PHOTOS.length) %
                          GALLERY_PHOTOS.length,
                      )
                    }
                    aria-label="Previous photograph"
                    className="w-11 h-11 inline-flex items-center justify-center bg-[#D8C4AC] text-[#4D0E13] hover:bg-[#C8A49F] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % GALLERY_PHOTOS.length)
                    }
                    aria-label="Next photograph"
                    className="w-11 h-11 inline-flex items-center justify-center bg-[#D8C4AC] text-[#4D0E13] hover:bg-[#C8A49F] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

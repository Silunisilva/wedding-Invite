import React, {useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {CalendarPlus, Clock, Download, ExternalLink, MapPin} from 'lucide-react';
import {
  COUPLE,
  TIMELINE_STEPS,
  WEDDING_EVENTS,
  type WeddingEvent,
} from '../data/weddingData';
import {buildGoogleCalendarUrl, downloadIcsFile} from '../utils/calendar';
import {BotanicalOrnament} from './BotanicalOrnament';

const EventVenuePavilion: React.FC<{event: WeddingEvent; index: number}> = ({
  event,
  index,
}) => {
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);
  const isPoruwa = index === 0;

  return (
    <motion.article
      initial={{
        opacity: 0,
        x: isPoruwa ? -48 : 48,
        y: 44,
        scale: 0.95,
      }}
      whileInView={{opacity: 1, x: 0, y: 0, scale: 1}}
      viewport={{once: false, amount: 0.18, margin: '-40px 0px'}}
      whileHover={{y: -5}}
      transition={{
        duration: 0.9,
        delay: index * 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative flex flex-col justify-between p-8 sm:p-11 border rounded-t-[110px] sm:rounded-t-[140px] rounded-b-[4px] shadow-[0_24px_56px_-26px_rgba(77,14,19,0.16)] ${
        isPoruwa
          ? 'bg-[#F7F1EB] text-[#4D0E13] border-[#D8C4AC]'
          : 'taupe-surface text-[#4D0E13] border-[#C8A49F]'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2.5 rounded-t-[100px] sm:rounded-t-[130px] rounded-b-[2px] border ${
          isPoruwa ? 'border-[#D8C4AC]' : 'border-[#EEE4DA]/75'
        }`}
      />

      <div className="relative z-10 pt-4">
        <div className="flex flex-col items-center text-center">
          <BotanicalOrnament
            variant="crown"
            className="w-14 mb-2 text-[#4D0E13]/75"
          />
          <span className="text-xs uppercase tracking-[0.22em] font-medium text-[#6E2B30]">
            {event.type}
          </span>
          <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#4D0E13]">
            {event.title}
          </h3>
          <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-[#5E1D22]">
            <Clock
              className="w-3.5 h-3.5 text-[#6E2B30]"
              aria-hidden="true"
            />
            {event.time}
          </span>
        </div>

        <p className="mt-6 text-sm sm:text-base leading-relaxed text-center text-[#5E1D22]">
          {event.description}
        </p>

        <dl
          className={`mt-7 space-y-4 border-t pt-6 text-sm ${
            isPoruwa ? 'border-[#D8C4AC]' : 'border-[#C8A49F]/70'
          }`}
        >
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-[#6E2B30]">
              Venue
            </dt>
            <dd className="mt-1 font-serif text-xl text-[#4D0E13]">
              {event.venueName}
            </dd>
            <dd className="text-xs sm:text-sm mt-0.5 text-[#5E1D22]">
              {event.address}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-[#6E2B30]">
              Attire
            </dt>
            <dd className="mt-1 text-xs sm:text-sm text-[#5E1D22]">
              {event.dressCode}
            </dd>
          </div>
        </dl>
      </div>

      {/* Action Buttons — Creme, Sand & Dusty Pink */}
      <div
        className={`relative z-10 mt-8 pt-6 border-t flex flex-col gap-3 ${
          isPoruwa ? 'border-[#D8C4AC]' : 'border-[#C8A49F]/70'
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setCalendarMenuOpen((prev) => !prev)}
            aria-expanded={calendarMenuOpen}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-200 rounded-[2px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F] whitespace-nowrap ${
              isPoruwa
                ? 'bg-[#C8A49F] text-[#4D0E13] hover:bg-[#D8C4AC]'
                : 'bg-[#EEE4DA] text-[#4D0E13] border border-[#D8C4AC] hover:bg-[#F7F1EB]'
            }`}
          >
            <CalendarPlus className="w-4 h-4" aria-hidden="true" />
            Add to Calendar
          </button>

          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium border transition-colors duration-200 rounded-[2px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F] whitespace-nowrap ${
              isPoruwa
                ? 'border-[#D8C4AC] bg-[#EEE4DA] text-[#4D0E13] hover:bg-[#D8C4AC]/60'
                : 'border-[#EEE4DA]/80 bg-[#EEE4DA]/35 text-[#4D0E13] hover:bg-[#EEE4DA]/75'
            }`}
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            View on Google Maps
          </a>
        </div>

        <AnimatePresence>
          {calendarMenuOpen && (
            <motion.div
              initial={{opacity: 0, y: -6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-wrap items-center gap-3 pt-2 text-xs"
            >
              <a
                href={buildGoogleCalendarUrl(event)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D8C4AC] bg-[#F7F1EB] text-[#4D0E13] hover:bg-[#E6D7C5] transition-colors rounded-[2px]"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#6E2B30]" aria-hidden="true" />
                Google Calendar
              </a>
              <button
                type="button"
                onClick={() => downloadIcsFile(event)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D8C4AC] bg-[#F7F1EB] text-[#4D0E13] hover:bg-[#E6D7C5] transition-colors rounded-[2px] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#6E2B30]" aria-hidden="true" />
                Apple / Outlook (.ics)
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
};

export const EventTimelineSection: React.FC = () => {
  const [videoFailed, setVideoFailed] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const upperBgRef = useRef<HTMLDivElement>(null);

  const {scrollYProgress} = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 60%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
  });

  const {scrollYProgress: bgScrollProgress} = useScroll({
    target: upperBgRef,
    offset: ['start end', 'end start'],
  });
  const smoothBg = useSpring(bgScrollProgress, {stiffness: 90, damping: 24});
  const ballroomY = useTransform(smoothBg, [0, 1], ['-6%', '6%']);

  return (
    <section
      id="schedule"
      className="relative bg-[#E8DACB] text-[#4D0E13] border-b border-[#D8C4AC] overflow-hidden"
    >
      {/* Upper Celebration Timeline With Ambient hero.mp4 Background + Creme/Sand Veil */}
      <div
        ref={upperBgRef}
        className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-8 bg-[#EEE4DA] text-[#4D0E13] border-b border-[#D8C4AC]"
      >
        <motion.div
          style={{y: ballroomY}}
          className="absolute inset-0 z-0 overflow-hidden will-change-transform"
          aria-hidden="true"
        >
          <img
            src={COUPLE.ballroomPoster}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.08]"
          />

          {!videoFailed && (
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={COUPLE.ballroomPoster}
              onError={() => setVideoFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center scale-[1.08]"
            >
              <source src={COUPLE.heroVideoUrl} type="video/mp4" />
            </video>
          )}

          {/* Warm Creme & Sand Atmospheric Veil for High-Contrast Burgundy Typography */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#EEE4DA]/88 via-[#EEE4DA]/76 to-[#D8C4AC]/84" />
          <div className="absolute inset-0 cotton-paper-grain opacity-70" />
        </motion.div>

        <div className="relative z-20 max-w-[1040px] mx-auto">
          <motion.div
            initial={{opacity: 0, y: 44, scale: 0.96}}
            whileInView={{opacity: 1, y: 0, scale: 1}}
            viewport={{once: false, amount: 0.22, margin: '-40px 0px'}}
            transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
            className="text-center max-w-2xl mx-auto px-6 py-7 sm:px-10 sm:py-8 rounded-[3px] bg-[#EEE4DA]/82 backdrop-blur-md border border-[#D8C4AC] shadow-[0_20px_50px_-20px_rgba(77,14,19,0.16)]"
          >
            <BotanicalOrnament
              variant="crown"
              className="w-16 text-[#8E5B5D] mx-auto mb-2"
            />
            <p className="text-xs uppercase tracking-[0.26em] text-[#6E2B30] font-medium">
              Chapter II · {COUPLE.dateDisplay}
            </p>
            <h2
              className="mt-2.5 font-serif font-medium text-[#4D0E13]"
              style={{fontSize: 'clamp(2.15rem, 4.4vw, 3.5rem)'}}
            >
              Order of the Celebration
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5E1D22]">
              {COUPLE.venueSummary} · {COUPLE.city}
            </p>
          </motion.div>

          {/* Unique Alternating Vertical Spine Timeline */}
          <div ref={timelineRef} className="relative mt-16 sm:mt-20">
            <div
              aria-hidden="true"
              className="absolute left-5 md:left-1/2 top-2 bottom-2 w-[1px] -translate-x-1/2 bg-[#C8A49F]/55"
            />

            <motion.div
              aria-hidden="true"
              style={{scaleY: spineScaleY, transformOrigin: 'top'}}
              className="absolute left-5 md:left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#D8C4AC] via-[#C8A49F] to-[#8E5B5D]"
            />

            <div className="space-y-10 sm:space-y-14">
              {TIMELINE_STEPS.map((step, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={step.time}
                    className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-4 md:gap-14 pl-14 md:pl-0"
                  >
                    <motion.div
                      initial={{scale: 0, opacity: 0}}
                      whileInView={{scale: 1, opacity: 1}}
                      viewport={{once: false, amount: 0.35}}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 18,
                        delay: 0.08,
                      }}
                      aria-hidden="true"
                      className="absolute left-5 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center"
                    >
                      <span className="w-7 h-7 rounded-full border border-[#C8A49F] bg-[#EEE4DA] flex items-center justify-center shadow-sm">
                        <span className="w-2.5 h-2.5 rotate-45 bg-[#C8A49F]" />
                      </span>
                    </motion.div>

                    <motion.div
                      initial={{
                        opacity: 0,
                        x: isLeft ? -56 : 56,
                        y: 28,
                        scale: 0.94,
                      }}
                      whileInView={{opacity: 1, x: 0, y: 0, scale: 1}}
                      viewport={{once: false, amount: 0.22, margin: '-40px 0px'}}
                      transition={{
                        duration: 0.85,
                        delay: 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`${
                        isLeft
                          ? 'md:col-start-1 md:text-right md:pr-6'
                          : 'md:col-start-2 md:text-left md:pl-6'
                      }`}
                    >
                      <div className="relative p-6 sm:p-8 border border-[#D8C4AC] bg-[#F7F1EB]/95 backdrop-blur-sm rounded-[3px] shadow-[0_18px_42px_-16px_rgba(77,14,19,0.18)] hover:border-[#C8A49F] transition-colors duration-300">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-2 border border-[#C8A49F]/40 rounded-[2px]"
                        />
                        <div
                          className={`flex items-center gap-3 ${
                            isLeft ? 'md:justify-end' : 'md:justify-start'
                          }`}
                        >
                          <span className="font-serif italic text-xl sm:text-2xl text-[#4D0E13] font-semibold tabular-nums">
                            {step.time}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-[1px] w-8 bg-[#D8C4AC]"
                          />
                          <span className="text-[11px] uppercase tracking-[0.2em] text-[#6E2B30]">
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#4D0E13]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5E1D22]">
                          {step.detail}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lower Arched Venue Pavilions */}
      <div className="py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto">
          <motion.div
            initial={{opacity: 0, y: 40, scale: 0.97}}
            whileInView={{opacity: 1, y: 0, scale: 1}}
            viewport={{once: false, amount: 0.22, margin: '-40px 0px'}}
            transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
            className="text-center mb-12 sm:mb-16"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-[#6E2B30] font-medium">
              Directions &amp; Calendar
            </p>
            <h3
              className="mt-2 font-serif font-medium text-[#4D0E13]"
              style={{fontSize: 'clamp(1.95rem, 3.8vw, 2.9rem)'}}
            >
              Paradise Inn Bolgoda · Grand Ballroom
            </h3>
          </motion.div>

          <div
            id="venue"
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-stretch scroll-mt-20"
          >
            {WEDDING_EVENTS.map((event, idx) => (
              <EventVenuePavilion key={event.id} event={event} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

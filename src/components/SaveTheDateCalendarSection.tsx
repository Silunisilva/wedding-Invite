import React, {useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {CalendarPlus, Download, ExternalLink, Heart} from 'lucide-react';
import {COUPLE, type WeddingEvent} from '../data/weddingData';
import {buildGoogleCalendarUrl, downloadIcsFile} from '../utils/calendar';
import {BotanicalOrnament} from './BotanicalOrnament';

const FULL_CELEBRATION_EVENT: WeddingEvent = {
  id: 'hansi-chamith-wedding',
  type: 'Wedding Celebration',
  title: 'The Wedding Ceremony & Reception',
  time: '08:30 AM – 03:30 PM',
  startIso: '20270116T030000Z',
  endIso: '20270116T100000Z',
  venueName: 'Paradise Inn Bolgoda — Grand Ballroom',
  address: 'Piliyandala, Sri Lanka',
  dressCode: 'Traditional Sri Lankan / Formal Morning & Daytime Attire',
  description:
    'Poruwa Ceremony at 08:30 AM followed by the Wedding Ceremony & Reception from 10:00 AM to 03:30 PM at Paradise Inn Bolgoda, Grand Ballroom.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Paradise+Inn+Bolgoda+Grand+Ballroom+Piliyandala',
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export const SaveTheDateCalendarSection: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<16 | 2>(16);

  const calendarCells = useMemo(() => {
    const firstDayIndex = new Date(2027, 0, 1).getDay(); // Friday = 5
    const daysInMonth = new Date(2027, 1, 0).getDate(); // 31
    const cells: Array<number | null> = Array.from(
      {length: firstDayIndex},
      () => null,
    );
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(d);
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }
    return cells;
  }, []);

  const scrollToRsvp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('rsvp')?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section
      id="calendar"
      className="relative bg-[#F7F1EB] text-[#4D0E13] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#D8C4AC] overflow-hidden"
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{opacity: 0, y: 40, scale: 0.97}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: false, amount: 0.22, margin: '-40px 0px'}}
          transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <BotanicalOrnament
            variant="crown"
            className="w-16 text-[#8E5B5D] mx-auto mb-2"
          />
          <p className="text-xs uppercase tracking-[0.26em] text-[#6E2B30] font-medium">
            Save the Date · Mark Your Calendar
          </p>
          <h2
            className="mt-3 font-serif font-medium text-[#4D0E13]"
            style={{fontSize: 'clamp(2.1rem, 4.2vw, 3.4rem)'}}
          >
            {COUPLE.dateDisplay}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E1D22]">
            Join us by the serene waters of Bolgoda for a day of sacred morning
            traditions and joyful afternoon celebration.
          </p>
        </motion.div>

        {/* Two-Column Architectural Calendar Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Sculptural Date Monolith & Calendar Actions */}
          <motion.div
            initial={{opacity: 0, x: -44, y: 30, scale: 0.96}}
            whileInView={{opacity: 1, x: 0, y: 0, scale: 1}}
            viewport={{once: false, amount: 0.18, margin: '-40px 0px'}}
            transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 taupe-surface text-[#4D0E13] border border-[#C8A49F] rounded-t-[170px] rounded-b-[4px] p-8 sm:p-10 shadow-[0_24px_56px_-22px_rgba(77,14,19,0.16)] flex flex-col items-center justify-between text-center overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-t-[160px] rounded-b-[2px] border border-[#EEE4DA]/75"
              />

              <div className="relative z-10 pt-5 w-full flex flex-col items-center">
                <span className="text-xs uppercase tracking-[0.26em] text-[#6E2B30]">
                  January · 2027
                </span>

                <div className="mt-4 flex items-center justify-center gap-5 w-full">
                  <span className="h-[1px] flex-1 max-w-[52px] bg-[#C8A49F]" />
                  <span className="text-xs uppercase tracking-[0.24em] text-[#4D0E13]">
                    Saturday
                  </span>
                  <span className="h-[1px] flex-1 max-w-[52px] bg-[#C8A49F]" />
                </div>

                {/* Oversized Editorial Numeral */}
                <motion.div
                  initial={{scale: 0.88, opacity: 0}}
                  whileInView={{scale: 1, opacity: 1}}
                  viewport={{once: false, amount: 0.25}}
                  transition={{duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1]}}
                  className="my-3 font-serif font-semibold leading-none text-[#4D0E13] tabular-nums"
                  style={{fontSize: 'clamp(4.75rem, 8vw, 6.75rem)'}}
                >
                  16
                </motion.div>

                <BotanicalOrnament
                  variant="divider"
                  className="w-40 text-[#4D0E13]/65"
                />

                <div className="mt-6 space-y-2.5 text-sm">
                  <p className="font-serif italic text-lg text-[#4D0E13]">
                    {COUPLE.poruwaTime}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#6E2B30]">
                    {COUPLE.timeDisplay}
                  </p>
                  <p className="pt-1 text-xs sm:text-sm text-[#4D0E13]/85">
                    {COUPLE.venueSummary} · Piliyandala
                  </p>
                </div>
              </div>

              {/* Save to Calendar Actions */}
              <div className="relative z-10 mt-8 pt-6 border-t border-[#C8A49F]/70 w-full flex flex-col gap-2.5">
                <a
                  href={buildGoogleCalendarUrl(FULL_CELEBRATION_EVENT)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-medium bg-[#EEE4DA] text-[#4D0E13] border border-[#D8C4AC] hover:bg-[#F7F1EB] transition-colors rounded-[2px] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F]"
                >
                  <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                  Add to Google Calendar
                  <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcsFile(FULL_CELEBRATION_EVENT)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-medium border border-[#EEE4DA]/80 bg-[#EEE4DA]/35 text-[#4D0E13] hover:bg-[#EEE4DA]/75 transition-colors rounded-[2px] cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Apple / Outlook (.ics)
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Modern January 2027 Linen Calendar */}
          <motion.div
            initial={{opacity: 0, x: 44, y: 30, scale: 0.96}}
            whileInView={{opacity: 1, x: 0, y: 0, scale: 1}}
            viewport={{once: false, amount: 0.18, margin: '-40px 0px'}}
            transition={{duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1]}}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="relative flex-1 bg-[#EEE4DA] cotton-paper-grain border border-[#D8C4AC] rounded-[3px] p-6 sm:p-10 shadow-[0_22px_52px_-24px_rgba(77,14,19,0.16)] flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 border border-[#D8C4AC]/70 rounded-[2px]"
              />

              <div className="relative z-10">
                {/* Month Header & Unboxed Legend */}
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#D8C4AC]">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-serif italic text-3xl sm:text-4xl font-medium text-[#4D0E13]">
                      January
                    </h3>
                    <span className="font-serif text-xl sm:text-2xl text-[#6E2B30] tabular-nums">
                      2027
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-[#6E2B30]">
                    <button
                      type="button"
                      onClick={() => setSelectedDay(2)}
                      className="inline-flex items-center gap-1.5 hover:text-[#4D0E13] transition-colors cursor-pointer"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-[#C8A49F] bg-[#F7F1EB] inline-block" />
                      <span>02 RSVP By</span>
                    </button>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => setSelectedDay(16)}
                      className="inline-flex items-center gap-1.5 font-medium text-[#4D0E13] cursor-pointer"
                    >
                      <Heart
                        className="w-3.5 h-3.5 text-[#4D0E13] fill-[#C8A49F]"
                        aria-hidden="true"
                      />
                      <span>16 Wedding Day</span>
                    </button>
                  </div>
                </div>

                {/* Weekday Column Headers */}
                <div
                  role="row"
                  className="mt-6 grid grid-cols-7 gap-1 sm:gap-2 text-center"
                >
                  {WEEKDAYS.map((day) => (
                    <div
                      key={day}
                      className="py-1.5 text-[11px] uppercase tracking-[0.2em] font-medium text-[#6E2B30]"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Day Cells */}
                <div className="mt-2 grid grid-cols-7 gap-1.5 sm:gap-2.5 text-center">
                  {calendarCells.map((day, idx) => {
                    if (day === null) {
                      return <div key={`empty-${idx}`} className="aspect-square" />;
                    }

                    const isWeddingDay = day === 16;
                    const isRsvpDeadline = day === 2;

                    if (isWeddingDay) {
                      return (
                        <motion.button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(16)}
                          aria-pressed={selectedDay === 16}
                          aria-label="Saturday, 16th January 2027 — Wedding Day"
                          initial={{scale: 0.75, opacity: 0}}
                          whileInView={{scale: 1, opacity: 1}}
                          viewport={{once: false, amount: 0.2}}
                          whileHover={{scale: 1.07}}
                          whileTap={{scale: 0.95}}
                          transition={{
                            duration: 0.5,
                            delay: 0.12 + idx * 0.012,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`relative aspect-square flex flex-col items-center justify-center rounded-full bg-[#C8A49F] text-[#4D0E13] shadow-[0_10px_24px_-6px_rgba(77,14,19,0.22)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8E5B5D] focus-visible:ring-offset-2 ${
                            selectedDay === 16
                              ? 'ring-2 ring-[#C8A49F] ring-offset-2 ring-offset-[#EEE4DA]'
                              : ''
                          }`}
                        >
                          <motion.span
                            aria-hidden="true"
                            animate={{scale: [1, 1.18, 1], opacity: [0.55, 0, 0.55]}}
                            transition={{
                              duration: 2.8,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="absolute inset-0 rounded-full border border-[#C8A49F] pointer-events-none"
                          />
                          <Heart
                            className="w-3 h-3 text-[#4D0E13] fill-[#EEE4DA] mb-0.5"
                            aria-hidden="true"
                          />
                          <span className="font-serif text-base sm:text-xl font-semibold tabular-nums leading-none">
                            16
                          </span>
                        </motion.button>
                      );
                    }

                    if (isRsvpDeadline) {
                      return (
                        <motion.button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(2)}
                          aria-pressed={selectedDay === 2}
                          aria-label="Saturday, 2nd January 2027 — RSVP Deadline"
                          initial={{scale: 0.85, opacity: 0}}
                          whileInView={{scale: 1, opacity: 1}}
                          viewport={{once: false, amount: 0.2}}
                          whileHover={{scale: 1.05}}
                          whileTap={{scale: 0.96}}
                          transition={{
                            duration: 0.45,
                            delay: idx * 0.012,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`relative aspect-square flex flex-col items-center justify-center rounded-full border bg-[#F7F1EB] text-[#4D0E13] cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F] ${
                            selectedDay === 2
                              ? 'border-[#C8A49F] bg-[#D8C4AC]/45 ring-1 ring-[#C8A49F] font-semibold'
                              : 'border-[#C8A49F] hover:border-[#8E5B5D]'
                          }`}
                        >
                          <span className="font-serif text-sm sm:text-lg tabular-nums leading-none">
                            2
                          </span>
                          <span className="mt-0.5 text-[8px] sm:text-[9px] uppercase tracking-[0.12em] text-[#6E2B30]">
                            RSVP
                          </span>
                        </motion.button>
                      );
                    }

                    return (
                      <motion.div
                        key={day}
                        initial={{opacity: 0, y: 8}}
                        whileInView={{opacity: 1, y: 0}}
                        viewport={{once: false, amount: 0.2}}
                        transition={{
                          duration: 0.4,
                          delay: idx * 0.01,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="aspect-square flex items-center justify-center rounded-full text-sm sm:text-base font-serif text-[#5E1D22] tabular-nums select-none"
                      >
                        {day}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Selected Date Note Bar */}
              <div className="relative z-10 mt-6 pt-5 border-t border-[#D8C4AC]">
                <AnimatePresence mode="wait">
                  {selectedDay === 16 ? (
                    <motion.div
                      key="day-16-note"
                      initial={{opacity: 0, y: 8}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -8}}
                      transition={{duration: 0.25, ease: [0.22, 1, 0.36, 1]}}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-[#6E2B30] font-medium">
                          The Wedding Day · Saturday, 16th January 2027
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-[#4D0E13]">
                          Poruwa Ceremony at 08:30 AM · Reception from 10:00 AM to 03:30 PM at{' '}
                          <span className="font-serif italic font-semibold">
                            Paradise Inn Bolgoda, Grand Ballroom
                          </span>
                          .
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="day-2-note"
                      initial={{opacity: 0, y: 8}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -8}}
                      transition={{duration: 0.25, ease: [0.22, 1, 0.36, 1]}}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-[#6E2B30] font-medium">
                          RSVP Deadline · Saturday, 02nd January 2027
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-[#4D0E13]">
                          Kindly confirm your presence on or before 02nd January 2027 so we
                          may prepare your seat.
                        </p>
                      </div>
                      <a
                        href="#rsvp"
                        onClick={scrollToRsvp}
                        className="inline-flex items-center justify-center px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium bg-[#C8A49F] text-[#4D0E13] hover:bg-[#D8C4AC] transition-colors rounded-[2px] whitespace-nowrap shrink-0"
                      >
                        Go to RSVP
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

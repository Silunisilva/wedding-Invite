import React, {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, Edit3, Phone} from 'lucide-react';
import {COUPLE} from '../data/weddingData';
import {BotanicalOrnament} from './BotanicalOrnament';

interface RsvpSubmission {
  fullName: string;
  email: string;
  attending: 'yes' | 'no';
  guestCount: number;
  dietaryNotes: string;
  confirmationCode: string;
  submittedAt: string;
}

const STORAGE_KEY = 'hansi_chamith_rsvp_v1';

export const RsvpSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState<number>(2);
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<RsvpSubmission | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as RsvpSubmission;
        if (parsed && parsed.fullName) {
          setSubmitted(parsed);
          setFullName(parsed.fullName);
          setEmail(parsed.email);
          setAttending(parsed.attending);
          setGuestCount(parsed.guestCount);
          setDietaryNotes(parsed.dietaryNotes);
        }
      }
    } catch {
      // Ignore storage read issues
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setErrorMsg('Please enter your full name so we may reserve your place.');
      return;
    }

    setErrorMsg(null);
    const codeSuffix = String(
      Math.abs(
        trimmedName
          .split('')
          .reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7) % 9000,
      ) + 1000,
    );

    const payload: RsvpSubmission = {
      fullName: trimmedName,
      email: email.trim(),
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      dietaryNotes: dietaryNotes.trim(),
      confirmationCode: `HC-2027-${codeSuffix}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write issues
    }

    setSubmitted(payload);
  };

  return (
    <section
      id="rsvp"
      className="relative bg-[#EEE4DA] cotton-paper-grain text-[#4D0E13] py-20 sm:py-28 px-4 sm:px-8"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{opacity: 0, y: 48, scale: 0.96}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: false, amount: 0.2, margin: '-40px 0px'}}
          transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
          className="text-center mb-12"
        >
          <BotanicalOrnament
            variant="crown"
            className="w-16 text-[#8E5B5D] mx-auto mb-2"
          />
          <p className="text-xs uppercase tracking-[0.24em] text-[#6E2B30] font-medium">
            Chapter III · RSVP by {COUPLE.rsvpDeadline}
          </p>
          <h2
            className="mt-3 font-serif font-medium text-[#4D0E13]"
            style={{fontSize: 'clamp(2.1rem, 4.2vw, 3.4rem)'}}
          >
            Kindly Respond
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E1D22] max-w-lg mx-auto">
            Please confirm your attendance by {COUPLE.rsvpDeadline} for our celebration
            at Paradise Inn Bolgoda, Grand Ballroom, Piliyandala.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-[#4D0E13]">
            <a
              href={COUPLE.bridePhoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#D8C4AC] bg-[#F7F1EB] hover:border-[#8E5B5D] transition-colors rounded-[2px]"
            >
              <Phone className="w-3.5 h-3.5 text-[#8E5B5D]" aria-hidden="true" />
              <span>
                Hansi · <span className="tabular-nums font-medium">{COUPLE.bridePhone}</span>
              </span>
            </a>
            <a
              href={COUPLE.groomPhoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#D8C4AC] bg-[#F7F1EB] hover:border-[#8E5B5D] transition-colors rounded-[2px]"
            >
              <Phone className="w-3.5 h-3.5 text-[#8E5B5D]" aria-hidden="true" />
              <span>
                Chamith · <span className="tabular-nums font-medium">{COUPLE.groomPhone}</span>
              </span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{opacity: 0, y: 56, scale: 0.95}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: false, amount: 0.16, margin: '-40px 0px'}}
          transition={{duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1]}}
          className="relative bg-[#F7F1EB] border border-[#D8C4AC] p-6 sm:p-12 shadow-[0_28px_64px_-24px_rgba(77,14,19,0.16)] rounded-[2px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 border border-[#D8C4AC]/75"
          />
          <BotanicalOrnament
            variant="corner"
            className="pointer-events-none absolute top-2 left-2 w-20 h-20 text-[#C8A49F]/55"
          />
          <BotanicalOrnament
            variant="corner"
            className="pointer-events-none absolute bottom-2 right-2 w-20 h-20 rotate-180 text-[#C8A49F]/55"
          />

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="rsvp-confirmed"
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -12}}
                transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
                className="relative z-10 text-center py-6 sm:py-8"
              >
                <div className="mx-auto w-14 h-14 rounded-full bg-[#C8A49F] text-[#4D0E13] flex items-center justify-center border border-[#D8C4AC]">
                  <Check className="w-6 h-6 text-[#4D0E13]" aria-hidden="true" />
                </div>

                <p className="mt-5 text-xs uppercase tracking-[0.24em] text-[#6E2B30]">
                  Response Recorded · {submitted.confirmationCode}
                </p>

                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#4D0E13]">
                  {submitted.attending === 'yes'
                    ? `We Look Forward to Welcoming You, ${submitted.fullName}`
                    : `Thank You for Letting Us Know, ${submitted.fullName}`}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#5E1D22] max-w-md mx-auto">
                  {submitted.attending === 'yes'
                    ? `Your seats for ${submitted.guestCount} ${
                        submitted.guestCount === 1 ? 'guest' : 'guests'
                      } are reserved for ${COUPLE.dateDisplay} at ${COUPLE.venueSummary}.`
                    : 'Though you will be missed at Paradise Inn Bolgoda, we hold you warmly in our hearts as we celebrate.'}
                </p>

                <div className="mt-8 mx-auto max-w-md border-y border-[#D8C4AC] py-4 text-left text-xs sm:text-sm space-y-2">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6E2B30] uppercase tracking-[0.14em]">
                      Guest / Family
                    </span>
                    <span className="font-medium text-[#4D0E13]">
                      {submitted.fullName}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6E2B30] uppercase tracking-[0.14em]">
                      Attendance
                    </span>
                    <span className="font-medium text-[#4D0E13]">
                      {submitted.attending === 'yes'
                        ? `Joyfully Accepts (${submitted.guestCount})`
                        : 'Regretfully Declines'}
                    </span>
                  </div>
                  {submitted.dietaryNotes && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6E2B30] uppercase tracking-[0.14em]">
                        Notes
                      </span>
                      <span className="font-medium text-[#4D0E13] text-right">
                        {submitted.dietaryNotes}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-8 inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-xs uppercase tracking-[0.18em] font-medium bg-[#C8A49F] text-[#4D0E13] hover:bg-[#D8C4AC] transition-colors rounded-[2px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F]"
                >
                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                  Edit Response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                onSubmit={handleSubmit}
                noValidate
                className="relative z-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-xs uppercase tracking-[0.18em] font-medium text-[#5E1D22] mb-2"
                    >
                      Mr. / Mrs. / Miss / Family Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Mr. & Mrs. Perera"
                      className="w-full min-h-[46px] px-4 py-2.5 bg-[#EEE4DA] border border-[#D8C4AC] text-sm text-[#4D0E13] placeholder:text-[#8E5B5D]/70 rounded-[2px] focus:outline-none focus:border-[#8E5B5D] focus-visible:ring-1 focus-visible:ring-[#8E5B5D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-email"
                      className="block text-xs uppercase tracking-[0.18em] font-medium text-[#5E1D22] mb-2"
                    >
                      Phone or Email Address
                    </label>
                    <input
                      id="rsvp-email"
                      type="text"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="077 123 4567 or email"
                      className="w-full min-h-[46px] px-4 py-2.5 bg-[#EEE4DA] border border-[#D8C4AC] text-sm text-[#4D0E13] placeholder:text-[#8E5B5D]/70 rounded-[2px] focus:outline-none focus:border-[#8E5B5D] focus-visible:ring-1 focus-visible:ring-[#8E5B5D]"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="block text-xs uppercase tracking-[0.18em] font-medium text-[#5E1D22] mb-2.5">
                    Will You Be Joining Us?
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      aria-pressed={attending === 'yes'}
                      className={`min-h-[48px] px-4 py-3 text-sm font-serif tracking-wide border rounded-[2px] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F] ${
                        attending === 'yes'
                          ? 'bg-[#C8A49F] text-[#4D0E13] border-[#8E5B5D] font-semibold'
                          : 'bg-[#EEE4DA] text-[#4D0E13] border-[#D8C4AC] hover:border-[#C8A49F]'
                      }`}
                    >
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      aria-pressed={attending === 'no'}
                      className={`min-h-[48px] px-4 py-3 text-sm font-serif tracking-wide border rounded-[2px] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F] ${
                        attending === 'no'
                          ? 'bg-[#C8A49F] text-[#4D0E13] border-[#8E5B5D] font-semibold'
                          : 'bg-[#EEE4DA] text-[#4D0E13] border-[#D8C4AC] hover:border-[#C8A49F]'
                      }`}
                    >
                      Regretfully Declines
                    </button>
                  </div>
                </fieldset>

                {attending === 'yes' && (
                  <div>
                    <span className="block text-xs uppercase tracking-[0.18em] font-medium text-[#5E1D22] mb-2.5">
                      Number of Guests in Your Party
                    </span>
                    <div className="grid grid-cols-4 gap-2.5">
                      {[1, 2, 3, 4].map((count) => (
                        <button
                          key={count}
                          type="button"
                          onClick={() => setGuestCount(count)}
                          aria-pressed={guestCount === count}
                          className={`min-h-[44px] py-2 text-sm tabular-nums border rounded-[2px] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8E5B5D] ${
                            guestCount === count
                              ? 'bg-[#E6D7C5] text-[#4D0E13] border-[#8E5B5D] font-semibold'
                              : 'bg-[#EEE4DA] text-[#5E1D22] border-[#D8C4AC] hover:border-[#8E5B5D]'
                          }`}
                        >
                          {count} {count === 1 ? 'Guest' : 'Guests'}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rsvp-notes"
                    className="block text-xs uppercase tracking-[0.18em] font-medium text-[#5E1D22] mb-2"
                  >
                    Dietary Notes or Warm Wishes for {COUPLE.bride} &amp; {COUPLE.groom}
                  </label>
                  <textarea
                    id="rsvp-notes"
                    rows={3}
                    value={dietaryNotes}
                    onChange={(e) => setDietaryNotes(e.target.value)}
                    placeholder="Vegetarian preferences, allergies, or blessings for the couple..."
                    className="w-full px-4 py-3 bg-[#EEE4DA] border border-[#D8C4AC] text-sm text-[#4D0E13] placeholder:text-[#8E5B5D]/70 rounded-[2px] focus:outline-none focus:border-[#8E5B5D] focus-visible:ring-1 focus-visible:ring-[#8E5B5D]"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs sm:text-sm font-medium text-[#4D0E13] bg-[#E6D7C5]/70 border border-[#8E5B5D]/50 px-4 py-2.5 rounded-[2px]"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2">
                  <motion.button
                    type="submit"
                    whileHover={{scale: 1.01}}
                    whileTap={{scale: 0.99}}
                    className="w-full min-h-[50px] px-8 py-3.5 text-xs uppercase tracking-[0.22em] font-semibold bg-[#C8A49F] text-[#4D0E13] border border-[#8E5B5D]/45 hover:bg-[#D8C4AC] transition-colors duration-200 rounded-[2px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A49F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F1EB]"
                  >
                    Submit RSVP
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

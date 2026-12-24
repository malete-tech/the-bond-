import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Database, Loader2, X } from 'lucide-react';
import {
  isSupabaseConfigured,
  submitDateAlert,
  submitHackathonApplication,
  submitPartnerInquiry,
  submitRegistration,
} from '../lib/supabase';
import type {
  AttendanceDay,
  HackathonTrackId,
  InquiryRole,
  ModalMode,
  ParticipationMode,
  SubmissionResult,
} from '../types/festival';
import { SelectField } from './ui/SelectField';

interface RegistrationModalProps {
  mode: ModalMode | null;
  onClose: () => void;
  onSwitchMode: (mode: ModalMode) => void;
}

const MODE_COPY: Record<ModalMode, { title: string; subtitle: string; cta: string }> = {
  register: {
    title: 'Free Festival RSVP',
    subtitle: 'No tickets sold. Reserve your free spot for KWASU Tech Festival 2027: THE BOND.',
    cta: 'Confirm Free Reservation',
  },
  hackathon: {
    title: 'THE BOND Hackathon',
    subtitle: '50–75 builders · 3-week build · Individual or team of 3–5 members.',
    cta: 'Submit Application',
  },
  partner: {
    title: 'Partner, Exhibit or Volunteer',
    subtitle: 'Connect with Malete Tech Forum to support, exhibit, speak, mentor, or judge.',
    cta: 'Send Inquiry',
  },
  notify: {
    title: 'Save-the-Date Alerts',
    subtitle: 'Get updates about the venue, speakers, and festival announcements.',
    cta: 'Notify Me',
  },
};

export function RegistrationModal({ mode, onClose, onSwitchMode }: RegistrationModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  // Shared & mode-specific form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState<'student' | 'alumni' | 'faculty' | 'industry' | 'community' | 'guest'>('student');
  const [attendanceDay, setAttendanceDay] = useState<AttendanceDay>('both');
  const [notes, setNotes] = useState('');

  // Hackathon
  const [participationMode, setParticipationMode] = useState<ParticipationMode>('individual');
  const [teamName, setTeamName] = useState('');
  const [track, setTrack] = useState<HackathonTrackId>('campus_innovation');
  const [primarySkill, setPrimarySkill] = useState('Software Engineering');
  const [teamSize, setTeamSize] = useState(1);
  const [projectConcept, setProjectConcept] = useState('');
  const [usesAi, setUsesAi] = useState(true);

  // Partner
  const [role, setRole] = useState<InquiryRole>('partner_sponsor');
  const [message, setMessage] = useState('');

  // Notify
  const [interest, setInterest] = useState<'all' | 'hackathon' | 'day_one' | 'day_two'>('all');

  useEffect(() => {
    setError(null);
    setResult(null);
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mode) return;
    setError(null);
    setSubmitting(true);

    try {
      let res: SubmissionResult;
      if (mode === 'register') {
        res = await submitRegistration({
          fullName,
          email,
          phone,
          organization: organization || 'Kwara State University',
          category,
          attendanceDay,
          dietaryOrAccessibility: notes,
        });
      } else if (mode === 'hackathon') {
        res = await submitHackathonApplication({
          participationMode,
          teamName: participationMode === 'team' ? teamName : undefined,
          leadName: fullName,
          email,
          phone,
          track,
          primarySkill,
          teamSize: participationMode === 'team' ? teamSize : 1,
          projectConcept,
          usesAi,
        });
      } else if (mode === 'partner') {
        res = await submitPartnerInquiry({
          name: fullName,
          email,
          organization,
          role,
          message,
        });
      } else {
        res = await submitDateAlert({ email, interest });
      }
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-ink-10 bg-canvas/70 text-sm text-ink placeholder:text-ink-60/70 focus:outline-none focus:ring-2 focus:ring-bond/40 focus:border-bond transition-all';
  const labelClass = 'block text-xs font-semibold text-ink mb-1.5';

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-ink/75 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={MODE_COPY[mode].title}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-surface border border-ink-15 rounded-lg overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-ink-10 bg-canvas flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-4 mb-3 border-b border-ink-10 pb-2">
                  {(
                    [
                      ['register', 'RSVP Free'],
                      ['hackathon', 'Hackathon'],
                      ['partner', 'Partner'],
                      ['notify', 'Alerts'],
                    ] as const
                  ).map(([tab, label]) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => onSwitchMode(tab)}
                      className={`text-[12px] font-semibold pb-1 border-b-2 -mb-[9px] transition-colors cursor-pointer ${
                        mode === tab
                          ? 'border-bond text-ink'
                          : 'border-transparent text-ink-60 hover:text-ink'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <h2 className="font-display font-bold text-2xl text-ink">
                  {MODE_COPY[mode].title}
                </h2>
                <p className="text-xs sm:text-sm text-ink-60 mt-1">{MODE_COPY[mode].subtitle}</p>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={onClose}
                className="w-9 h-9 rounded-xl border border-ink-10 bg-surface flex items-center justify-center text-ink hover:bg-canvas transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 max-h-[75vh] overflow-y-auto">
              {result ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-mint-soft text-bond mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-ink">You’re Confirmed</h3>
                    <p className="text-sm text-ink-60 mt-1.5 max-w-md mx-auto">{result.message}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-canvas border border-ink-10 font-mono text-sm font-bold text-bond">
                    Ref: {result.referenceId}
                  </div>
                  <p className="text-[11px] text-ink-60 flex items-center justify-center gap-1.5">
                    <Database className="w-3.5 h-3.5" />
                    Storage mode:{' '}
                    {result.storage === 'supabase' ? 'Supabase Live DB' : 'Local Preview Mode'}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-6 py-3 rounded-2xl bg-ink text-white font-display font-semibold text-sm hover:bg-bond transition-colors cursor-pointer"
                  >
                    Back to Festival Page
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {mode !== 'notify' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className={labelClass} htmlFor="ktf-name">
                          {mode === 'hackathon' ? 'Full Name / Team Lead' : 'Full Name'}
                        </label>
                        <input
                          id="ktf-name"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Amina Yusuf"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="ktf-email">
                          Email Address
                        </label>
                        <input
                          id="ktf-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  )}

                  {mode === 'notify' && (
                    <div className="space-y-3.5">
                      <div>
                        <label className={labelClass} htmlFor="ktf-alert-email">
                          Email Address
                        </label>
                        <input
                          id="ktf-alert-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="ktf-interest">
                          What updates matter most?
                        </label>
                        <SelectField
                          id="ktf-interest"
                          value={interest}
                          onChange={setInterest}
                          options={[
                            {
                              value: 'all',
                              label: 'Everything (Dates, Venue, Speakers & Hackathon)',
                            },
                            {
                              value: 'hackathon',
                              label: 'THE BOND Hackathon launch & deadlines',
                            },
                            {
                              value: 'day_one',
                              label: 'Day One: Foundation & Magazine Launch',
                            },
                            {
                              value: 'day_two',
                              label: 'Day Two: Panels, Games & Showcase',
                            },
                          ]}
                        />
                      </div>
                    </div>
                  )}

                  {mode === 'register' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className={labelClass} htmlFor="ktf-org">
                            Department / Organisation
                          </label>
                          <input
                            id="ktf-org"
                            required
                            value={organization}
                            onChange={(e) => setOrganization(e.target.value)}
                            placeholder="e.g. Computer Science, KWASU"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="ktf-phone">
                            Phone / WhatsApp (Optional)
                          </label>
                          <input
                            id="ktf-phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+234 ..."
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className={labelClass} htmlFor="ktf-cat">
                            Attendee Category
                          </label>
                          <SelectField
                            id="ktf-cat"
                            value={category}
                            onChange={setCategory}
                            options={[
                              { value: 'student', label: 'KWASU Student' },
                              { value: 'alumni', label: 'Alumni' },
                              { value: 'faculty', label: 'Faculty / Staff' },
                              { value: 'industry', label: 'Industry Professional' },
                              { value: 'community', label: 'Tech Community Member' },
                              { value: 'guest', label: 'Invited Guest / Visitor' },
                            ]}
                          />
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="ktf-day">
                            Which day(s)?
                          </label>
                          <SelectField
                            id="ktf-day"
                            value={attendanceDay}
                            onChange={setAttendanceDay}
                            options={[
                              {
                                value: 'both',
                                label: 'Both Days (Foundation & Celebration)',
                              },
                              { value: 'day_one', label: 'Day One: The Foundation' },
                              { value: 'day_two', label: 'Day Two: The Celebration' },
                            ]}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="ktf-notes">
                          Accessibility / Notes (Optional)
                        </label>
                        <input
                          id="ktf-notes"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Anything the organisers should prepare?"
                          className={inputClass}
                        />
                      </div>
                    </>
                  )}

                  {mode === 'hackathon' && (
                    <>
                      <div className="grid grid-cols-2 gap-2">
                        {(['individual', 'team'] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => {
                              setParticipationMode(m);
                              setTeamSize(m === 'team' ? 3 : 1);
                            }}
                            className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                              participationMode === m
                                ? 'bg-bond text-white border-bond'
                                : 'bg-canvas text-ink-80 border-ink-10 hover:bg-canvas/50'
                            }`}
                          >
                            {m === 'individual' ? 'Individual (Get Matched)' : 'Existing Team (3–5)'}
                          </button>
                        ))}
                      </div>

                      {participationMode === 'team' && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          <div className="sm:col-span-2">
                            <label className={labelClass} htmlFor="ktf-team">
                              Team Name
                            </label>
                            <input
                              id="ktf-team"
                              required
                              value={teamName}
                              onChange={(e) => setTeamName(e.target.value)}
                              placeholder="e.g. Malete Builders"
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass} htmlFor="ktf-size">
                              Team Size
                            </label>
                            <SelectField
                              id="ktf-size"
                              value={String(teamSize) as '3' | '4' | '5'}
                              onChange={(v) => setTeamSize(Number(v))}
                              options={[
                                { value: '3', label: '3 members' },
                                { value: '4', label: '4 members' },
                                { value: '5', label: '5 members' },
                              ]}
                            />
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className={labelClass} htmlFor="ktf-track">
                            Challenge Track
                          </label>
                          <SelectField
                            id="ktf-track"
                            value={track}
                            onChange={setTrack}
                            options={[
                              {
                                value: 'campus_innovation',
                                label: 'Track 01: Campus Innovation',
                              },
                              {
                                value: 'african_solutions',
                                label: 'Track 02: African Solutions',
                              },
                              {
                                value: 'open_innovation',
                                label: 'Track 03: Open Innovation',
                              },
                            ]}
                          />
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="ktf-skill">
                            Primary Discipline
                          </label>
                          <input
                            id="ktf-skill"
                            required
                            value={primarySkill}
                            onChange={(e) => setPrimarySkill(e.target.value)}
                            placeholder="Dev, UI/UX, Product, Research..."
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="ktf-concept">
                          Problem or Initial Idea
                        </label>
                        <textarea
                          id="ktf-concept"
                          required
                          rows={3}
                          value={projectConcept}
                          onChange={(e) => setProjectConcept(e.target.value)}
                          placeholder="Briefly describe the problem you want to solve (or what you're excited to build)."
                          className={inputClass}
                        />
                      </div>

                      <label className="flex items-center gap-2.5 text-xs text-ink-80 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={usesAi}
                          onChange={(e) => setUsesAi(e.target.checked)}
                          className="accent-bond w-4 h-4 rounded"
                        />
                        <span>We plan to explore responsible AI / emerging tech in our solution.</span>
                      </label>
                    </>
                  )}

                  {mode === 'partner' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className={labelClass} htmlFor="ktf-p-org">
                            Organisation / Community
                          </label>
                          <input
                            id="ktf-p-org"
                            required
                            value={organization}
                            onChange={(e) => setOrganization(e.target.value)}
                            placeholder="Company, hub, or student group"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="ktf-role">
                            How would you like to join?
                          </label>
                          <SelectField
                            id="ktf-role"
                            value={role}
                            onChange={setRole}
                            options={[
                              { value: 'partner_sponsor', label: 'Partner / Sponsor' },
                              { value: 'exhibitor', label: 'Exhibition / Demo Booth' },
                              { value: 'speaker', label: 'Panel Speaker / Moderator' },
                              { value: 'mentor_judge', label: 'Hackathon Mentor / Judge' },
                              { value: 'volunteer', label: 'Volunteer Team' },
                              { value: 'media', label: 'Media & Press' },
                            ]}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="ktf-msg">
                          Message
                        </label>
                        <textarea
                          id="ktf-msg"
                          required
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us how you'd like to collaborate with Malete Tech Forum."
                          className={inputClass}
                        />
                      </div>
                    </>
                  )}

                  {error && (
                    <div className="p-3 rounded-xl bg-coral-soft border border-coral/30 text-xs font-medium text-[#9a3b12]">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-bond text-white font-display font-semibold text-sm hover:bg-bond-dark disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{MODE_COPY[mode].cta}</span>
                  </button>

                  {!isSupabaseConfigured && (
                    <p className="text-[11px] text-center text-ink-60">
                      Preview mode active: submissions save locally until{' '}
                      <code className="px-1 py-0.5 rounded bg-canvas">VITE_SUPABASE_URL</code> is
                      configured.
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

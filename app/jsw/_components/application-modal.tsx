'use client';

import { openSans, playfairDisplay } from '@/lib/utils';
import { useApplication } from './application-context';
import { useEffect, useRef, useState, ChangeEvent } from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────

type FormData = {
  // A
  fullLegalName: string;
  preferredName: string;
  dateOfBirth: string;
  email: string;
  whatsapp: string;
  countryCity: string;
  highestQualification: string;
  currentOccupation: string;
  organisation: string;
  confirmAge: string;
  identifyChristian: string;
  // B
  pathway: string;
  whyPathway: string;
  relevantExperience: string;
  // C
  whyApplying: string;
  letterOfIntent: File | null;
  // D
  introVideo: File | null;
  // E
  genesis41Response: string;
  communityProblem: string;
  correctionReflection: string;
  // F
  canAttendLive: string;
  canCompleteAssignments: string;
  hasDevice: string;
  manageResponsibilities: string;
  understandsFree: boolean;
  // G
  howHeard: string;
  accommodations: string;
  // H
  certifyTruthful: boolean;
  readPrivacyNotice: boolean;
  consentProcessing: boolean;
  agreeWhatsApp: boolean;
  agreeMarketing: boolean;
};

const INITIAL: FormData = {
  fullLegalName: '',
  preferredName: '',
  dateOfBirth: '',
  email: '',
  whatsapp: '',
  countryCity: '',
  highestQualification: '',
  currentOccupation: '',
  organisation: '',
  confirmAge: '',
  identifyChristian: '',
  pathway: '',
  whyPathway: '',
  relevantExperience: '',
  whyApplying: '',
  letterOfIntent: null,
  introVideo: null,
  genesis41Response: '',
  communityProblem: '',
  correctionReflection: '',
  canAttendLive: '',
  canCompleteAssignments: '',
  hasDevice: '',
  manageResponsibilities: '',
  understandsFree: false,
  howHeard: '',
  accommodations: '',
  certifyTruthful: false,
  readPrivacyNotice: false,
  consentProcessing: false,
  agreeWhatsApp: false,
  agreeMarketing: false,
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function wordCount(s: string) {
  return s.trim() === '' ? 0 : s.trim().split(/\s+/).length;
}

function WordCounter({
  value,
  min,
  max,
}: {
  value: string;
  min: number;
  max: number;
}) {
  const count = wordCount(value);
  const ok = count >= min && count <= max;
  const over = count > max;
  return (
    <span
      className={`text-xs mt-1 ${over ? 'text-red-400' : ok ? 'text-green-400' : 'text-white/40'} ${openSans.className}`}
    >
      {count} / {max} words {min > 0 && count < min && count > 0 ? `(min ${min})` : ''}
    </span>
  );
}

// ─── Step config ─────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, label: 'Personal Details' },
  { id: 2, label: 'Pathway' },
  { id: 3, label: 'Intent & Letter' },
  { id: 4, label: 'Video' },
  { id: 5, label: 'Written Responses' },
  { id: 6, label: 'Availability' },
  { id: 7, label: 'Declarations' },
];

// ─── Shared input styles ──────────────────────────────────────────────────────

const inputCls =
  'w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-amber-400/60 focus:bg-white/10 transition-all';
const labelCls = `block text-white/70 text-xs font-semibold uppercase tracking-wide mb-2 ${openSans.className}`;
const textareaCls = `${inputCls} resize-none`;
const selectCls = `${inputCls} appearance-none cursor-pointer`;

// ─── Main component ───────────────────────────────────────────────────────────

export default function ApplicationModal() {
  const { isOpen, closeModal } = useApplication();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setSubmitted(false);
        setIsSubmitting(false);
        setSubmitError(null);
        setForm(INITIAL);
        setErrors({});
      }, 300);
    }
  }, [isOpen]);

  // Scroll panel to top on step change
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  if (!isOpen) return null;

  // ── Field updaters ──────────────────────────────────────────────────────────

  const set = (field: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => { const n = { ...er }; delete n[field]; return n; });
  };

  const setFile = (field: 'letterOfIntent' | 'introVideo') => (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setForm((f) => ({ ...f, [field]: file }));
    setErrors((er) => { const n = { ...er }; delete n[field]; return n; });
  };

  const setCheck = (field: keyof FormData) => (e: ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.checked }));
    setErrors((er) => { const n = { ...er }; delete n[field]; return n; });
  };

  // ── Validation per step ─────────────────────────────────────────────────────

  function validate(s: number): Record<string, string> {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (!form.fullLegalName.trim()) e.fullLegalName = 'Required';
      if (!form.dateOfBirth) e.dateOfBirth = 'Required';
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
      if (!form.whatsapp.trim()) e.whatsapp = 'Required (include country code)';
      if (!form.countryCity.trim()) e.countryCity = 'Required';
      if (!form.highestQualification.trim()) e.highestQualification = 'Required';
      if (!form.currentOccupation.trim()) e.currentOccupation = 'Required';
      if (!form.confirmAge) e.confirmAge = 'Required';
      if (!form.identifyChristian) e.identifyChristian = 'Required';
    }
    if (s === 2) {
      if (!form.pathway) e.pathway = 'Select a pathway';
      const wc = wordCount(form.whyPathway);
      if (wc < 100 || wc > 150) e.whyPathway = `Must be 100–150 words (currently ${wc})`;
      const wc2 = wordCount(form.relevantExperience);
      if (wc2 < 1 || wc2 > 150) e.relevantExperience = `Up to 150 words required`;
    }
    if (s === 3) {
      const wc = wordCount(form.whyApplying);
      if (wc < 100 || wc > 150) e.whyApplying = `Must be 100–150 words (currently ${wc})`;
      if (!form.letterOfIntent) e.letterOfIntent = 'PDF required (max 2 pages)';
      else if (form.letterOfIntent.type !== 'application/pdf') e.letterOfIntent = 'Must be a PDF file';
    }
    if (s === 4) {
      if (!form.introVideo) e.introVideo = 'Video required';
      else {
        const ok = ['video/mp4', 'video/quicktime'].includes(form.introVideo.type);
        if (!ok) e.introVideo = 'Must be MP4 or MOV';
        else if (form.introVideo.size > 100 * 1024 * 1024) e.introVideo = 'File must be under 100 MB';
      }
    }
    if (s === 5) {
      const wc1 = wordCount(form.genesis41Response);
      if (wc1 < 150 || wc1 > 200) e.genesis41Response = `Must be 150–200 words (currently ${wc1})`;
      const wc2 = wordCount(form.communityProblem);
      if (wc2 < 150 || wc2 > 200) e.communityProblem = `Must be 150–200 words (currently ${wc2})`;
      const wc3 = wordCount(form.correctionReflection);
      if (wc3 < 100 || wc3 > 150) e.correctionReflection = `Must be 100–150 words (currently ${wc3})`;
    }
    if (s === 6) {
      if (!form.canAttendLive) e.canAttendLive = 'Required';
      if (!form.canCompleteAssignments) e.canCompleteAssignments = 'Required';
      if (!form.hasDevice) e.hasDevice = 'Required';
      const wc = wordCount(form.manageResponsibilities);
      if (wc < 100 || wc > 150) e.manageResponsibilities = `Must be 100–150 words (currently ${wc})`;
      if (!form.understandsFree) e.understandsFree = 'Required';
    }
    if (s === 7) {
      if (!form.certifyTruthful) e.certifyTruthful = 'Required';
      if (!form.readPrivacyNotice) e.readPrivacyNotice = 'Required';
      if (!form.consentProcessing) e.consentProcessing = 'Required';
    }
    return e;
  }

  function next() {
    const e = validate(step);
    if (Object.keys(e).length) { setErrors(e); return; }
    if (step < STEPS.length) setStep((s) => s + 1);
    else handleSubmit();
  }

  function prev() { setStep((s) => Math.max(1, s - 1)); }

  async function handleSubmit() {
    const e = validate(step);
    if (Object.keys(e).length) { setErrors(e); return; }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/jsw/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullLegalName: form.fullLegalName,
          preferredName: form.preferredName,
          dateOfBirth: form.dateOfBirth,
          email: form.email,
          whatsapp: form.whatsapp,
          countryCity: form.countryCity,
          highestQualification: form.highestQualification,
          currentOccupation: form.currentOccupation,
          organisation: form.organisation,
          confirmAge: form.confirmAge,
          identifyChristian: form.identifyChristian,
          pathway: form.pathway,
          whyPathway: form.whyPathway,
          relevantExperience: form.relevantExperience,
          whyApplying: form.whyApplying,
          letterOfIntentName: form.letterOfIntent?.name || null,
          introVideoName: form.introVideo?.name || null,
          genesis41Response: form.genesis41Response,
          communityProblem: form.communityProblem,
          correctionReflection: form.correctionReflection,
          canAttendLive: form.canAttendLive,
          canCompleteAssignments: form.canCompleteAssignments,
          hasDevice: form.hasDevice,
          manageResponsibilities: form.manageResponsibilities,
          understandsFree: form.understandsFree,
          howHeard: form.howHeard,
          accommodations: form.accommodations,
          certifyTruthful: form.certifyTruthful,
          readPrivacyNotice: form.readPrivacyNotice,
          consentProcessing: form.consentProcessing,
          agreeWhatsApp: form.agreeWhatsApp,
          agreeMarketing: form.agreeMarketing,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data?.error || 'Failed to submit application. Please try again.');
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError('Network error while submitting application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center p-4'>
      {/* Backdrop */}
      <div
        className='absolute inset-0 bg-black/80 backdrop-blur-sm'
        onClick={closeModal}
      />

      {/* Panel */}
      <div className='relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-white/10 bg-[#0D0D0D] shadow-2xl shadow-black/60 overflow-hidden'>

        {/* ── Header ── */}
        <div className='shrink-0 flex items-start justify-between px-6 pt-6 pb-4 border-b border-white/10'>
          <div>
            <p className={`text-amber-400 text-[10px] tracking-[0.25em] uppercase font-semibold mb-1 ${openSans.className}`}>
              JSW 2027 · Inaugural Cohort
            </p>
            <h2 className={`text-xl font-bold text-white ${playfairDisplay.className}`}>
              {submitted ? 'Application Received' : 'Application Form'}
            </h2>
          </div>
          <button
            onClick={closeModal}
            className='text-white/40 hover:text-white transition-colors p-1 mt-1'
            aria-label='Close'
          >
            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
            </svg>
          </button>
        </div>

        {submitted ? (
          <ConfirmationScreen onClose={closeModal} />
        ) : (
          <>
            {/* ── Progress ── */}
            <div className='shrink-0 px-6 pt-4 pb-3 border-b border-white/10'>
              <div className='flex items-center gap-1.5 mb-2'>
                {STEPS.map((s) => (
                  <div
                    key={s.id}
                    className={`h-1 flex-1 rounded-full transition-all ${s.id < step ? 'bg-amber-400' : s.id === step ? 'bg-amber-400/60' : 'bg-white/10'
                      }`}
                  />
                ))}
              </div>
              <div className='flex justify-between'>
                <span className={`text-white/60 text-xs ${openSans.className}`}>
                  Step {step} of {STEPS.length} · {STEPS[step - 1].label}
                </span>
                <span className={`text-white/40 text-xs ${openSans.className}`}>
                  {Math.round((step / STEPS.length) * 100)}%
                </span>
              </div>
            </div>

            {/* ── Scrollable body ── */}
            <div ref={scrollRef} className='flex-1 overflow-y-auto px-6 py-6 space-y-5'>
              {step === 1 && <StepA form={form} set={set} setCheck={setCheck} errors={errors} />}
              {step === 2 && <StepB form={form} set={set} errors={errors} />}
              {step === 3 && <StepC form={form} set={set} setFile={setFile} errors={errors} />}
              {step === 4 && <StepD form={form} setFile={setFile} errors={errors} />}
              {step === 5 && <StepE form={form} set={set} errors={errors} />}
              {step === 6 && <StepF form={form} set={set} setCheck={setCheck} errors={errors} />}
              {step === 7 && <StepG form={form} set={set} setCheck={setCheck} errors={errors} />}
            </div>

            {submitError && (
              <div className={`shrink-0 px-6 py-2.5 bg-red-500/10 border-t border-red-500/30 text-red-400 text-xs text-center ${openSans.className}`}>
                {submitError}
              </div>
            )}

            {/* ── Footer nav ── */}
            <div className='shrink-0 flex items-center justify-between px-6 py-4 border-t border-white/10 bg-black/20'>
              <button
                onClick={prev}
                disabled={step === 1 || isSubmitting}
                className={`flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed ${openSans.className}`}
              >
                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
                </svg>
                Back
              </button>

              <span className={`text-white/30 text-xs ${openSans.className}`}>
                All fields marked * are required
              </span>

              <button
                onClick={next}
                disabled={isSubmitting}
                className={`flex items-center gap-2 text-sm font-bold px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${openSans.className}`}
              >
                {step === STEPS.length
                  ? isSubmitting
                    ? 'Submitting...'
                    : 'Submit Application'
                  : 'Continue'}
                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Confirmation ─────────────────────────────────────────────────────────────

function ConfirmationScreen({ onClose }: { onClose: () => void }) {
  return (
    <div className='flex-1 flex flex-col items-center justify-center text-center px-8 py-12'>
      <div className='w-16 h-16 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mb-6'>
        <svg className='w-8 h-8 text-amber-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
        </svg>
      </div>
      <h3 className={`text-2xl font-bold text-white mb-3 ${playfairDisplay.className}`}>
        Thank you.
      </h3>
      <p className={`text-white/70 text-sm leading-relaxed mb-2 max-w-sm ${openSans.className}`}>
        Your application has been received. Keep your acknowledgement email and check your inbox for written assessment instructions.
      </p>
      <p className={`text-amber-400/80 text-sm font-semibold mb-8 ${openSans.className}`}>
        Decisions will be communicated on 23 December 2026.
      </p>
      <button
        onClick={onClose}
        className={`inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm px-7 py-3 rounded-full transition-all hover:scale-105 ${openSans.className}`}
      >
        Close
      </button>
    </div>
  );
}

// ─── Error helper ─────────────────────────────────────────────────────────────

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className={`text-red-400 text-xs mt-1 ${openSans.className}`}>{msg}</p>;
}

// ─── STEP A — Personal & eligibility ─────────────────────────────────────────

function StepA({
  form, set, setCheck, errors,
}: {
  form: FormData;
  set: (f: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  setCheck: (f: keyof FormData) => (e: ChangeEvent<HTMLInputElement>) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className='space-y-5'>
      <SectionHeading letter='A' title='Personal & Eligibility Details' />

      <Field label='Full legal name *' error={errors.fullLegalName}>
        <input className={inputCls} placeholder='As it appears on your ID' value={form.fullLegalName} onChange={set('fullLegalName')} />
      </Field>

      <Field label='Preferred name' error={errors.preferredName}>
        <input className={inputCls} placeholder='What you like to be called (optional)' value={form.preferredName} onChange={set('preferredName')} />
      </Field>

      <Field label='Date of birth *' error={errors.dateOfBirth}>
        <input type='date' className={inputCls} value={form.dateOfBirth} onChange={set('dateOfBirth')} max='2009-01-11' />
      </Field>

      <Field label='Email address *' error={errors.email}>
        <input type='email' className={inputCls} placeholder='you@example.com' value={form.email} onChange={set('email')} />
      </Field>

      <Field label='WhatsApp number (include country code) *' error={errors.whatsapp}>
        <input type='tel' className={inputCls} placeholder='+234 800 000 0000' value={form.whatsapp} onChange={set('whatsapp')} />
      </Field>

      <Field label='Country and city / state of residence *' error={errors.countryCity}>
        <input className={inputCls} placeholder='e.g. Nigeria, Lagos' value={form.countryCity} onChange={set('countryCity')} />
      </Field>

      <Field label='Highest educational qualification *' error={errors.highestQualification}>
        <select className={selectCls} value={form.highestQualification} onChange={set('highestQualification')}>
          <option value=''>Select…</option>
          {['Secondary / O-Level', 'Diploma / HND', "Bachelor's degree", "Master's degree", 'Doctorate / PhD', 'Professional qualification', 'Other'].map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
      </Field>

      <Field label='Current occupation or primary engagement *' error={errors.currentOccupation}>
        <input className={inputCls} placeholder='e.g. Software engineer, Student, Pastor' value={form.currentOccupation} onChange={set('currentOccupation')} />
      </Field>

      <Field label='Organisation, institution or school' error={errors.organisation}>
        <input className={inputCls} placeholder='Optional' value={form.organisation} onChange={set('organisation')} />
      </Field>

      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
        <Field label='I confirm I will be at least 18 on 11 January 2027 *' error={errors.confirmAge}>
          <RadioGroup
            name='confirmAge'
            value={form.confirmAge}
            onChange={set('confirmAge')}
            options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]}
          />
        </Field>

        <Field label='I identify as a Christian *' error={errors.identifyChristian}>
          <RadioGroup
            name='identifyChristian'
            value={form.identifyChristian}
            onChange={set('identifyChristian')}
            options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]}
          />
        </Field>
      </div>
    </div>
  );
}

// ─── STEP B — Pathway ────────────────────────────────────────────────────────

function StepB({
  form, set, errors,
}: {
  form: FormData;
  set: (f: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  errors: Record<string, string>;
}) {
  const pathways = [
    { value: 'governance', label: 'Governance, Strategy and Administration' },
    { value: 'creativity', label: 'Creativity, Innovation and Enterprise' },
    { value: 'ministry', label: 'Ministry, Biblical Scholarship and Multiplication' },
  ];
  return (
    <div className='space-y-5'>
      <SectionHeading letter='B' title='Pathway Selection' />

      <Field label='Choose ONE preferred pathway *' error={errors.pathway}>
        <div className='space-y-2'>
          {pathways.map((p) => (
            <label
              key={p.value}
              className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${form.pathway === p.value
                  ? 'border-amber-400 bg-amber-400/10 text-white'
                  : 'border-white/15 bg-white/5 text-white/70 hover:border-white/30'
                } ${openSans.className}`}
            >
              <input
                type='radio'
                name='pathway'
                value={p.value}
                checked={form.pathway === p.value}
                onChange={set('pathway')}
                className='hidden'
              />
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${form.pathway === p.value ? 'border-amber-400' : 'border-white/30'
                  }`}
              >
                {form.pathway === p.value && (
                  <span className='w-2 h-2 rounded-full bg-amber-400' />
                )}
              </span>
              <span className='text-sm font-medium'>{p.label}</span>
            </label>
          ))}
        </div>
      </Field>

      <Field
        label='Why have you chosen this pathway? * (100–150 words)'
        error={errors.whyPathway}
        footer={<WordCounter value={form.whyPathway} min={100} max={150} />}
      >
        <textarea
          rows={6}
          className={textareaCls}
          placeholder='Explain your reasons for selecting this pathway…'
          value={form.whyPathway}
          onChange={set('whyPathway')}
        />
      </Field>

      <Field
        label='What relevant experience or exposure do you have? * (up to 150 words)'
        error={errors.relevantExperience}
        footer={<WordCounter value={form.relevantExperience} min={1} max={150} />}
      >
        <textarea
          rows={5}
          className={textareaCls}
          placeholder='No prior professional experience is required. Share what you have…'
          value={form.relevantExperience}
          onChange={set('relevantExperience')}
        />
      </Field>
    </div>
  );
}

// ─── STEP C — Intent ─────────────────────────────────────────────────────────

function StepC({
  form, set, setFile, errors,
}: {
  form: FormData;
  set: (f: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  setFile: (f: 'letterOfIntent' | 'introVideo') => (e: ChangeEvent<HTMLInputElement>) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className='space-y-5'>
      <SectionHeading letter='C' title='Intent & Motivation' />

      <Field
        label='Why are you applying to JSW at this stage? * (100–150 words)'
        error={errors.whyApplying}
        footer={<WordCounter value={form.whyApplying} min={100} max={150} />}
      >
        <textarea
          rows={6}
          className={textareaCls}
          placeholder='Be specific about your current stage of life and what brought you here now…'
          value={form.whyApplying}
          onChange={set('whyApplying')}
        />
      </Field>

      <Field label='Personal letter of intent * (PDF, max 2 pages)' error={errors.letterOfIntent}>
        <FileUpload
          accept='.pdf'
          file={form.letterOfIntent}
          onChange={setFile('letterOfIntent')}
          hint='Address: why JSW, your learning goals, pathway relevance, planned application and readiness to commit.'
          icon='📄'
        />
      </Field>

      <InfoBox>
        <strong>Letter of intent guidance:</strong> Up to two pages, PDF format. Cover why JSW, your learning goals, why your chosen pathway, how you plan to apply the learning, and your readiness to commit to the full programme.
      </InfoBox>
    </div>
  );
}

// ─── STEP D — Video ──────────────────────────────────────────────────────────

function StepD({
  form, setFile, errors,
}: {
  form: FormData;
  setFile: (f: 'letterOfIntent' | 'introVideo') => (e: ChangeEvent<HTMLInputElement>) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className='space-y-5'>
      <SectionHeading letter='D' title='One-Minute Introduction Video' />

      <InfoBox>
        <strong>What to cover in your video:</strong>
        <ul className='mt-2 space-y-1 list-none'>
          {[
            'Who are you?',
            'Why JSW?',
            'What practical difference do you hope this education will make?',
          ].map((p) => (
            <li key={p} className='flex gap-2'><span className='text-amber-400'>→</span>{p}</li>
          ))}
        </ul>
        <p className='mt-3 text-white/60 text-xs'>Phone recordings are sufficient. Accent, equipment quality and editing are not evaluated. Maximum 60 seconds · MP4 or MOV · Max 100 MB. Do not send video links — direct upload only.</p>
      </InfoBox>

      <Field label='Upload your introduction video * (MP4 or MOV, max 60 s, max 100 MB)' error={errors.introVideo}>
        <FileUpload
          accept='video/mp4,video/quicktime,.mp4,.mov'
          file={form.introVideo}
          onChange={setFile('introVideo')}
          hint='Accepted formats: MP4, MOV. Maximum file size: 100 MB.'
          icon='🎬'
        />
      </Field>
    </div>
  );
}

// ─── STEP E — Written responses ───────────────────────────────────────────────

function StepE({
  form, set, errors,
}: {
  form: FormData;
  set: (f: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className='space-y-6'>
      <SectionHeading letter='E' title='Initial Written Responses' />
      <InfoBox>
        These responses are part of the application review component. They are <strong>not</strong> the separate written assessment you will receive if shortlisted.
      </InfoBox>

      <Field
        label="Genesis 41 — What does Joseph's response teach about spiritual insight, preparation and execution? * (150–200 words)"
        error={errors.genesis41Response}
        footer={<WordCounter value={form.genesis41Response} min={150} max={200} />}
      >
        <textarea
          rows={8}
          className={textareaCls}
          placeholder="Reflect on Genesis 41 and what Joseph demonstrates about understanding God's intentions and acting on them…"
          value={form.genesis41Response}
          onChange={set('genesis41Response')}
        />
      </Field>

      <Field
        label='Describe one real problem in your community, workplace or ministry. How would you investigate, address and measure it? * (150–200 words)'
        error={errors.communityProblem}
        footer={<WordCounter value={form.communityProblem} min={150} max={200} />}
      >
        <textarea
          rows={8}
          className={textareaCls}
          placeholder='Be specific. Name the problem, describe your approach, and explain how you would know it has been addressed…'
          value={form.communityProblem}
          onChange={set('communityProblem')}
        />
      </Field>

      <Field
        label='Describe a time you received correction, failed or revised your position. What changed? * (100–150 words)'
        error={errors.correctionReflection}
        footer={<WordCounter value={form.correctionReflection} min={100} max={150} />}
      >
        <textarea
          rows={6}
          className={textareaCls}
          placeholder='Be honest and specific about the experience and what it produced in you…'
          value={form.correctionReflection}
          onChange={set('correctionReflection')}
        />
      </Field>
    </div>
  );
}

// ─── STEP F — Availability ────────────────────────────────────────────────────

function StepF({
  form, set, setCheck, errors,
}: {
  form: FormData;
  set: (f: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  setCheck: (f: keyof FormData) => (e: ChangeEvent<HTMLInputElement>) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className='space-y-5'>
      <SectionHeading letter='F' title='Availability & Commitment' />

      <Field label='Can you attend live online classes every Tuesday, Wednesday and Thursday, 7:30–9:00 pm WAT, January–June 2027? *' error={errors.canAttendLive}>
        <RadioGroup
          name='canAttendLive'
          value={form.canAttendLive}
          onChange={set('canAttendLive')}
          options={[
            { value: 'Yes', label: 'Yes' },
            { value: 'No', label: 'No' },
            { value: 'Need clarification', label: 'Need clarification' },
          ]}
        />
      </Field>

      <Field label='Can you complete independent assignments and collaborative pathway projects outside class time? *' error={errors.canCompleteAssignments}>
        <RadioGroup
          name='canCompleteAssignments'
          value={form.canCompleteAssignments}
          onChange={set('canCompleteAssignments')}
          options={[
            { value: 'Yes', label: 'Yes' },
            { value: 'No', label: 'No' },
          ]}
        />
      </Field>

      <Field label='Do you have a suitable device and reasonably reliable internet access? *' error={errors.hasDevice}>
        <RadioGroup
          name='hasDevice'
          value={form.hasDevice}
          onChange={set('hasDevice')}
          options={[
            { value: 'Yes', label: 'Yes' },
            { value: 'Not consistently', label: 'Not consistently' },
            { value: 'Need accommodation', label: 'Need accommodation' },
          ]}
        />
      </Field>

      <Field
        label='How will you manage other responsibilities to participate consistently? * (100–150 words)'
        error={errors.manageResponsibilities}
        footer={<WordCounter value={form.manageResponsibilities} min={100} max={150} />}
      >
        <textarea
          rows={6}
          className={textareaCls}
          placeholder='Describe your plan for managing work, family or other commitments alongside this programme…'
          value={form.manageResponsibilities}
          onChange={set('manageResponsibilities')}
        />
      </Field>

      <div className={`p-4 rounded-xl border ${errors.understandsFree ? 'border-red-500/40 bg-red-500/5' : 'border-white/15 bg-white/5'}`}>
        <CheckField
          label='I understand the programme is free but requires consistent attendance, submission of assignments and personal accountability *'
          checked={form.understandsFree}
          onChange={setCheck('understandsFree')}
          error={errors.understandsFree}
        />
      </div>
    </div>
  );
}

// ─── STEP G — Referral & Declarations ────────────────────────────────────────

function StepG({
  form, set, setCheck, errors,
}: {
  form: FormData;
  set: (f: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  setCheck: (f: keyof FormData) => (e: ChangeEvent<HTMLInputElement>) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className='space-y-6'>
      <SectionHeading letter='G' title='Referral & Optional Context' />

      <Field label='How did you hear about JSW?' error={errors.howHeard}>
        <select className={selectCls} value={form.howHeard} onChange={set('howHeard')}>
          <option value=''>Select…</option>
          {['WTK (Worship the King)', 'CVN website', 'Instagram', 'WhatsApp', 'Referral / word of mouth', 'Other'].map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
      </Field>

      <Field label='Are there accessibility or participation accommodations we should consider? (Optional)' error={errors.accommodations}>
        <textarea
          rows={3}
          className={textareaCls}
          placeholder='Please describe any accessibility needs or participation requirements. You are not required to share medical diagnoses.'
          value={form.accommodations}
          onChange={set('accommodations')}
        />
      </Field>

      <SectionHeading letter='H' title='Declaration & Privacy' />

      <div className='space-y-3'>
        <div className={`p-4 rounded-xl border ${errors.certifyTruthful ? 'border-red-500/40 bg-red-500/5' : 'border-white/15 bg-white/5'}`}>
          <CheckField
            label='I certify that this application is truthful and substantially my own work *'
            checked={form.certifyTruthful}
            onChange={setCheck('certifyTruthful')}
            error={errors.certifyTruthful}
          />
        </div>

        <div className={`p-4 rounded-xl border ${errors.readPrivacyNotice ? 'border-red-500/40 bg-red-500/5' : 'border-white/15 bg-white/5'}`}>
          <CheckField
            label={<span>I have read the <a href='#privacy' className='text-amber-400 underline underline-offset-2'>JSW Applicant Privacy Notice</a> *</span>}
            checked={form.readPrivacyNotice}
            onChange={setCheck('readPrivacyNotice')}
            error={errors.readPrivacyNotice}
          />
        </div>

        <div className={`p-4 rounded-xl border ${errors.consentProcessing ? 'border-red-500/40 bg-red-500/5' : 'border-white/15 bg-white/5'}`}>
          <CheckField
            label='I consent to processing of my application, including my stated Christian affiliation, written responses and video, for admissions purposes as described in the Privacy Notice *'
            checked={form.consentProcessing}
            onChange={setCheck('consentProcessing')}
            error={errors.consentProcessing}
          />
        </div>

        <div className='p-4 rounded-xl border border-white/15 bg-white/5'>
          <CheckField
            label='I agree to receive admissions-related WhatsApp messages (optional — email remains the official channel)'
            checked={form.agreeWhatsApp}
            onChange={setCheck('agreeWhatsApp')}
          />
        </div>

        <div className='p-4 rounded-xl border border-white/15 bg-white/5'>
          <CheckField
            label='I agree to receive future JSW/CVN programme marketing (optional — not required for admission)'
            checked={form.agreeMarketing}
            onChange={setCheck('agreeMarketing')}
          />
        </div>
      </div>

      <InfoBox>
        Submission of this form is not an offer of admission. Official admission decisions will be communicated on <strong>23 December 2026</strong> using the verified CVN email address.
      </InfoBox>
    </div>
  );
}

// ─── Shared sub-components ────────────────────────────────────────────────────

function SectionHeading({ letter, title }: { letter: string; title: string }) {
  return (
    <div className='flex items-center gap-3 pb-2 border-b border-white/10'>
      <span className={`w-7 h-7 rounded-full bg-amber-400/20 text-amber-400 text-xs font-bold flex items-center justify-center ${openSans.className}`}>
        {letter}
      </span>
      <h3 className={`text-white font-semibold ${playfairDisplay.className}`}>{title}</h3>
    </div>
  );
}

function Field({
  label, error, children, footer,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      {children}
      {footer}
      <FieldError msg={error} />
    </div>
  );
}

function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div className={`p-4 rounded-xl border border-amber-400/20 bg-amber-400/5 text-white/70 text-sm leading-relaxed ${openSans.className}`}>
      {children}
    </div>
  );
}

function RadioGroup({
  name, value, onChange, options,
}: {
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className='flex flex-wrap gap-2'>
      {options.map((o) => (
        <label
          key={o.value}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border cursor-pointer text-sm transition-all ${value === o.value
              ? 'border-amber-400 bg-amber-400/10 text-white font-semibold'
              : 'border-white/15 bg-white/5 text-white/60 hover:border-white/30'
            } ${openSans.className}`}
        >
          <input
            type='radio'
            name={name}
            value={o.value}
            checked={value === o.value}
            onChange={onChange}
            className='hidden'
          />
          {o.label}
        </label>
      ))}
    </div>
  );
}

function CheckField({
  label, checked, onChange, error,
}: {
  label: React.ReactNode;
  checked: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <>
      <label className={`flex gap-3 cursor-pointer ${openSans.className}`}>
        <span
          className={`shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors mt-0.5 ${checked ? 'border-amber-400 bg-amber-400' : 'border-white/30 bg-transparent'
            }`}
        >
          {checked && (
            <svg className='w-3 h-3 text-black' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={3} d='M5 13l4 4L19 7' />
            </svg>
          )}
        </span>
        <input type='checkbox' checked={checked} onChange={onChange} className='hidden' />
        <span className='text-white/80 text-sm leading-snug'>{label}</span>
      </label>
      <FieldError msg={error} />
    </>
  );
}

function FileUpload({
  accept, file, onChange, hint, icon,
}: {
  accept: string;
  file: File | null;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  hint: string;
  icon: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div>
      <input
        ref={inputRef}
        type='file'
        accept={accept}
        onChange={onChange}
        className='hidden'
      />
      <button
        type='button'
        onClick={() => inputRef.current?.click()}
        className={`w-full border-2 border-dashed rounded-xl p-6 text-center transition-all ${file
            ? 'border-amber-400/40 bg-amber-400/5'
            : 'border-white/15 hover:border-white/30 bg-white/5'
          }`}
      >
        <div className='text-3xl mb-2'>{file ? '✅' : icon}</div>
        {file ? (
          <div>
            <p className={`text-white font-semibold text-sm mb-1 ${openSans.className}`}>{file.name}</p>
            <p className={`text-white/50 text-xs ${openSans.className}`}>
              {(file.size / 1024 / 1024).toFixed(2)} MB · Click to replace
            </p>
          </div>
        ) : (
          <div>
            <p className={`text-white/70 font-semibold text-sm mb-1 ${openSans.className}`}>Click to upload</p>
            <p className={`text-white/40 text-xs ${openSans.className}`}>{hint}</p>
          </div>
        )}
      </button>
    </div>
  );
}

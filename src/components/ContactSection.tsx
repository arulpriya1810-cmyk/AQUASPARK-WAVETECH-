import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { INQUIRY_AUDIENCE_OPTIONS, type InquiryRole } from '../data/content';
import {
  createSubmittedInquiry,
  hasValidationErrors,
  validateInquiryForm,
  type InquiryFormData,
  type InquiryValidationErrors,
  type SubmittedInquiry,
} from '../utils/inquiry';

interface ContactSectionProps {
  selectedRole: InquiryRole;
  onSelectRole: (role: InquiryRole) => void;
}

const INITIAL_FORM = (role: InquiryRole): InquiryFormData => ({
  fullName: '',
  email: '',
  role,
  organization: '',
  message: '',
});

export function ContactSection({ selectedRole, onSelectRole }: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>(() => INITIAL_FORM(selectedRole));
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedHistory, setSubmittedHistory] = useState<SubmittedInquiry[]>([]);
  const [latestSubmission, setLatestSubmission] = useState<SubmittedInquiry | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleRolePresetClick = (role: InquiryRole) => {
    onSelectRole(role);
    setFormData((prev) => ({ ...prev, role }));
    if (latestSubmission) {
      setLatestSubmission(null);
    }
    setErrors((prev) => ({ ...prev, role: undefined }));
    nameInputRef.current?.focus();
  };

  const handleFieldChange = <K extends keyof InquiryFormData>(
    field: K,
    value: InquiryFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'role') {
      onSelectRole(value as InquiryRole);
    }
    if (errors[field as keyof InquiryValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm(formData);

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const nextRecord = createSubmittedInquiry(formData, submittedHistory.length + 1);
    setSubmittedHistory((prev) => [nextRecord, ...prev]);
    setLatestSubmission(nextRecord);
    setErrors({});
  };

  const handleResetForm = () => {
    setLatestSubmission(null);
    setFormData(INITIAL_FORM(selectedRole));
    setErrors({});
  };

  const activeAudience =
    INQUIRY_AUDIENCE_OPTIONS.find((item) => item.value === formData.role) ??
    INQUIRY_AUDIENCE_OPTIONS[0];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#081C2E] text-white"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#9FE2E8]">Contact & Inquiries</p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.015em] text-white leading-[1.18]"
            >
              Connect with the AquaSpark WaveTech journey.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-300">
              We welcome encouraging conversations from schools, academic mentors, sustainability
              collaborators, and community supporters interested in coastal clean-tech education and
              student innovation.
            </p>

            <div className="mt-8">
              <p className="text-xs font-medium text-[#9FE2E8] tracking-wide">
                Select how you are reaching out
              </p>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {INQUIRY_AUDIENCE_OPTIONS.map((option) => {
                  const isSelected = formData.role === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleRolePresetClick(option.value)}
                      aria-pressed={isSelected}
                      className={`text-left px-4 py-3 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9FE2E8] ${
                        isSelected
                          ? 'bg-[#0D7C86] border-[#169BA7] text-white'
                          : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <span className="block text-sm font-semibold whitespace-nowrap truncate">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {activeAudience.promptHint}
              </p>
            </div>

            {submittedHistory.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-xs font-medium text-[#9FE2E8] tabular-nums">
                  {submittedHistory.length}{' '}
                  {submittedHistory.length === 1 ? 'inquiry prepared' : 'inquiries prepared'} in
                  this session
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Latest reference: {submittedHistory[0].referenceId} ({submittedHistory[0].roleLabel})
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white text-[#081C2E] rounded-2xl p-6 sm:p-8 lg:p-10">
              {latestSubmission ? (
                <div role="status" aria-live="polite" className="py-2">
                  <div className="flex items-center gap-3 text-[#0D7C86]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-bold text-[#081C2E]">
                      Inquiry recorded
                    </h3>
                  </div>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475C6E]">
                    Thank you, <span className="font-semibold text-[#081C2E]">{latestSubmission.fullName}</span>.
                    Your note for Harish A S and AquaSpark WaveTech has been formatted and recorded
                    for this session.
                  </p>

                  <dl className="mt-6 p-5 rounded-xl bg-[#F6F9FB] space-y-3 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#556B7D]">Reference ID</dt>
                      <dd className="font-semibold text-[#081C2E] tabular-nums">
                        {latestSubmission.referenceId}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#556B7D]">Connection Type</dt>
                      <dd className="font-medium text-[#081C2E]">{latestSubmission.roleLabel}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#556B7D]">Reply Email</dt>
                      <dd className="font-medium text-[#081C2E]">{latestSubmission.email}</dd>
                    </div>
                    {latestSubmission.organization && (
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt className="text-[#556B7D]">Organization</dt>
                        <dd className="font-medium text-[#081C2E]">
                          {latestSubmission.organization}
                        </dd>
                      </div>
                    )}
                    <div className="pt-3 border-t border-[#DCE6EE]">
                      <dt className="text-[#556B7D] mb-1">Message Summary</dt>
                      <dd className="text-[#2C4254] leading-relaxed">{latestSubmission.message}</dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0D7C86] hover:bg-[#095E66] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081C2E]"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#081C2E]">
                      Send an inquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#556B7D]">
                      Share your background and how you would like to engage with AquaSpark
                      WaveTech.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-medium text-[#081C2E] mb-1.5"
                      >
                        Full name <span className="text-[#0D7C86]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="inquiry-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'inquiry-name-error' : undefined}
                        placeholder="Your full name"
                        className={`w-full px-3.5 py-2.5 text-sm text-[#081C2E] bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0D7C86] ${
                          errors.fullName ? 'border-[#B42318]' : 'border-[#C9D7E2]'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="inquiry-name-error"
                          role="alert"
                          className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#B42318]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-medium text-[#081C2E] mb-1.5"
                      >
                        Email address <span className="text-[#0D7C86]">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                        placeholder="you@organization.org"
                        className={`w-full px-3.5 py-2.5 text-sm text-[#081C2E] bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0D7C86] ${
                          errors.email ? 'border-[#B42318]' : 'border-[#C9D7E2]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="inquiry-email-error"
                          role="alert"
                          className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#B42318]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-role"
                        className="block text-sm font-medium text-[#081C2E] mb-1.5"
                      >
                        How are you connecting? <span className="text-[#0D7C86]">*</span>
                      </label>
                      <select
                        id="inquiry-role"
                        name="role"
                        value={formData.role}
                        onChange={(e) => handleFieldChange('role', e.target.value as InquiryRole)}
                        aria-invalid={Boolean(errors.role)}
                        className="w-full px-3.5 py-2.5 text-sm text-[#081C2E] bg-white border border-[#C9D7E2] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0D7C86]"
                      >
                        {INQUIRY_AUDIENCE_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-organization"
                        className="block text-sm font-medium text-[#081C2E] mb-1.5"
                      >
                        School or organization <span className="text-[#556B7D] font-normal">(optional)</span>
                      </label>
                      <input
                        id="inquiry-organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={formData.organization}
                        onChange={(e) => handleFieldChange('organization', e.target.value)}
                        placeholder="School, institution, or group"
                        className="w-full px-3.5 py-2.5 text-sm text-[#081C2E] bg-white border border-[#C9D7E2] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0D7C86]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="inquiry-message"
                        className="block text-sm font-medium text-[#081C2E]"
                      >
                        Message <span className="text-[#0D7C86]">*</span>
                      </label>
                      <span className="text-xs text-[#556B7D] tabular-nums">
                        {formData.message.trim().length} / 1,200
                      </span>
                    </div>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                      placeholder="Tell us about your interest in coastal sustainability, mentorship, or student outreach."
                      className={`w-full px-3.5 py-2.5 text-sm text-[#081C2E] bg-white border rounded-lg transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-[#0D7C86] ${
                        errors.message ? 'border-[#B42318]' : 'border-[#C9D7E2]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="inquiry-message-error"
                        role="alert"
                        className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-xs text-[#556B7D]">
                      Public-safe concept inquiry · Please avoid sending sensitive or confidential files.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0D7C86] hover:bg-[#095E66] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081C2E]"
                    >
                      <span>Send Inquiry</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

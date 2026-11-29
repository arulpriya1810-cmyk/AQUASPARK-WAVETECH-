import { INQUIRY_AUDIENCE_OPTIONS, type InquiryRole } from '../data/content';

export interface InquiryFormData {
  fullName: string;
  email: string;
  role: InquiryRole;
  organization: string;
  message: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  email?: string;
  role?: string;
  message?: string;
}

export interface SubmittedInquiry extends InquiryFormData {
  referenceId: string;
  roleLabel: string;
  submittedAt: string;
}

const VALID_ROLES = new Set<string>(INQUIRY_AUDIENCE_OPTIONS.map((item) => item.value));

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeInquiryInput(input: InquiryFormData): InquiryFormData {
  return {
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    role: input.role,
    organization: input.organization.trim(),
    message: input.message.trim(),
  };
}

export function validateInquiryForm(input: InquiryFormData): InquiryValidationErrors {
  const normalized = normalizeInquiryInput(input);
  const errors: InquiryValidationErrors = {};

  if (normalized.fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!normalized.email) {
    errors.email = 'Please provide an email address so we can reply.';
  } else if (!EMAIL_PATTERN.test(normalized.email)) {
    errors.email = 'Please enter a valid email address (for example, name@school.edu).';
  }

  if (!VALID_ROLES.has(normalized.role)) {
    errors.role = 'Please choose how you would like to connect.';
  }

  if (normalized.message.length < 15) {
    errors.message = 'Please share a brief message (at least 15 characters).';
  } else if (normalized.message.length > 1200) {
    errors.message = 'Please keep your message under 1,200 characters.';
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getRoleLabel(role: InquiryRole): string {
  return INQUIRY_AUDIENCE_OPTIONS.find((item) => item.value === role)?.label ?? 'General Inquiry';
}

export function createSubmittedInquiry(
  input: InquiryFormData,
  sequenceNumber: number,
  now: Date = new Date()
): SubmittedInquiry {
  const normalized = normalizeInquiryInput(input);
  const paddedSeq = String(Math.max(1, sequenceNumber)).padStart(3, '0');
  const year = now.getFullYear();

  return {
    ...normalized,
    roleLabel: getRoleLabel(normalized.role),
    referenceId: `ASW-${year}-${paddedSeq}`,
    submittedAt: now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }),
  };
}

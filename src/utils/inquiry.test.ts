import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSubmittedInquiry,
  getRoleLabel,
  hasValidationErrors,
  normalizeInquiryInput,
  validateInquiryForm,
  type InquiryFormData,
} from './inquiry';

const VALID_SAMPLE: InquiryFormData = {
  fullName: '  Dr. Maya Nair  ',
  email: '  Maya.Nair@CoastalSchool.edu ',
  role: 'mentor-advisor',
  organization: '  Marine Science Department  ',
  message: '  I would love to connect regarding coastal sustainability mentorship for students. ',
};

test('normalizeInquiryInput trims whitespace and lowercases email', () => {
  const normalized = normalizeInquiryInput(VALID_SAMPLE);
  assert.equal(normalized.fullName, 'Dr. Maya Nair');
  assert.equal(normalized.email, 'maya.nair@coastalschool.edu');
  assert.equal(normalized.organization, 'Marine Science Department');
  assert.equal(
    normalized.message,
    'I would love to connect regarding coastal sustainability mentorship for students.'
  );
});

test('validateInquiryForm passes for valid inquiry input', () => {
  const errors = validateInquiryForm(VALID_SAMPLE);
  assert.equal(hasValidationErrors(errors), false);
  assert.deepEqual(errors, {});
});

test('validateInquiryForm flags empty required fields clearly', () => {
  const errors = validateInquiryForm({
    fullName: ' ',
    email: '',
    role: 'school-educator',
    organization: '',
    message: 'Too short',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.message);
  assert.equal(errors.role, undefined);
});

test('validateInquiryForm rejects malformed email addresses', () => {
  const errors = validateInquiryForm({
    ...VALID_SAMPLE,
    email: 'not-an-email@invalid',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.email?.includes('valid email'));
});

test('validateInquiryForm rejects messages over 1200 characters', () => {
  const errors = validateInquiryForm({
    ...VALID_SAMPLE,
    message: 'a'.repeat(1201),
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.message?.includes('1,200'));
});

test('createSubmittedInquiry produces deterministic reference ID and role label', () => {
  const fixedDate = new Date('2026-11-29T10:30:00Z');
  const record = createSubmittedInquiry(VALID_SAMPLE, 4, fixedDate);

  assert.equal(record.referenceId, 'ASW-2026-004');
  assert.equal(record.roleLabel, 'Mentor / Advisor');
  assert.equal(record.email, 'maya.nair@coastalschool.edu');
  assert.equal(getRoleLabel('collaborator'), 'Collaborator');
});

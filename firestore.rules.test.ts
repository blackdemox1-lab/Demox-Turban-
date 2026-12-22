import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  FIELD_LIMITS,
  ID_PATTERN,
  LANGUAGE_ID_PATTERN,
  validateSnippetInput,
} from './src/utils/validation';

const RULES_TEXT = fs.readFileSync('firestore.rules', 'utf8');

test('firestore.rules includes default-deny safety net and strict rules_version 2', () => {
  assert.ok(RULES_TEXT.includes("rules_version = '2';"));
  assert.ok(RULES_TEXT.includes('allow read, write: if false;'));
});

test('firestore.rules enforces PII isolation, Master Gate, and Query Enforcer', () => {
  assert.ok(RULES_TEXT.includes('allow list: if false;'));
  assert.ok(RULES_TEXT.includes('request.auth.token.email_verified == true'));
  assert.ok(RULES_TEXT.includes('exists(/databases/$(database)/documents/users/$(userId))'));
  assert.ok(RULES_TEXT.includes('existing().ownerId == request.auth.uid'));
  assert.ok(RULES_TEXT.includes('incoming().createdAt == request.time'));
  assert.ok(RULES_TEXT.includes('incoming().updatedAt == request.time'));
});

test('client validation rejects Dirty Dozen payloads before hitting Firestore', () => {
  assert.equal(ID_PATTERN.test('invalid id with spaces $$$'), false);
  assert.equal(LANGUAGE_ID_PATTERN.test('python/../root'), false);

  const oversized = validateSnippetInput({
    title: 'Overflow',
    mode: 'sandbox',
    languageId: 'python',
    html: '',
    css: '',
    js: '',
    sandboxCode: 'x'.repeat(FIELD_LIMITS.CODE_BUFFER_MAX + 50),
  });
  assert.equal(oversized.ok, false);
});

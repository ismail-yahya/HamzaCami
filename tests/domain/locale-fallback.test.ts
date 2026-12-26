import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  resolveLocaleText,
  SafeHttpUrlSchema,
} from '@/services/domain/locale-fallback';

describe('resolveLocaleText', () => {
  it('returns exact locale value when present', () => {
    const field = { ar: 'عربي', tr: 'Türkçe', en: 'English' };
    assert.equal(resolveLocaleText(field, 'ar'), 'عربي');
    assert.equal(resolveLocaleText(field, 'tr'), 'Türkçe');
    assert.equal(resolveLocaleText(field, 'en'), 'English');
  });

  it('falls back deterministically to Arabic when active locale is missing or blank', () => {
    const field = { ar: 'عربي', tr: '   ', en: '' };
    assert.equal(resolveLocaleText(field, 'tr'), 'عربي');
    assert.equal(resolveLocaleText(field, 'en'), 'عربي');
  });

  it('falls back to Turkish then English when Arabic is absent', () => {
    assert.equal(resolveLocaleText({ tr: 'Türkçe' }, 'en'), 'Türkçe');
    assert.equal(resolveLocaleText({ en: 'English' }, 'ar'), 'English');
  });

  it('returns empty string when all locales are empty', () => {
    assert.equal(resolveLocaleText({}, 'ar'), '');
  });
});

describe('SafeHttpUrlSchema', () => {
  it('accepts http and https URLs', () => {
    assert.equal(SafeHttpUrlSchema.safeParse('https://hamzacami.com').success, true);
    assert.equal(SafeHttpUrlSchema.safeParse('http://example.com').success, true);
  });

  it('rejects javascript: and data: URLs', () => {
    assert.equal(SafeHttpUrlSchema.safeParse('javascript:alert(1)').success, false);
    assert.equal(
      SafeHttpUrlSchema.safeParse('data:text/html,<script>alert(1)</script>').success,
      false,
    );
  });
});

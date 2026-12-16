import { describe, it, expect } from 'vitest';
import { formatClock } from './time';
import { buildMailto, emailjsConfig, validateContact } from './contact';
import { activeSocials, socials, projects, experiences, technologies } from '../content';

describe('formatClock', () => {
  it('formats Lagos time (UTC+1, no DST) in 24h', () => {
    const d = new Date('2026-12-16T23:30:05Z');
    expect(formatClock(d, 'Africa/Lagos')).toEqual({ time: '00:30:05', day: '17/12/2026' });
  });
  it('respects the time zone it is given', () => {
    const d = new Date('2026-06-01T12:00:00Z');
    expect(formatClock(d, 'UTC').time).toBe('12:00:00');
  });
});

describe('emailjsConfig', () => {
  it('returns null unless all three keys are set', () => {
    expect(emailjsConfig({})).toBeNull();
    expect(emailjsConfig({ VITE_EMAILJS_SERVICE_ID: 'a', VITE_EMAILJS_TEMPLATE_ID: 'b' })).toBeNull();
    expect(emailjsConfig({ VITE_EMAILJS_SERVICE_ID: ' ', VITE_EMAILJS_TEMPLATE_ID: 'b', VITE_EMAILJS_PUBLIC_KEY: 'c' })).toBeNull();
  });
  it('returns trimmed keys when complete', () => {
    expect(
      emailjsConfig({ VITE_EMAILJS_SERVICE_ID: ' s ', VITE_EMAILJS_TEMPLATE_ID: 't', VITE_EMAILJS_PUBLIC_KEY: 'k' })
    ).toEqual({ serviceId: 's', templateId: 't', publicKey: 'k' });
  });
});

describe('buildMailto', () => {
  it('encodes subject and body so special characters survive', () => {
    const url = buildMailto('me@x.com', { name: 'Ada & Co', email: 'ada@y.com', message: 'Hi?\nLine 2' });
    expect(url.startsWith('mailto:me@x.com?subject=')).toBe(true);
    const params = new URLSearchParams(url.split('?')[1]);
    expect(params.get('subject')).toBe('Portfolio message from Ada & Co');
    expect(params.get('body')).toBe('Hi?\nLine 2\n\nAda & Co <ada@y.com>');
  });
});

describe('validateContact', () => {
  it('flags each missing or bad field', () => {
    expect(Object.keys(validateContact({ name: ' ', email: 'nope', message: 'short' }))).toEqual([
      'name',
      'email',
      'message',
    ]);
  });
  it('accepts a complete message', () => {
    expect(validateContact({ name: 'Ada', email: 'ada@y.com', message: 'Hello there, a role for you.' })).toEqual({});
  });
});

describe('content', () => {
  it('hides socials without a url', () => {
    const ids = activeSocials([
      { id: 'x', url: '' },
      { id: 'github', url: 'https://github.com/a' },
      { id: 'linkedin', url: '   ' },
    ]).map((s) => s.id);
    expect(ids).toEqual(['github']);
  });
  it('lists X and LinkedIn so they appear once filled in', () => {
    expect(socials.map((s) => s.id)).toEqual(expect.arrayContaining(['x', 'linkedin']));
  });
  it('has unique project slugs and complete experience entries', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const e of experiences) {
      expect(e.points.length).toBeGreaterThan(0);
      expect(e.role && e.company && e.start && e.end).toBeTruthy();
    }
  });
  it('gives every project known art and https links', () => {
    const known = ['trading', 'pipeline', 'matching', 'github', 'copilot', 'o2c', 'invoice'];
    for (const p of projects) {
      expect(known, p.slug).toContain(p.art);
      expect(Array.isArray(p.links), p.slug).toBe(true);
      for (const l of p.links) expect(l.url, p.slug).toMatch(/^https:\/\//);
    }
  });
  it('only references icons that simple-icons ships', async () => {
    const icons = await import('simple-icons');
    for (const t of technologies) expect(icons[t.icon], t.name).toBeDefined();
  });
});

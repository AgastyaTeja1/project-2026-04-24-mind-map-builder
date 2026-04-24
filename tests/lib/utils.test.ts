import { cn, formatDate, truncate, generateId } from '../../src/lib/utils';

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('handles conditional classes', () => {
    expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz');
  });

  it('resolves tailwind conflicts', () => {
    expect(cn('p-4', 'p-6')).toBe('p-6');
  });
});

describe('formatDate', () => {
  it('formats a date string', () => {
    const iso = '2024-01-15T12:00:00.000Z';
    const result = formatDate(iso);
    expect(result).toContain('Jan');
    expect(result).toContain('2024');
  });
});

describe('truncate', () => {
  it('returns string unchanged when under limit', () => {
    expect(truncate('Hello', 10)).toBe('Hello');
  });

  it('truncates string with ellipsis', () => {
    const result = truncate('Hello World', 8);
    expect(result).toBe('Hello...');
    expect(result.length).toBe(8);
  });

  it('handles exact length', () => {
    expect(truncate('Hello', 5)).toBe('Hello');
  });
});

describe('generateId', () => {
  it('generates non-empty strings', () => {
    const id = generateId();
    expect(id).toBeTruthy();
    expect(typeof id).toBe('string');
  });

  it('generates unique ids', () => {
    const ids = new Set(Array.from({ length: 100 }, () => generateId()));
    expect(ids.size).toBe(100);
  });
});

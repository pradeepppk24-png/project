import { describe, expect, it } from 'vitest';
import { InitialsPipe } from './initials.pipe';

describe('InitialsPipe', () => {
  const pipe = new InitialsPipe();

  it('returns the first letter of each name', () => {
    expect(pipe.transform('Aarav', 'Kumar')).toBe('AK');
  });

  it('returns an empty string when the names are empty', () => {
    expect(pipe.transform('', '')).toBe('');
  });
});

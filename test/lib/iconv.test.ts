import { describe, expect, test } from 'vitest';
import iconv from '../../src/lib/iconv.js';

describe('iconv', () => {
  test('characters with accents should be converted to ibus ascii', () => {
    const result = iconv.utf8_ibusascii('Räksmörgås');
    expect(result).toBe('R\xa4ksm\xa5rgas');
  });
  test('remove diacriticals', () => {
    const result = iconv.utf8_ibusascii(`Plus ça change, plus c'est la même chose. 42!`);
    expect(result).toBe(`Plus ca change, plus c'est la meme chose. 42!`);
  });
  test('decomposed (NFD) characters should map to native MID glyphs', () => {
    expect(iconv.utf8_ibusascii('Hinter dem Hügel'.normalize('NFD'))).toBe('Hinter dem H\xa6gel');
    expect(iconv.utf8_ibusascii('Räksmörgås'.normalize('NFD'))).toBe('R\xa4ksm\xa5rgas');
    expect(iconv.utf8_ibusascii('Straße ÄÖÜ'.normalize('NFD'))).toBe('Stra\xa0e \xa1\xa2\xa3');
  });
  test('unsupported accented characters fall back to the base letter', () => {
    expect(iconv.utf8_ibusascii('Åland Ørsted x\u0308')).toBe('Aland Orsted x');
  });
});

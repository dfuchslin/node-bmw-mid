// See character mapping: https://github.com/dfuchslin/midpixels
import latinize from 'latinize';

const unknown = '\xc3';
const mapping: Record<string, string> = {
  ß: '\xa0',
  Ä: '\xa1',
  Ö: '\xa2',
  Ü: '\xa3',
  ä: '\xa4',
  ö: '\xa5',
  ü: '\xa6',
  Æ: 'AE',
  æ: 'ae',
  Ø: 'O',
  ø: 'o',
};

// Combining diacritical marks left over after NFC have no precomposed form; drop them and keep the base letter.
const combiningMark = /[\u0300-\u036f]/;

const utf8_ibusascii = (input: string): string => {
  // Roon may deliver decomposed (NFD) text, e.g. 'u' + U+0308 instead of 'ü'.
  const text = input.normalize('NFC');
  const result: string[] = [];
  let i = 0;
  while (i < text.length) {
    const char = text.charAt(i++);
    if (combiningMark.test(char)) {
      continue;
    } else if (char.charCodeAt(0) < 128) {
      result.push(char);
    } else if (mapping[char]) {
      result.push(mapping[char]);
    } else {
      result.push(latinize.characters[char] ?? unknown);
    }
  }
  return result.join('');
};

export default {
  utf8_ibusascii,
};

import { describe, expect, it } from 'vitest';
import { linkSegments } from './yaml-data';

describe('linkSegments', () => {
  it('leaves text without links as one segment', () => {
    expect(linkSegments('Plain text.')).toEqual([{ text: 'Plain text.' }]);
  });

  it('turns [text](/path) into a link segment', () => {
    expect(linkSegments('Please [contact us](/contact/) to confirm.')).toEqual([
      { text: 'Please ' },
      { text: 'contact us', href: '/contact/' },
      { text: ' to confirm.' },
    ]);
  });

  it('handles several links and links at the edges', () => {
    expect(linkSegments('[A](/a/) and [B](/b/)')).toEqual([
      { text: 'A', href: '/a/' },
      { text: ' and ' },
      { text: 'B', href: '/b/' },
    ]);
  });

  it('only links site-relative paths', () => {
    for (const unsafe of [
      '[x](https://example.com)',
      '[x](//example.com)',
      '[x](javascript:alert(1))',
      '[x](mailto:a@b.c)',
    ]) {
      expect(linkSegments(unsafe)).toEqual([{ text: unsafe }]);
    }
  });
});

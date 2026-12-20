import { toVietnameseSlug } from './slug.util';

describe('toVietnameseSlug', () => {
  it('converts Vietnamese text with diacritics and đ/Đ into clean slugs', () => {
    expect(toVietnameseSlug('Phát động phong trào Đoàn Thanh Niên 2026!')).toBe(
      'phat-dong-phong-trao-doan-thanh-nien-2026',
    );
    expect(toVietnameseSlug('  Đoàn TNCS Hồ Chí Minh — Cơ quan  ')).toBe(
      'doan-tncs-ho-chi-minh-co-quan',
    );
  });
});

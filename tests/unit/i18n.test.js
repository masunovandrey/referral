import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getLanguage, setLanguage, subscribeToLanguage, translate, translateCategory } from '../../src/features/i18n/i18n.js';

describe('i18n', () => {
  beforeEach(() => {
    setLanguage('en');
  });

  it('returns english strings for known keys', () => {
    expect(translate('home.hero.title')).toBe('Referral links in one click');
    expect(translate('home.catalog.copySuccess')).toBe('Referral link is copied');
  });

  it('returns russian strings for known keys', () => {
    setLanguage('ru');

    expect(getLanguage()).toBe('ru');
    expect(translate('home.hero.title')).toBe('Реферальные ссылки в один клик');
    expect(translate('home.catalog.chips.all')).toBe('Все');
  });

  it('returns the key itself for unknown keys', () => {
    expect(translate('missing.key')).toBe('missing.key');
  });

  it('returns english categories unchanged', () => {
    expect(translateCategory('travel')).toBe('travel');
  });

  it('returns russian translations for known categories', () => {
    setLanguage('ru');

    expect(translateCategory('travel')).toBe('Путешествия');
    expect(translateCategory('fintech')).toBe('Финтех');
    expect(translateCategory('e-commerce & marketplaces')).toBe('E-commerce и маркетплейсы');
  });

  it('returns the original category when no translation exists', () => {
    setLanguage('ru');

    expect(translateCategory('unknown-category')).toBe('unknown-category');
  });

  it('falls back to english when an unsupported language is set', () => {
    expect(setLanguage('fr')).toBe('en');
    expect(getLanguage()).toBe('en');
    expect(translate('home.hero.title')).toBe('Referral links in one click');
  });

  it('notifies language subscribers', () => {
    const listener = vi.fn();
    const unsubscribe = subscribeToLanguage(listener);

    setLanguage('en');

    expect(listener).toHaveBeenCalled();
    unsubscribe();
  });
});

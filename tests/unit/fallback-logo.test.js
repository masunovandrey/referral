import { describe, expect, it } from 'vitest';
import { getFallbackLogoColor, getFallbackLogoIcon, getFallbackLogoLetter } from '../../src/features/ui/fallbackLogo.js';

describe('fallbackLogo', () => {
  it('returns a deterministic color for a company name', () => {
    expect(getFallbackLogoColor('Acme')).toBe(getFallbackLogoColor('Acme'));
  });

  it('returns the uppercase first letter of the company name', () => {
    expect(getFallbackLogoLetter('acme')).toBe('A');
  });

  it('returns the travel image icon', () => {
    expect(getFallbackLogoIcon({ companyName: 'Palma Tours', categories: ['travel'] })).toContain('palm.png');
  });

  it('returns the health image icon', () => {
    expect(getFallbackLogoIcon({ companyName: 'Health Co', categories: ['health'] })).toContain('health.png');
  });

  it('returns the insurance image icon', () => {
    expect(getFallbackLogoIcon({ companyName: 'Insure Co', categories: ['insurance'] })).toContain('insurance.png');
  });

  it('returns the food image icon', () => {
    expect(getFallbackLogoIcon({ companyName: 'Burger Co', categories: ['food'] })).toContain('burger.png');
  });

  it('returns the fintech image icon', () => {
    expect(getFallbackLogoIcon({ companyName: 'Acme', categories: ['fintech'] })).toContain('fintech.png');
  });

  it('returns the fashion image icon', () => {
    expect(getFallbackLogoIcon({ companyName: 'Fashion Co', categories: ['fashion & accessories'] })).toContain('fashion.png');
  });

  it('returns the e-commerce image icon', () => {
    expect(getFallbackLogoIcon({ companyName: 'Shop Co', categories: ['e-commerce & marketplaces'] })).toContain('ecommerce.png');
  });

  it('returns the wellness image icon', () => {
    expect(getFallbackLogoIcon({ companyName: 'Wellness Co', categories: ['wellness & fitness'] })).toContain('fitnes.png');
  });

  it('returns the mobility image icon', () => {
    expect(getFallbackLogoIcon({ companyName: 'Mobility Co', categories: ['mobility & transportation'] })).toContain('car.png');
  });

  it('returns a question mark for an empty company name', () => {
    expect(getFallbackLogoLetter('')).toBe('?');
  });
});

import { describe, expect, it } from 'vitest';
import { getCompanyLogoUrl, getFallbackLogoColor, getFallbackLogoIcon, getFallbackLogoLetter, normalizeCompanyDomain, renderCompanyLogo } from '../../src/features/ui/fallbackLogo.js';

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

  it('strips protocol, www, path and query from a company domain', () => {
    expect(normalizeCompanyDomain('https://www.blabla.com/467')).toBe('blabla.com');
    expect(normalizeCompanyDomain('http://blabla.com?ref=1')).toBe('blabla.com');
    expect(normalizeCompanyDomain('www.blabla.com')).toBe('blabla.com');
    expect(normalizeCompanyDomain('  Blabla.COM  ')).toBe('blabla.com');
  });

  it('keeps non-domain company names unchanged', () => {
    expect(normalizeCompanyDomain('  Acme Corp  ')).toBe('Acme Corp');
    expect(normalizeCompanyDomain('')).toBe('');
  });

  it('builds a hunter logo url for a valid domain', () => {
    expect(getCompanyLogoUrl('https://www.blabla.com/467')).toBe('https://logos.hunter.io/blabla.com');
    expect(getCompanyLogoUrl('Blabla.com')).toBe('https://logos.hunter.io/blabla.com');
  });

  it('returns no hunter logo url for a non-domain company name', () => {
    expect(getCompanyLogoUrl('Acme Corp')).toBe('');
  });

  it('renders a hunter logo image with a category fallback', () => {
    const html = renderCompanyLogo({ companyName: 'blabla.com', categories: ['travel'] });

    expect(html).toContain('https://logos.hunter.io/blabla.com');
    expect(html).toContain('company-logo__img');
    expect(html).toContain('palm.png');
  });

  it('renders only the category fallback for a non-domain company name', () => {
    const html = renderCompanyLogo({ companyName: 'Acme', categories: ['food'] });

    expect(html).not.toContain('logos.hunter.io');
    expect(html).toContain('burger.png');
  });
});

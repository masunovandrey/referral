import { describe, expect, it } from 'vitest';
import { setLanguage } from '../../src/features/i18n/i18n.js';
import { renderPublicRows } from '../../src/features/publicRows/publicRows.ui.js';

describe('renderPublicRows', () => {
  it('renders the empty state', () => {
    const html = renderPublicRows([]);

    expect(html).toContain('No referral links are published yet');
    expect(html).not.toContain('Referral catalog');
  });

  it('renders translated category labels', () => {
    setLanguage('ru');

    const html = renderPublicRows([
      {
        companyKey: 'acme',
        companyName: 'Acme',
        categories: ['travel'],
        linkCount: 1
      }
    ]);

    expect(html).toContain('Путешествия');
    expect(html).toContain('Нажми на компанию, чтобы скопировать реферральную ссылку');

    setLanguage('en');
  });

  it('renders company cards without exposing referral links', () => {
    const html = renderPublicRows([
      {
        companyKey: 'acme',
        companyName: 'Acme',
        categories: ['fintech', 'travel'],
        links: [{ referralLink: 'https://acme.example/private-referral' }],
        linkCount: 2
      }
    ]);

    expect(html).toContain('Acme');
    expect(html).toContain('fallback-logo');
    expect(html).toContain('palm.png');
    expect(html).toContain('fintech, travel');
    expect(html).toContain('2 referral links');
    expect(html).toContain('Click a company to copy a random referral link.');
    expect(html).toContain('data-company-key="acme"');
    expect(html).toContain('id="public-catalog-feedback"');
    expect(html).not.toContain('Referral catalog');
    expect(html).not.toContain('https://acme.example/private-referral');
  });
});

import { getFallbackLogoColor, getFallbackLogoIcon, getCategoryIllustration } from '../ui/fallbackLogo.js';
import { translate, translateCategory } from '../i18n/i18n.js';

export function renderPublicRows(groups) {
  if (groups.length === 0) {
    return `
      <div class="placeholder">
        <h2>Referral catalog</h2>
        <p>No referral links are published yet.</p>
      </div>
    `;
  }

  return `
    <section class="public-rows">
      <h2>Referral catalog</h2>
      <p class="catalog-hint">${translate('home.catalog.hint')}</p>
      <div class="public-row-list">
        ${groups
          .map((group) => {
            const illustration = (group.categories ?? [])
              .map((category) => getCategoryIllustration(category))
              .find((src) => Boolean(src));

            const art = illustration
              ? `<span class="public-row-card__art" aria-hidden="true"><img src="${illustration}" alt="" /></span>`
              : '';

            const categoriesText = group.categories.length > 0
              ? group.categories.map(translateCategory).join(', ')
              : 'Uncategorized';

            return `
              <article class="public-row-card">
                ${art}
                <h3>
                  <span class="fallback-logo" style="background-color: ${getFallbackLogoColor(group.companyName)}">${getFallbackLogoIcon(group)}</span>
                  <div class="public-row-card__heading">
                    <button class="company-copy-button" type="button" data-company-key="${escapeHtmlAttribute(group.companyKey)}" title="${escapeHtml(group.companyName)}">
                      <span class="truncate">${escapeHtml(group.companyName)}</span>
                    </button>
                  </div>
                </h3>
                <p>${escapeHtml(categoriesText)} &middot; ${formatLinkCount(group.linkCount)}</p>
              </article>
            `;
          })
          .join('')}
      </div>
      <p id="public-catalog-feedback" class="form-feedback" aria-live="polite"></p>
    </section>
  `;
}

function formatCategories(categories) {
  return categories.length > 0 ? categories.map(translateCategory).join(', ') : 'Uncategorized';
}

function formatLinkCount(linkCount) {
  return `${linkCount} referral ${linkCount === 1 ? 'link' : 'links'}`;
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeHtmlAttribute(value) {
  return escapeHtml(value);
}

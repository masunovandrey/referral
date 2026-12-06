import { getFallbackLogoColor, getFallbackLogoIcon, getFallbackLogoLetter } from '../ui/fallbackLogo.js';
import { translate, translateCategory } from '../i18n/i18n.js';

export function renderHero() {
  return `
    <section class="hero">
      <h1 class="hero__title">${translate('home.hero.title')}</h1>
      <p class="hero__subtitle">${translate('home.hero.subtitle')}</p>
    </section>
  `;
}

export function renderSearchInput({ value = '' } = {}) {
  return `
    <div class="catalog-search__wrapper">
      <svg class="catalog-search__icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <input
        class="catalog-search__input"
        type="search"
        name="query"
        value="${value}"
        placeholder="${translate('home.catalog.search.placeholder')}"
      />
    </div>
  `;
}

export function renderCategoryMenuItems({ categories = [], selectedCategory = '' } = {}) {
  const items = [
    { value: '', label: translate('home.catalog.chips.all') },
    ...categories.map((category) => ({ value: category, label: translateCategory(category) }))
  ];

  return items
    .map(
      (item) => `
        <button
          type="button"
          class="chip${item.value === selectedCategory ? ' chip--active' : ''}"
          data-category="${item.value}"
        >
          ${item.label}
        </button>
      `
    )
    .join('');
}

export function renderCategoryMenu({ categories = [], selectedCategory = '' } = {}) {
  const selectedLabel = selectedCategory ? translateCategory(selectedCategory) : translate('home.catalog.chips.all');

  return `
    <div class="catalog-menu">
      <button
        class="catalog-menu__toggle"
        type="button"
        data-role="category-menu-toggle"
        aria-haspopup="menu"
        aria-expanded="false"
      >
        <span class="catalog-menu__icon" aria-hidden="true">☰</span>
        <span class="catalog-menu__value">${selectedLabel}</span>
        <svg class="catalog-menu__chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      <div class="catalog-menu__dropdown" data-role="category-menu" hidden>
        ${renderCategoryMenuItems({ categories, selectedCategory })}
      </div>
    </div>
  `;
}

export function renderCompanyCards({ groups = [] } = {}) {
  if (groups.length === 0) {
    return renderCatalogEmptyState({});
  }

  const cards = groups.map(
    (group) => `
      <article class="public-row-card">
        <h3>
          <span class="fallback-logo" style="background-color: ${getFallbackLogoColor(group.companyName)}">${getFallbackLogoIcon(group)}</span>
          ${group.companyName}
        </h3>
        <p>${group.categories.map(translateCategory).join(', ')} · ${group.linkCount} referral links</p>
        <button class="public-row-card__action" type="button" data-company-key="${group.companyKey}">Copy</button>
      </article>
    `
  );

  return cards.join('');
}

export function renderCatalogEmptyState({ isLoggedIn = false } = {}) {
  const cta = isLoggedIn
    ? '<a class="action-button" href="#/profile">Add your own link</a>'
    : '';

  return `
    <div class="placeholder catalog-empty">
      <h2>${translate('home.catalog.empty.all')}</h2>
      ${cta}
    </div>
  `;
}

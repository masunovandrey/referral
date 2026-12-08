import { getFallbackLogoColor, getFallbackLogoIcon, getCategoryIllustration } from '../ui/fallbackLogo.js';
import { translate, translateCategory } from '../i18n/i18n.js';

const HERO_ILLUSTRATION_SRC = `${import.meta.env.BASE_URL}redesign/01-hero-referral-illustration.png`;

export function renderHero() {
  const heroTitle = translate('home.hero.title');
  const heroWords = heroTitle.split(' ');
  const heroHeadline = heroWords.slice(0, -2).join(' ');
  const heroHighlighted = heroWords.slice(-2).join(' ');

  return `
    <section class="hero">
      <div class="hero__copy">
        <h1 class="hero__title">${heroHeadline} <span class="hero__title-accent">${heroHighlighted}</span></h1>
        <p class="hero__subtitle">${translate('home.hero.subtitle')}</p>
      </div>
      <div class="hero__art">
        <img class="hero__illustration" src="${HERO_ILLUSTRATION_SRC}" alt="" />
      </div>
    </section>
  `;
}

export function renderSearchInput({ value = '' } = {}) {
  return `
    <div class="catalog-search__wrapper">
      <svg class="catalog-search__icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#8b93ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
        <svg class="catalog-menu__chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8b93ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

  const cards = groups.map((group) => {
    const illustration = (group.categories ?? [])
      .map((category) => getCategoryIllustration(category))
      .find((src) => Boolean(src));

    const art = illustration
      ? `<span class="public-row-card__art" aria-hidden="true"><img src="${illustration}" alt="" /></span>`
      : '';

    const categoriesText = (group.categories ?? []).map(translateCategory).join(', ');

    return `
      <article class="public-row-card">
        ${art}
        <h3>
          <span class="fallback-logo" style="background-color: ${getFallbackLogoColor(group.companyName)}">${getFallbackLogoIcon(group)}</span>
          <button class="company-copy-button" type="button" data-company-key="${group.companyKey}" title="${group.companyName}">
            <span class="truncate">${group.companyName}</span>
          </button>
        </h3>
        <p>${categoriesText} &middot; ${group.linkCount} referral ${group.linkCount === 1 ? 'link' : 'links'}</p>
      </article>
    `;
  });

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

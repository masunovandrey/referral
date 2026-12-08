const FALLBACK_LOGO_COLORS = ['#4f7cff', '#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#10b981'];

export function getFallbackLogoColor(companyName) {
  const normalized = String(companyName ?? '');
  let hash = 0;

  for (let index = 0; index < normalized.length; index += 1) {
    hash = (hash * 31 + normalized.charCodeAt(index)) % 360;
  }

  return FALLBACK_LOGO_COLORS[hash % FALLBACK_LOGO_COLORS.length];
}

const FALLBACK_LOGO_IMAGES = [
  { category: 'travel', fileName: 'palm.png' },
  { category: 'health', fileName: 'health.png' },
  { category: 'insurance', fileName: 'insurance.png' },
  { category: 'food', fileName: 'burger.png' },
  { category: 'fintech', fileName: 'fintech.png' },
  { category: 'fashion & accessories', fileName: 'fashion.png' },
  { category: 'e-commerce & marketplaces', fileName: 'ecommerce.png' },
  { category: 'wellness & fitness', fileName: 'fitnes.png' },
  { category: 'mobility & transportation', fileName: 'car.png' }
];

const CATEGORY_ILLUSTRATIONS = [
  { category: 'mobility & transportation', fileName: '03-mobility-illustration.png' },
  { category: 'fintech', fileName: '04-fintech-illustration.png' },
  { category: 'entertainment', fileName: '05-entertainment-illustration.png' }
];

export function getFallbackLogoIcon({ companyName, categories = [] } = {}) {
  const normalizedCategories = (categories ?? []).map(
    (category) => String(category ?? '').trim().toLowerCase()
  );

  const fallbackLogoImage = FALLBACK_LOGO_IMAGES.find(
    (image) => normalizedCategories.includes(image.category)
  );

  if (fallbackLogoImage) {
    return `<img class="fallback-logo__icon" src="${fallbackLogoImage.fileName}" alt="" />`;
  }

  return getFallbackLogoLetter(companyName);
}

export function getCategoryIllustration(category) {
  const normalizedCategory = String(category ?? '').trim().toLowerCase();
  const illustration = CATEGORY_ILLUSTRATIONS.find(
    (entry) => entry.category === normalizedCategory
  );

  if (!illustration) {
    return '';
  }

  return `${import.meta.env.BASE_URL}redesign/${illustration.fileName}`;
}

export function getFallbackLogoLetter(companyName) {
  const normalized = String(companyName ?? '').trim();

  if (!normalized) {
    return '?';
  }

  return normalized.charAt(0).toUpperCase();
}

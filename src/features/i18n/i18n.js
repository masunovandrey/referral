const dictionaries = {
  en: {
    'home.hero.title': 'Referral links in one click',
    'home.hero.subtitle': 'Choose a company — the link will be copied automatically',
    'home.catalog.search.placeholder': 'Search by company or category',
    'home.catalog.chips.all': 'All',
    'home.catalog.copySuccess': 'Referral link is copied',
    'home.catalog.empty.all': 'No referral links yet',
    'home.catalog.hint': 'Click a company to copy a random referral link.',
    'home.catalog.empty.notFound': 'Nothing found',
    'profile.add.title': 'Add referral entry',
    'profile.add.submit': 'Add referral entry'
  },
  ru: {
    'home.hero.title': 'Реферальные ссылки в один клик',
    'home.hero.subtitle': 'Выберите компанию — ссылка будет скопирована автоматически',
    'home.catalog.search.placeholder': 'Поиск по названию или категории',
    'home.catalog.chips.all': 'Все',
    'home.catalog.copySuccess': 'Реферальная ссылка скопирована',
    'home.catalog.empty.all': 'Пока нет реферальных ссылок',
    'home.catalog.hint': 'Нажми на компанию, чтобы скопировать реферральную ссылку',
    'home.catalog.empty.notFound': 'Ничего не найдено',
    'profile.add.title': 'Добавить реферальную запись',
    'profile.add.submit': 'Добавить реферальную запись'
  }
};

const FALLBACK_LANGUAGE = 'en';
let currentLanguage = FALLBACK_LANGUAGE;
const listeners = new Set();

const categoryTranslations = {
  'e-commerce & marketplaces': 'Онлайн торговля',
  'fashion & accessories': 'Мода и аксессуары',
  'beauty': 'Красота',
  'health': 'Здоровье',
  'wellness & fitness': 'Благополучие и фитнес',
  'food': 'Еда',
  'travel': 'Путешествия',
  'mobility & transportation': 'Мобильность и транспорт',
  'fintech': 'Финтех',
  'insurance': 'Страхование',
  'telecom & connectivity': 'Телеком и связь',
  'utilities & home': 'Коммунальные услуги и дом',
  'real estate': 'Недвижимость',
  'software': 'Программное обеспечение',
  'education': 'Образование',
  'entertainment': 'Развлечения',
  'games': 'Игры',
  'pet': 'Питомцы',
  'baby & family': 'Дети и семья'
};

export function translateCategory(category) {
  const value = String(category ?? '').trim();
  const normalizedValue = value.toLowerCase();
  const translatedCategory = Object.prototype.hasOwnProperty.call(categoryTranslations, normalizedValue)
    ? categoryTranslations[normalizedValue]
    : value;

  return currentLanguage === 'ru' ? translatedCategory : value;
}

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(language) {
  currentLanguage = Object.prototype.hasOwnProperty.call(dictionaries, language)
    ? language
    : FALLBACK_LANGUAGE;

  for (const listener of listeners) {
    listener(currentLanguage);
  }

  return currentLanguage;
}

export function translate(key, params = {}) {
  const dictionary = dictionaries[currentLanguage] ?? dictionaries[FALLBACK_LANGUAGE];
  const template = dictionary[key] ?? dictionaries[FALLBACK_LANGUAGE][key] ?? key;

  return Object.keys(params).reduce(
    (result, paramKey) => result.split(`{${paramKey}}`).join(String(params[paramKey])),
    template
  );
}

export function subscribeToLanguage(listener) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

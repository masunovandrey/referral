import { referralCategories } from '../privateRows/privateRows.model.js';
import { translateCategory } from '../i18n/i18n.js';

export function renderCollapsibleForm({ isOpen = false, title = 'Add referral entry', categories = referralCategories } = {}) {
  if (!isOpen) {
    return '';
  }

  const categoryOptions = categories
    .map((category) => `<option value="${category}">${translateCategory(category)}</option>`)
    .join('');

  return `
    <section class="collapsible-form">
      <h3 class="collapsible-form__title">${title}</h3>
      <form id="collapsible-form" class="profile-form" data-role="collapsible-form">
        <label class="field">
          <span>Company domain</span>
          <input name="companyName" type="text" autocomplete="organization" />
          <small class="field-hint">Please use domain. Example: https://www.company.com -> company.com</small>
        </label>
        <label class="field">
          <span>Category</span>
          <select name="category" required>
            <option value="" selected disabled>Select category</option>
            ${categoryOptions}
          </select>
        </label>
        <label class="field">
          <span>Referral link</span>
          <input name="referralLink" type="url" autocomplete="url" />
        </label>
        <label class="field">
          <span>Bonus description</span>
          <textarea name="bonusDescription" rows="4"></textarea>
        </label>
        <button class="action-button" type="submit">Add referral entry</button>
      </form>
    </section>
  `;
}

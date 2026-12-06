export function renderLoginModal(emailAuthViewModel) {
  const nameField = emailAuthViewModel.showNameField
    ? `
      <label class="field">
        <span>Name</span>
        <input name="name" type="text" autocomplete="name" />
      </label>
    `
    : '';

  return `
    <div class="modal-overlay" data-role="login-modal-overlay">
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
        <div class="auth-section-header">
          <h2 id="login-modal-title">${escapeHtml(emailAuthViewModel.title)}</h2>
          <div class="modal-header__actions">
            <button class="modal-close" type="button" data-role="login-modal-close">×</button>
            <button id="toggle-email-auth-mode" class="text-button" type="button">${escapeHtml(emailAuthViewModel.toggleLabel)}</button>
          </div>
        </div>
        <form id="email-auth-form" class="profile-form" data-role="login-modal-form">
          ${nameField}
          <label class="field">
            <span>Email</span>
            <input name="email" type="email" autocomplete="email" />
          </label>
          <label class="field">
            <span>Password</span>
            <input name="password" type="password" autocomplete="${emailAuthViewModel.mode === 'signup' ? 'new-password' : 'current-password'}" />
          </label>
          <button class="action-button" type="submit">${escapeHtml(emailAuthViewModel.submitLabel)}</button>
        </form>
        ${emailAuthViewModel.mode === 'login' ? '<button id="reset-password-button" class="text-button" type="button">Reset password</button>' : ''}
        <p id="email-auth-feedback" class="form-feedback" aria-live="polite"></p>
        <div class="auth-divider"><span>or</span></div>
        <button id="google-sign-in-button" class="action-button secondary-button" type="button">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.48c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
            <path fill="#34A853" d="M12 24c3.04 0 5.58-1 7.43-2.72l-3.86-3c-1.08.36-2.44.57-3.57.57-2.73 0-5.04-1.84-5.88-4.36H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
            <path fill="#FBBC05" d="M6.12 14.11c-.26-.72-.42-1.49-.42-2.3s.14-1.58.42-2.3V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l4.83-3.09z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.27 15.01 0 12 0 7.31 0 3.26 2.7 1.29 6.62l4.83 3.56C6.96 6.59 9.27 4.75 12 4.75z" />
          </svg>
          Continue with Google
        </button>
      </div>
    </div>
  `;
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/*
 * JISR access profile controller
 * Keeps profile selection and its UI state separate from dashboard interactions.
 * Load this file after config.js and before app.js.
 */
(() => {
  'use strict';

  function create(options = {}) {
    const {
      accessProfiles,
      getActiveProfile,
      setActiveProfile,
      setProfileValues,
      applyProfileValues,
      appShell,
      translate,
      saveSettings,
      notify
    } = options;

    if (!accessProfiles || typeof accessProfiles !== 'object' || Array.isArray(accessProfiles)) {
      throw new TypeError('JISR profiles require a valid accessProfiles object.');
    }
    if (typeof getActiveProfile !== 'function' ||
        typeof setActiveProfile !== 'function' ||
        typeof setProfileValues !== 'function' ||
        typeof applyProfileValues !== 'function' ||
        typeof translate !== 'function' ||
        typeof saveSettings !== 'function' ||
        typeof notify !== 'function' ||
        !appShell?.classList) {
      throw new TypeError('JISR profiles received incomplete dashboard callbacks.');
    }

    function updateButtons() {
      const activeProfile = getActiveProfile();

      document.querySelectorAll('[data-apply-profile]').forEach(button => {
        const selected = button.dataset.applyProfile === activeProfile;
        button.classList.toggle('is-applied', selected);
        button.closest('.profile-card')?.classList.toggle('is-current', selected);
        button.setAttribute('aria-pressed', String(selected));

        const label = button.querySelector('.profile-button-label');
        if (label) {
          label.textContent = selected
            ? translate('profileApplied')
            : translate('applyProfile');
        }
      });

      appShell.classList.toggle('keyboard-profile', activeProfile === 'keyboard');

      const status = document.getElementById('profileStatus');
      if (!status) return;

      if (activeProfile === 'custom') {
        status.textContent = translate('customProfileActive');
      } else {
        const titleKey = `profile${activeProfile[0].toUpperCase()}${activeProfile.slice(1)}Title`;
        status.textContent = `${translate('activeProfile')}: ${translate(titleKey)}`;
      }
    }

    function markCustom() {
      setActiveProfile('custom');
      updateButtons();
    }

    function apply(name) {
      const profile = accessProfiles[name];
      if (!profile || typeof profile !== 'object') return false;

      setActiveProfile(name);
      setProfileValues(profile);
      applyProfileValues();
      updateButtons();
      saveSettings();
      notify(translate('profileApplied'));
      return true;
    }

    document.querySelectorAll('[data-apply-profile]').forEach(button => {
      button.addEventListener('click', () => apply(button.dataset.applyProfile));
    });

    return Object.freeze({
      updateButtons,
      markCustom,
      apply
    });
  }

  window.JISR_PROFILES = Object.freeze({ create });
})();

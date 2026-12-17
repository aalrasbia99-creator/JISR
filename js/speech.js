/*
 * JISR speech service
 * Keeps text-to-speech behavior separate from dashboard interaction logic.
 * Load this file after config.js and storage.js, but before app.js.
 */
(() => {
  'use strict';

  function create(options = {}) {
    const getText = options.getText || (() => '');
    const getLanguage = options.getLanguage || (() => 'ar');
    const getRate = options.getRate || (() => '1');
    const translate = options.translate || (key => key);
    const setFeedback = options.setFeedback || (() => {});
    const setStopEnabled = options.setStopEnabled || (() => {});
    const notify = options.notify || (() => {});

    let activeUtterance = null;

    function speak() {
      const synth = window.speechSynthesis;
      if (!synth || !('SpeechSynthesisUtterance' in window)) {
        const message = translate('voiceUnsupported');
        setFeedback(message);
        notify(message);
        return;
      }

      const text = String(getText() || '').trim();
      if (!text) {
        const message = translate('voiceNoText');
        setFeedback(message);
        notify(message);
        return;
      }

      // Clear any previous utterance before starting a fresh one.
      synth.cancel();
      synth.resume();

      const utterance = new window.SpeechSynthesisUtterance(text);
      const language = getLanguage() === 'ar' ? 'ar-SA' : 'en-US';
      utterance.lang = language;
      utterance.rate = Number(getRate()) || 1;
      utterance.volume = 1;
      utterance.pitch = 1;

      // Prefer a voice matching the selected interface language when available.
      const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
      const prefix = language.slice(0, 2).toLowerCase();
      const matchingVoice = voices.find(voice =>
        String(voice.lang || '').toLowerCase().startsWith(prefix)
      );
      if (matchingVoice) utterance.voice = matchingVoice;

      activeUtterance = utterance;
      setFeedback(translate('voicePreparing'));
      setStopEnabled(true);

      utterance.onstart = () => {
        if (activeUtterance !== utterance) return;
        setFeedback(translate('voicePlaying'));
      };

      utterance.onend = () => {
        if (activeUtterance !== utterance) return;
        activeUtterance = null;
        setFeedback(translate('voiceReady'));
        setStopEnabled(false);
      };

      utterance.onerror = event => {
        if (activeUtterance !== utterance) return;
        activeUtterance = null;
        setStopEnabled(false);

        if (event && (event.error === 'canceled' || event.error === 'interrupted')) {
          setFeedback(translate('voiceStopped'));
        } else {
          const message = translate('voiceError');
          setFeedback(message);
          notify(message);
        }
      };

      // A brief delay after cancel() avoids a queue race in some Chromium builds.
      window.setTimeout(() => {
        if (activeUtterance !== utterance) return;
        try {
          synth.resume();
          synth.speak(utterance);
        } catch (error) {
          activeUtterance = null;
          setStopEnabled(false);
          const message = translate('voiceError');
          setFeedback(message);
          notify(message);
        }
      }, 120);
    }

    function stop() {
      if ('speechSynthesis' in window && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      activeUtterance = null;
      setFeedback(translate('voiceStopped'));
      setStopEnabled(false);
    }

    function isSpeaking() {
      return Boolean(activeUtterance || window.speechSynthesis?.speaking);
    }

    return Object.freeze({ speak, stop, isSpeaking });
  }

  window.JISR_SPEECH = Object.freeze({ create });
})();


/*
 * JISR Dashboard Configuration
 * Static content is kept separate from interaction logic.
 * Load this file before app.js in index.html.
 */

(() => {
  const translations = {
    ar: {
      skip: 'تجاوز إلى المحتوى',
      workspace: 'مساحة العمل',
      overview: 'نظرة عامة',
      tools: 'أدوات الوصول',
      profiles: 'ملفات الوصول',
      guide: 'دليل الاستخدام',

      extensionTitle: 'جِسر معك أينما ذهبت',
      extensionDesc: 'إضافة المتصفح متاحة للتجربة.',

      guest: 'ضيف جِسر',
      localSettings: 'إعدادات محفوظة محلياً',
      breadcrumb: 'مساحة العمل',
      saved: 'تُحفظ التغييرات على هذا الجهاز',
      restored: 'تم استرجاع إعداداتك المحفوظة',
      saveError: 'تعذّر حفظ الإعدادات في هذا المتصفح',

      eyebrow: 'مساحة رقمية تناسب الجميع',
      welcomeLine1: 'تصفّح بطريقتك،',
      welcomeLine2: 'ووصل بلا حواجز.',
      welcomeDesc: 'خصّص تجربتك الرقمية بخطوات بسيطة. اختر ما يناسبك، وشاهد التغيير مباشرة في المعاينة.',
      exploreTools: 'اكتشف أدوات الوصول',

      personalize: 'تحكّم بتجربتك',
      toolsTitle: 'أدوات الوصول',
      toolsNote: 'كل تغيير يظهر في المعاينة مباشرة',

      recommended: 'مقترح لك',
      voiceTitle: 'القراءة الصوتية',
      voiceDesc: 'استمع إلى نص المعاينة بصوت واضح.',
      read: 'استمع الآن',
      readingSpeed: 'سرعة القراءة',
      voiceReady: 'جاهز للقراءة',
      voicePreparing: 'جارٍ تجهيز الصوت…',
      voicePlaying: 'تتم القراءة الآن…',
      voiceStopped: 'تم إيقاف القراءة',
      voiceError: 'تعذّرت القراءة الصوتية. تحقّق من أصوات النظام ومستوى الصوت ثم أعد المحاولة.',
      voiceNoText: 'لا يوجد نص متاح للقراءة.',
      voiceUnsupported: 'ميزة القراءة الصوتية غير مدعومة في هذا المتصفح.',

      textControl: 'وضوح النص',
      textTitle: 'حجم النص',
      textDesc: 'اضبط حجم النص بما يريح عينيك.',
      reset: 'إعادة الضبط',

      visualAccess: 'إمكانية الرؤية',
      paletteTitle: 'ألوان مريحة وواضحة',
      paletteDesc: 'اختر لوحة ألوان بتباين أوضح.',
      standard: 'قياسي',
      colorSafe: 'مناسب لعمى الألوان',

      cvdTitle: 'محاكاة رؤية الألوان',
      cvdLabel: 'عاين أنواعاً مختلفة من قصور رؤية الألوان',
      cvdNone: 'رؤية طبيعية',
      cvdProtanopia: 'Protanopia — محاكاة ضعف الأحمر',
      cvdDeuteranopia: 'Deuteranopia — محاكاة ضعف الأخضر',
      cvdTritanopia: 'Tritanopia — محاكاة ضعف الأزرق والأصفر',
      cvdNote: 'هذه محاكاة توضيحية للمراجعة فقط؛ لا تشخّص الحالة ولا تصحّح الرؤية.',

      display: 'العرض',
      displayTitle: 'وضع العرض',
      displayDesc: 'غيّر طريقة عرض المحتوى.',
      normalMode: 'عادي',
      contrastMode: 'تباين عالٍ',
      readingMode: 'قراءة',

      livePreview: 'معاينة مباشرة',
      previewCaption: 'جرّب الأدوات وشاهد النتيجة',

      sampleBrand: 'مساحة إلهام',
      sampleDiscover: 'اكتشف',
      sampleStories: 'قصص',
      sampleAbout: 'من نحن',
      sampleJoin: 'انضم إلينا',
      sampleCategory: 'مساحة للجميع',
      sampleHeadline: 'كل فكرة تستحق<br>أن تُرى وتُسمع.',
      sampleParagraph: 'التجربة الرقمية الأفضل هي التي تفتح أبوابها للجميع. نصمّم ونبتكر لنمنح كل شخص فرصة الوصول والمشاركة بطريقته الخاصة.',
      sampleExplore: 'استكشف المزيد',
      sampleReadTime: '٣ دقائق قراءة',
      sampleStatusGood: 'مكتمل',
      sampleStatusReview: 'قيد المراجعة',
      sampleStatusAlert: 'يحتاج انتباه',
      sampleFooter: 'التصميم الشامل يبدأ بالاهتمام بالتفاصيل.',

      previewDisclaimer: 'هذه معاينة توضيحية؛ التغييرات هنا لا تؤثر في المواقع الأخرى بعد.',

      quickAccess: 'وصول سريع',
      shortcutsTitle: 'اختصارات لوحة المفاتيح',
      shortcutRead: 'تشغيل / إيقاف القراءة',
      shortcutContrast: 'تفعيل التباين العالي',
      shortcutReset: 'إعادة ضبط العرض',

      footerTagline: 'تقنية أقرب للجميع، وتجربة بلا حواجز.',
      projectGuide: 'دليل المشروع',
      toastText: 'تم تحديث إعدادات الوصول',

      profilesEyebrow: 'إعدادات جاهزة',
      profilesTitle: 'اختر تجربة تناسبك',
      profilesDesc: 'طبّق مجموعة من إعدادات الوصول بضغطة واحدة، ويمكنك تعديلها في أي وقت.',

      profileVisualChip: 'وضوح الرؤية',
      profileVisualTitle: 'الرؤية الواضحة',
      profileVisualDesc: 'نص أكبر، تباين أقوى، وألوان أكثر تمييزاً.',

      profileReadingChip: 'قراءة مريحة',
      profileReadingTitle: 'القراءة المريحة',
      profileReadingDesc: 'خط أكبر ومساحة قراءة هادئة تركز على المحتوى.',

      profileFocusChip: 'تركيز',
      profileFocusTitle: 'التركيز الهادئ',
      profileFocusDesc: 'قلّل المشتتات واجعل النص والمحتوى في المقدمة.',

      profileKeyboardChip: 'تنقل أسهل',
      profileKeyboardTitle: 'التنقل بلوحة المفاتيح',
      profileKeyboardDesc: 'إبراز أوضح لموضع التركيز أثناء التنقل دون ماوس.',

      tagLargeText: 'نص أكبر',
      tagContrast: 'تباين عالٍ',
      tagClearColors: 'ألوان واضحة',
      tagReadingView: 'وضع القراءة',
      tagKeyboard: 'لوحة المفاتيح',
      tagFocusRing: 'مؤشر تركيز واضح',

      applyProfile: 'تطبيق الملف',
      profileApplied: 'تم التطبيق',
      activeProfile: 'الملف النشط',
      customProfile: 'إعداد مخصص',
      customProfileActive: 'تستخدم إعدادات مخصصة',

      profilesNote: 'هذه ملفات بداية قابلة للتخصيص؛ عدّل أي إعداد من أدوات الوصول أعلاه في أي وقت.',

      helpMessage: 'جرّب أدوات الوصول وشاهد تأثيرها داخل المعاينة. استخدم Ctrl + Alt + Shift + M للقراءة، وCtrl + Alt + Shift + H للتباين العالي، وCtrl + Alt + Shift + O لإعادة الضبط.'
    },

    en: {
      skip: 'Skip to content',
      workspace: 'Workspace',
      overview: 'Overview',
      tools: 'Accessibility tools',
      profiles: 'Access profiles',
      guide: 'User guide',

      extensionTitle: 'JISR goes with you',
      extensionDesc: 'Browser extension available to try.',

      guest: 'JISR guest',
      localSettings: 'Settings saved locally',
      breadcrumb: 'Workspace',
      saved: 'Changes are saved on this device',
      restored: 'Your saved settings were restored',
      saveError: 'Settings could not be saved in this browser',

      eyebrow: 'A digital space for everyone',
      welcomeLine1: 'Browse your way,',
      welcomeLine2: 'without barriers.',
      welcomeDesc: 'Personalize your digital experience in a few simple steps. Choose what works for you and see the change in the preview.',
      exploreTools: 'Explore accessibility tools',

      personalize: 'Make it yours',
      toolsTitle: 'Accessibility tools',
      toolsNote: 'Every change appears in the preview',

      recommended: 'Recommended',
      voiceTitle: 'Read aloud',
      voiceDesc: 'Listen to the preview text in a clear voice.',
      read: 'Listen now',
      readingSpeed: 'Reading speed',
      voiceReady: 'Ready to read',
      voicePreparing: 'Preparing audio…',
      voicePlaying: 'Reading now…',
      voiceStopped: 'Reading stopped',
      voiceError: 'Read-aloud failed. Check your system voices and volume, then try again.',
      voiceNoText: 'There is no text available to read.',
      voiceUnsupported: 'Text-to-speech is not supported in this browser.',

      textControl: 'Text clarity',
      textTitle: 'Text size',
      textDesc: 'Adjust text size for comfortable reading.',
      reset: 'Reset',

      visualAccess: 'Visual accessibility',
      paletteTitle: 'Clear, comfortable colors',
      paletteDesc: 'Choose a higher-clarity color palette.',
      standard: 'Standard',
      colorSafe: 'Color-safe',

      cvdTitle: 'Color vision simulation',
      cvdLabel: 'Preview different color vision deficiencies',
      cvdNone: 'Normal vision',
      cvdProtanopia: 'Protanopia — red-weak simulation',
      cvdDeuteranopia: 'Deuteranopia — green-weak simulation',
      cvdTritanopia: 'Tritanopia — blue-yellow simulation',
      cvdNote: 'Preview only—not a diagnosis or a correction. Do not rely on color alone.',

      display: 'Display',
      displayTitle: 'Display mode',
      displayDesc: 'Change how content is presented.',
      normalMode: 'Standard',
      contrastMode: 'High contrast',
      readingMode: 'Reading',

      livePreview: 'Live preview',
      previewCaption: 'Try a tool and see the result',

      sampleBrand: 'Inspiration space',
      sampleDiscover: 'Discover',
      sampleStories: 'Stories',
      sampleAbout: 'About',
      sampleJoin: 'Join us',
      sampleCategory: 'A space for everyone',
      sampleHeadline: 'Every idea deserves<br>to be seen and heard.',
      sampleParagraph: 'A better digital experience opens its doors to everyone. We design and create to give every person a chance to access and participate in their own way.',
      sampleExplore: 'Explore more',
      sampleReadTime: '3 min read',
      sampleStatusGood: 'Complete',
      sampleStatusReview: 'Under review',
      sampleStatusAlert: 'Needs attention',
      sampleFooter: 'Inclusive design starts with attention to detail.',

      previewDisclaimer: 'This is a demonstration preview; these changes do not affect other websites yet.',

      quickAccess: 'Quick access',
      shortcutsTitle: 'Keyboard shortcuts',
      shortcutRead: 'Play / stop reading',
      shortcutContrast: 'Toggle high contrast',
      shortcutReset: 'Reset display',

      footerTagline: 'Technology for everyone. An experience without barriers.',
      projectGuide: 'Project guide',
      toastText: 'Accessibility settings updated',

      profilesEyebrow: 'Ready-made settings',
      profilesTitle: 'Choose an experience that fits',
      profilesDesc: 'Apply a set of accessibility preferences in one click, then customize any setting at any time.',

      profileVisualChip: 'Visual clarity',
      profileVisualTitle: 'Visual clarity',
      profileVisualDesc: 'Larger text, stronger contrast and more distinguishable colors.',

      profileReadingChip: 'Comfortable reading',
      profileReadingTitle: 'Comfortable reading',
      profileReadingDesc: 'Larger type and a calmer reading layout that puts content first.',

      profileFocusChip: 'Focus',
      profileFocusTitle: 'Quiet focus',
      profileFocusDesc: 'Reduce visual distractions and bring the reading content forward.',

      profileKeyboardChip: 'Easier navigation',
      profileKeyboardTitle: 'Keyboard navigation',
      profileKeyboardDesc: 'Make the focus indicator easier to see while navigating without a mouse.',

      tagLargeText: 'Larger text',
      tagContrast: 'High contrast',
      tagClearColors: 'Clear colors',
      tagReadingView: 'Reading view',
      tagKeyboard: 'Keyboard',
      tagFocusRing: 'Visible focus',

      applyProfile: 'Apply profile',
      profileApplied: 'Applied',
      activeProfile: 'Active profile',
      customProfile: 'Custom settings',
      customProfileActive: 'You are using custom settings',

      profilesNote: 'These are starting presets you can customize. Change any setting in the accessibility tools above at any time.',

      helpMessage: 'Try the accessibility tools and see their effect in the preview. Use Ctrl + Alt + Shift + M to read, Ctrl + Alt + Shift + H for high contrast, and Ctrl + Alt + Shift + 0 to reset.'
    }
  };

  const accessProfiles = {
    visual: {
      textScale: 115,
      mode: 'contrast',
      palette: 'colorSafe'
    },
    reading: {
      textScale: 120,
      mode: 'reading',
      palette: 'default'
    },
    focus: {
      textScale: 110,
      mode: 'reading',
      palette: 'colorSafe'
    },
    keyboard: {
      textScale: 110,
      mode: 'standard',
      palette: 'default'
    }
  };

  window.JISR_CONFIG = Object.freeze({
    translations,
    accessProfiles
  });
})();

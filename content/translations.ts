/**
 * ALL user-facing copy for the landing page lives in this file.
 *
 * - Edit the Hebrew text in `he` and the English text in `en`.
 * - `en` is typed against `he`, so if you add a key to one language the build
 *   will tell you it's missing from the other.
 * - Things marked "PLACEHOLDER" are intentionally unfinished and should be
 *   filled in (or hidden via `siteConfig`) before launch.
 */

export const locales = ["he", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "he";

export const localeDir: Record<Locale, "rtl" | "ltr"> = { he: "rtl", en: "ltr" };
export const ogLocale: Record<Locale, string> = { he: "he_IL", en: "en_US" };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Site-wide switches and contact details (not translated). */
export const siteConfig = {
  name: "handy AI",
  /** PLACEHOLDER: set a real contact address, e.g. "hello@yourdomain.co.il". Empty = shows a marked placeholder. */
  contactEmail: "",
  /** PLACEHOLDER: link to your privacy policy page. Empty = shows a marked placeholder. */
  privacyPolicyUrl: "",
  /** Shows the dashed "testimonials go here" box. Set to false to hide it until you have real quotes. */
  showSocialProofPlaceholder: true,
};

/* Option values sent to the server. Labels for them live in each language below. */
export const unitRanges = ["1-10", "11-50", "51-200", "200+"] as const;
export const roles = ["manager", "company_owner", "landlord", "other"] as const;
export type UnitRange = (typeof unitRanges)[number];
export type Role = (typeof roles)[number];

/* ------------------------------------------------------------------ */
/* Hebrew (primary)                                                    */
/* ------------------------------------------------------------------ */

const he = {
  meta: {
    title: "handy AI | רכז תחזוקה חכם למנהלי נכסים",
    description:
      "דייר מדווח על תקלה, handy AI מאתר בעלי מקצוע, אוסף הצעות מחיר וזמינות בוואטסאפ ובמייל וקובע את העבודה. אתם רק מאשרים. ₪50 לקריאה, בלי מנוי.",
    ogTitle: "קריאות תחזוקה מטופלות מקצה לקצה.",
    ogSubtitle: "אתם רק מאשרים.",
    ogPrice: "₪50 לקריאה · בלי מנוי",
  },

  nav: {
    skipToContent: "דילוג לתוכן הראשי",
    homeLabel: "handy AI, לראש העמוד",
    primaryLabel: "ניווט ראשי",
    howItWorks: "איך זה עובד",
    benefits: "יתרונות",
    pricing: "מחיר",
    faq: "שאלות נפוצות",
    cta: "לרשימת ההמתנה",
    switchLanguage: "English",
    switchLanguageLabel: "Switch to English",
  },

  hero: {
    eyebrow: "רכז תחזוקה מבוסס AI למנהלי נכסים",
    title: "קריאות תחזוקה מטופלות מקצה לקצה. אתם רק מאשרים.",
    subtitle:
      "דייר מדווח על תקלה, handy AI מאתר בעלי מקצוע באזור, אוסף הצעות מחיר וזמינות בוואטסאפ או במייל, וקובע את העבודה. אתם רואים כל קריאה ומחליטים מי מגיע ובכמה.",
    primaryCta: "הצטרפו לרשימת ההמתנה",
    secondaryCta: "איך זה עובד",
    pricePill: "₪50 לקריאת שירות · בלי מנוי · בלי דמי הקמה",
  },

  /** The WhatsApp-style mock conversation in the hero. Purely illustrative. */
  chat: {
    caption: "דוגמה להמחשה: handy AI מתאם אינסטלטור בוואטסאפ ומבקש את אישורכם",
    illustrativeBadge: "דוגמה להמחשה",
    contactName: "יוסי · אינסטלציה",
    contactStatus: "שיחה מנוהלת על ידי handy AI",
    newRequest: "קריאה חדשה · נזילה מתחת לכיור במטבח · דירה 4, רמת גן",
    msgAiAsk:
      "שלום יוסי, כאן handy AI מטעם חברת הניהול. יש נזילה מתחת לכיור במטבח בדירה 4 ברמת גן, מצורפת תמונה מהדייר. אפשר להגיע השבוע? ומה הערכת המחיר?",
    msgContractorReply: "היי, יכול מחר בין 10 ל־12. ביקור ותיקון בערך ₪350, לא כולל חלקים.",
    msgAiForward: "תודה! מעביר למנהל הנכס לאישור ומעדכן אותך מיד.",
    approvalTitle: "ממתין לאישורך",
    approvalJob: "נזילה במטבח · דירה 4",
    approvalWho: "יוסי · אינסטלציה",
    approvalWhen: "מחר, 10:00–12:00",
    approvalPrice: "₪350 + חלקים",
    approvalApprove: "אישור",
    approvalMore: "עוד הצעות",
    approvedNotice: "מנהל הנכס אישר את ההצעה",
    msgAiConfirm: "אושר. נתראה מחר בין 10:00 ל־12:00. הדייר עודכן ומחכה לך.",
    time1: "09:12",
    time2: "09:20",
    time3: "09:21",
    time4: "09:34",
  },

  howItWorks: {
    title: "איך זה עובד",
    subtitle: "ארבעה שלבים, ואתם מעורבים רק איפה שבאמת צריך אתכם.",
    steps: [
      {
        title: "הדייר מדווח",
        body: "הדייר שולח הודעה עם תיאור התקלה ותמונה. בלי אפליקציה ובלי הרשמה.",
      },
      {
        title: "handy AI מתאם",
        body: "המערכת מאתרת בעלי מקצוע מתאימים באזור, פונה אליהם בוואטסאפ או במייל, ואוספת הצעות מחיר וזמינות.",
      },
      {
        title: "אתם מאשרים",
        body: "מקבלים סיכום ברור: מי, מתי ובכמה. מאשרים בלחיצה, או מבקשים הצעות נוספות.",
      },
      {
        title: "העבודה מתבצעת, אתם משלמים ישירות",
        body: "בסיום העבודה מקבלים התראה לתשלום לבעל המקצוע, ישירות אליו: העברה בנקאית, PayBox או Bit.",
      },
    ],
  },

  benefits: {
    title: "מה מנהלי נכסים מרוויחים",
    subtitle: "פחות התעסקות בתיאומים, יותר שליטה בתוצאה.",
    items: [
      {
        title: "פחות טלפונים",
        body: "לא צריך לרדוף אחרי בעלי מקצוע, להשאיר הודעות ולחכות שיחזרו. ההלוך־חזור מתנהל בשבילכם.",
      },
      {
        title: "תיקונים מהירים יותר",
        body: "הפנייה לבעלי מקצוע מתחילה ברגע שהתקלה מדווחת, מול כמה בעלי מקצוע במקביל.",
      },
      {
        title: "תמונה מלאה",
        body: "כל קריאה, כל הצעת מחיר וכל עדכון במקום אחד. יודעים בדיוק מה הסטטוס בכל נכס.",
      },
      {
        title: "השליטה נשארת אצלכם",
        body: "שום עבודה לא נקבעת בלי האישור שלכם. אתם בוחרים את בעל המקצוע ואת המחיר.",
      },
    ],
  },

  socialProof: {
    badge: "מקום שמור",
    title: "מה מנהלי נכסים אומרים",
    body: "כאן יופיעו המלצות אמיתיות ממשתמשי הגישה המוקדמת.",
  },

  pricing: {
    title: "מחיר פשוט ושקוף",
    subtitle: "משלמים רק כשיש קריאה. בלי התחייבות.",
    planName: "תשלום לפי קריאה",
    price: "₪50",
    unit: "לקריאת שירות",
    features: [
      "תיאום מלא מול בעלי מקצוע בוואטסאפ ובמייל",
      "איסוף הצעות מחיר וזמינות",
      "שום הזמנה בלי האישור שלכם",
      "כל הקריאות במקום אחד",
      "בלי מנוי ובלי דמי הקמה",
    ],
    note: "התשלום לבעל המקצוע על העבודה עצמה עובר ישירות מכם אליו, ואינו כלול ב־₪50.",
    cta: "הצטרפו לרשימת ההמתנה",
  },

  faq: {
    title: "שאלות נפוצות",
    items: [
      {
        q: "מי משלם על השירות?",
        a: "מנהל הנכס או חברת הניהול. המחיר הוא ₪50 לכל קריאת שירות שמטופלת דרך handy AI, בלי מנוי ובלי דמי הקמה. הדיירים לא משלמים דבר.",
      },
      {
        q: "איך נבחרים בעלי המקצוע?",
        a: "handy AI מאתר בעלי מקצוע מקומיים שמתאימים לסוג התקלה ולאזור הנכס, פונה אליהם ואוסף הצעות מחיר וזמינות. אתם מקבלים את האפשרויות ומחליטים את מי להזמין.",
      },
      {
        q: "איך עובד התשלום לבעל המקצוע?",
        a: "התשלום עובר ישירות מכם לבעל המקצוע, מחוץ לפלטפורמה. בסיום העבודה תקבלו התראה לתשלום, ותוכלו לשלם בהעברה בנקאית, PayBox או Bit. handy AI לא מחזיק את הכסף.",
      },
      {
        q: "הדיירים צריכים להתקין משהו?",
        a: "לא. הדיירים מדווחים על תקלה בהודעה רגילה, בלי להוריד אפליקציה ובלי להירשם.",
      },
      {
        q: "מה קורה במקרה חירום?",
        a: "תקלות דחופות, כמו הצפה, ריח גז או תקלת חשמל, מסומנות ומועברות אליכם מיד, והפנייה מתמקדת בבעלי מקצוע שיכולים להגיע עוד באותו יום. כשיש סכנה ממשית, הדייר צריך קודם כול לפנות לשירותי החירום.",
      },
      {
        q: "handy AI יכול להזמין בעל מקצוע בלי אישור שלי?",
        a: "לא. כל הזמנה מחכה לאישור שלכם. אפשר לאשר את ההצעה, לבקש הצעות נוספות או לדחות.",
      },
      {
        q: "מתי אפשר להתחיל?",
        a: "אנחנו פותחים גישה מוקדמת בהדרגה למנהלי נכסים בישראל. הצטרפו לרשימת ההמתנה ונחזור אליכם.",
      },
    ],
  },

  waitlist: {
    title: "הצטרפו לרשימת ההמתנה",
    subtitle: "השאירו פרטים ונחזור אליכם כשהגישה המוקדמת תיפתח.",
    fields: {
      name: "שם מלא",
      phone: "טלפון",
      email: "אימייל",
      company: "שם החברה",
      units: "כמה יחידות דיור אתם מנהלים?",
      role: "תפקיד",
    },
    optional: "(לא חובה)",
    selectPlaceholder: "בחרו…",
    phonePlaceholder: "050-1234567",
    emailPlaceholder: "name@company.co.il",
    unitOptions: {
      "1-10": "1–10",
      "11-50": "11–50",
      "51-200": "51–200",
      "200+": "יותר מ־200",
    } satisfies Record<UnitRange, string>,
    roleOptions: {
      manager: "מנהל/ת נכסים",
      company_owner: "בעלים של חברת ניהול",
      landlord: "משכיר/ה של כמה דירות",
      other: "אחר",
    } satisfies Record<Role, string>,
    submit: "שליחה",
    submitting: "שולחים…",
    privacyNote: "נשתמש בפרטים רק כדי ליצור איתכם קשר בנוגע ל־handy AI.",
    honeypotLabel: "נא להשאיר שדה זה ריק",
    successTitle: "תודה, נרשמתם!",
    successBody: "קיבלנו את הפרטים ונחזור אליכם כשהגישה המוקדמת תיפתח.",
    errors: {
      required: "זהו שדה חובה",
      invalidEmail: "כתובת האימייל לא תקינה",
      invalidPhone: "מספר הטלפון לא תקין",
      tooLong: "הטקסט ארוך מדי",
      invalidOption: "בחרו אפשרות מהרשימה",
      formInvalid: "יש לתקן את השדות המסומנים.",
      rateLimited: "נשלחו יותר מדי בקשות. נסו שוב בעוד כמה דקות.",
      generic: "משהו השתבש. נסו שוב בעוד רגע.",
    },
  },

  footer: {
    tagline: "רכז תחזוקה מבוסס AI למנהלי נכסים בישראל.",
    contactLabel: "יצירת קשר",
    contactPlaceholder: "[להשלים: אימייל ליצירת קשר]",
    privacy: "מדיניות פרטיות",
    privacyPlaceholder: "[להשלים: קישור למדיניות פרטיות]",
    rights: "כל הזכויות שמורות.",
  },

  notFound: {
    title: "העמוד לא נמצא",
    back: "חזרה לעמוד הבית",
  },
};

export type Dictionary = typeof he;

/* ------------------------------------------------------------------ */
/* English                                                             */
/* ------------------------------------------------------------------ */

const en: Dictionary = {
  meta: {
    title: "handy AI | The AI maintenance coordinator for property managers",
    description:
      "A tenant reports a problem; handy AI finds contractors, collects quotes and availability over WhatsApp and email, and books the job. You just approve. ₪50 per callout, no subscription.",
    ogTitle: "Maintenance requests, handled end to end.",
    ogSubtitle: "You just approve.",
    ogPrice: "₪50 per callout · no subscription",
  },

  nav: {
    skipToContent: "Skip to main content",
    homeLabel: "handy AI, back to top",
    primaryLabel: "Main navigation",
    howItWorks: "How it works",
    benefits: "Benefits",
    pricing: "Pricing",
    faq: "FAQ",
    cta: "Join the waitlist",
    switchLanguage: "עברית",
    switchLanguageLabel: "עברו לעברית",
  },

  hero: {
    eyebrow: "AI maintenance coordinator for property managers",
    title: "Maintenance requests, handled end to end. You just approve.",
    subtitle:
      "A tenant reports a problem. handy AI finds local contractors, gathers quotes and availability over WhatsApp or email, and books the job. You see every request and decide who comes, and for how much.",
    primaryCta: "Join the waitlist",
    secondaryCta: "How it works",
    pricePill: "₪50 per callout · No subscription · No setup fee",
  },

  chat: {
    caption: "Illustrative example: handy AI arranges a plumber over WhatsApp and asks for your approval",
    illustrativeBadge: "Illustrative example",
    contactName: "Yossi · Plumbing",
    contactStatus: "Conversation handled by handy AI",
    newRequest: "New request · Leak under the kitchen sink · Apt 4, Ramat Gan",
    msgAiAsk:
      "Hi Yossi, this is handy AI on behalf of the management company. There's a leak under the kitchen sink in Apt 4 in Ramat Gan; the tenant's photo is attached. Could you come this week, and what would you estimate?",
    msgContractorReply: "Hi, I can do tomorrow between 10 and 12. Visit and repair around ₪350, parts not included.",
    msgAiForward: "Thanks! Sending this to the property manager for approval, I'll update you shortly.",
    approvalTitle: "Waiting for your approval",
    approvalJob: "Kitchen leak · Apt 4",
    approvalWho: "Yossi · Plumbing",
    approvalWhen: "Tomorrow, 10:00–12:00",
    approvalPrice: "₪350 + parts",
    approvalApprove: "Approve",
    approvalMore: "More quotes",
    approvedNotice: "The property manager approved the quote",
    msgAiConfirm: "Approved. See you tomorrow between 10:00 and 12:00. The tenant has been updated and is expecting you.",
    time1: "09:12",
    time2: "09:20",
    time3: "09:21",
    time4: "09:34",
  },

  howItWorks: {
    title: "How it works",
    subtitle: "Four steps, and you're only involved where you're actually needed.",
    steps: [
      {
        title: "The tenant reports it",
        body: "The tenant sends a message describing the problem, with a photo. No app, no sign-up.",
      },
      {
        title: "handy AI coordinates",
        body: "It finds suitable local contractors, contacts them over WhatsApp or email, and collects quotes and availability.",
      },
      {
        title: "You approve",
        body: "You get a clear summary: who, when and how much. Approve in one tap, or ask for more quotes.",
      },
      {
        title: "Job done, you pay directly",
        body: "When the job is finished you get a reminder to pay the contractor directly: bank transfer, PayBox or Bit.",
      },
    ],
  },

  benefits: {
    title: "What property managers get",
    subtitle: "Less time coordinating, more control over the outcome.",
    items: [
      {
        title: "Fewer phone calls",
        body: "No chasing contractors, leaving messages and waiting for call-backs. The back-and-forth is handled for you.",
      },
      {
        title: "Faster fixes",
        body: "Outreach starts the moment a problem is reported, with several contractors in parallel.",
      },
      {
        title: "Full visibility",
        body: "Every request, quote and update in one place. Always know the status at every property.",
      },
      {
        title: "You stay in control",
        body: "Nothing gets booked without your approval. You choose the contractor and the price.",
      },
    ],
  },

  socialProof: {
    badge: "Placeholder",
    title: "What property managers say",
    body: "Real testimonials from early-access users will appear here.",
  },

  pricing: {
    title: "Simple, transparent pricing",
    subtitle: "Pay only when there's a callout. No commitment.",
    planName: "Pay per callout",
    price: "₪50",
    unit: "per callout",
    features: [
      "Full coordination with contractors over WhatsApp and email",
      "Quotes and availability collected for you",
      "Nothing booked without your approval",
      "Every request in one place",
      "No subscription, no setup fee",
    ],
    note: "You pay the contractor for the work itself directly; that is not included in the ₪50.",
    cta: "Join the waitlist",
  },

  faq: {
    title: "Frequently asked questions",
    items: [
      {
        q: "Who pays for the service?",
        a: "The property manager or management company. It's ₪50 for each callout handled through handy AI, with no subscription and no setup fee. Tenants pay nothing.",
      },
      {
        q: "How are contractors chosen?",
        a: "handy AI looks for local contractors who fit the type of problem and the property's area, contacts them, and collects quotes and availability. You see the options and decide who to book.",
      },
      {
        q: "How does paying the contractor work?",
        a: "You pay the contractor directly, outside the platform. When the job is done you get a payment reminder and can pay by bank transfer, PayBox or Bit. handy AI never holds the money.",
      },
      {
        q: "Do tenants need to install anything?",
        a: "No. Tenants report a problem with a regular message: no app to download and no sign-up.",
      },
      {
        q: "What happens in an emergency?",
        a: "Urgent issues such as flooding, a gas smell or an electrical fault are flagged and sent to you immediately, and outreach focuses on contractors who can come the same day. If there is real danger, the tenant should contact emergency services first.",
      },
      {
        q: "Can handy AI book a contractor without my approval?",
        a: "No. Every booking waits for your approval. You can approve the quote, ask for more quotes, or decline.",
      },
      {
        q: "When can I start?",
        a: "We're opening early access gradually to property managers in Israel. Join the waitlist and we'll get in touch.",
      },
    ],
  },

  waitlist: {
    title: "Join the waitlist",
    subtitle: "Leave your details and we'll be in touch when early access opens.",
    fields: {
      name: "Full name",
      phone: "Phone",
      email: "Email",
      company: "Company name",
      units: "How many units do you manage?",
      role: "Role",
    },
    optional: "(optional)",
    selectPlaceholder: "Select…",
    phonePlaceholder: "050-1234567",
    emailPlaceholder: "name@company.co.il",
    unitOptions: {
      "1-10": "1–10",
      "11-50": "11–50",
      "51-200": "51–200",
      "200+": "200+",
    },
    roleOptions: {
      manager: "Property manager",
      company_owner: "Management company owner",
      landlord: "Landlord with several units",
      other: "Other",
    },
    submit: "Submit",
    submitting: "Submitting…",
    privacyNote: "We'll only use your details to contact you about handy AI.",
    honeypotLabel: "Leave this field empty",
    successTitle: "Thanks, you're on the list!",
    successBody: "We've got your details and will be in touch when early access opens.",
    errors: {
      required: "This field is required",
      invalidEmail: "Please enter a valid email address",
      invalidPhone: "Please enter a valid phone number",
      tooLong: "This is too long",
      invalidOption: "Please choose an option from the list",
      formInvalid: "Please fix the highlighted fields.",
      rateLimited: "Too many attempts. Please try again in a few minutes.",
      generic: "Something went wrong. Please try again in a moment.",
    },
  },

  footer: {
    tagline: "AI maintenance coordinator for property managers in Israel.",
    contactLabel: "Contact",
    contactPlaceholder: "[TODO: contact email]",
    privacy: "Privacy policy",
    privacyPlaceholder: "[TODO: privacy policy link]",
    rights: "All rights reserved.",
  },

  notFound: {
    title: "Page not found",
    back: "Back to the home page",
  },
};

const dictionaries: Record<Locale, Dictionary> = { he, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export const i18n = {
  locales: ["en", "ar", "nl","hi","el"],
  defaultLocale: "en",
};

export type Locale = (typeof i18n)["locales"][number];

const dictionaries = {
  en: () => import("@/locales/en/common.json").then((mod) => mod.default),
  ar: () => import("@/locales/ar/common.json").then((mod) => mod.default),
  hi: () => import("@/locales/hi/common.json").then((mod) => mod.default),
  nl: () => import("@/locales/nl/common.json").then((mod) => mod.default),
  el: () => import("@/locales/el/common.json").then((mod) => mod.default),
};

export const getDictionary = async (locale: string) => {
  return dictionaries[locale as keyof typeof dictionaries]();
};

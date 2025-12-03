"use client";

import { usePathname, useRouter } from "next/navigation";

export function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  const newLocale = currentLocale === "en" ? "ar" : "en";
  const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);

  return (
    <button
      onClick={() => router.push(newPath)}
      className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
    >
      Switch to {newLocale.toUpperCase()}
    </button>
  );
}

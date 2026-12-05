import en, { type Messages } from "@lang/en";
import pt from "@lang/pt";
import { read, write } from "@/storage";

export type Locale = "en" | "pt";
export type { Messages };

export const messages: Record<Locale, Messages> = { en, pt };

export const languages: Record<Locale, string> = {
    en: "English",
    pt: "Português",
};

const locales = new Set<string>(Object.keys(messages));

export function isLocale(value: string | null | undefined): value is Locale {
    return value != null && locales.has(value);
}

export function detectLocale(): Locale {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (isLocale(fromUrl)) return fromUrl;

    const stored = read("lang");
    if (isLocale(stored)) return stored;

    const prefersPortuguese = navigator.languages.some(language =>
        language.toLowerCase().startsWith("pt"),
    );

    return prefersPortuguese ? "pt" : "en";
}

export function storeLocale(locale: Locale): void {
    write("lang", locale);

    const url = new URL(location.href);

    if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        history.replaceState(null, "", url);
    }
}

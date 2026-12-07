import AppState from "@/AppState";
import BarAssistantClient from "@/api/BarAssistantClient";

export const UI_LOCALES = ["zh-CN", "en-US"] as const;
export type UiLocale = (typeof UI_LOCALES)[number];

type LocaleRef = { value: string };

export function normalizeUiLocale(locale: string | null | undefined): UiLocale {
    if (!locale) {
        return "zh-CN";
    }

    if (locale === "zh-CN" || locale.toLowerCase().startsWith("zh")) {
        return "zh-CN";
    }

    return "en-US";
}

export function oppositeUiLocale(locale: string | null | undefined): UiLocale {
    return normalizeUiLocale(locale) === "zh-CN" ? "en-US" : "zh-CN";
}

export function applyDocumentLocale(locale: string): void {
    document.documentElement.lang = locale;
}

/**
 * Apply a UI locale immediately, persist it in AppState, and sync the
 * logged-in profile when a session exists.
 */
export async function setUiLocale(locale: string, i18nLocale: LocaleRef, options: { syncProfile?: boolean } = {}): Promise<string> {
    const next = locale;
    const appState = new AppState();

    i18nLocale.value = next;
    appState.setLanguage(next);
    applyDocumentLocale(next);

    if (options.syncProfile !== false && appState.token && appState.user?.email && appState.user?.name) {
        try {
            await BarAssistantClient.updateProfile({
                email: appState.user.email,
                name: appState.user.name,
                settings: {
                    language: next,
                    theme: appState.theme ?? null,
                },
            });

            if (appState.user.settings) {
                appState.user.settings.language = next;
                appState.setUser(appState.user);
            }
        } catch {
            // Local preference still applies if the profile sync fails.
        }
    }

    return next;
}

export async function toggleUiLocale(i18nLocale: LocaleRef): Promise<UiLocale> {
    const next = oppositeUiLocale(String(i18nLocale.value));
    await setUiLocale(next, i18nLocale);
    return next;
}

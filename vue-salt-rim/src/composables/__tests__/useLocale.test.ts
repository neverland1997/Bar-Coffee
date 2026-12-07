// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { applyDocumentLocale, normalizeUiLocale, oppositeUiLocale, setUiLocale } from "../useLocale";

vi.mock("@/api/BarAssistantClient", () => ({
    default: {
        updateProfile: vi.fn().mockResolvedValue({}),
    },
}));

vi.mock("@/AppState", () => {
    class MockAppState {
        language: string | null = null;
        token: string | null = null;
        theme = "light";
        user: { email?: string; name?: string; settings?: { language?: string | null } } = {};

        setLanguage(language: string) {
            this.language = language;
        }

        setUser(user: MockAppState["user"]) {
            this.user = user;
        }
    }

    return { default: MockAppState };
});

beforeEach(() => {
    document.documentElement.lang = "en";
});

afterEach(() => {
    vi.clearAllMocks();
});

test("normalizes Chinese variants to zh-CN and everything else to en-US", () => {
    expect(normalizeUiLocale("zh-CN")).toBe("zh-CN");
    expect(normalizeUiLocale("zh-TW")).toBe("zh-CN");
    expect(normalizeUiLocale("en-US")).toBe("en-US");
    expect(normalizeUiLocale("fr-FR")).toBe("en-US");
    expect(normalizeUiLocale(null)).toBe("zh-CN");
});

test("toggles between zh-CN and en-US", () => {
    expect(oppositeUiLocale("zh-CN")).toBe("en-US");
    expect(oppositeUiLocale("en-US")).toBe("zh-CN");
});

test("applies locale to i18n ref, document lang, and AppState", async () => {
    const locale = { value: "en-US" };

    const next = await setUiLocale("zh-CN", locale, { syncProfile: false });

    expect(next).toBe("zh-CN");
    expect(locale.value).toBe("zh-CN");
    expect(document.documentElement.lang).toBe("zh-CN");
});

test("applyDocumentLocale updates html lang", () => {
    applyDocumentLocale("en-US");
    expect(document.documentElement.lang).toBe("en-US");
});

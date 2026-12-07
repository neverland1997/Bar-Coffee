// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import { createI18n } from "vue-i18n";
import LanguageToggle from "../LanguageToggle.vue";

const { toggleUiLocaleMock } = vi.hoisted(() => ({
    toggleUiLocaleMock: vi.fn().mockResolvedValue("en-US"),
}));

vi.mock("@/composables/useLocale", () => ({
    normalizeUiLocale: (locale: string) => (String(locale).toLowerCase().startsWith("zh") ? "zh-CN" : "en-US"),
    oppositeUiLocale: (locale: string) => (String(locale).toLowerCase().startsWith("zh") ? "en-US" : "zh-CN"),
    toggleUiLocale: toggleUiLocaleMock,
}));

let wrapper: VueWrapper | undefined;

afterEach(() => {
    wrapper?.unmount();
    toggleUiLocaleMock.mockClear();
});

test("renders the current short language label and toggles on click", async () => {
    const i18n = createI18n({
        legacy: false,
        locale: "zh-CN",
        messages: {
            "zh-CN": {
                "language-toggle": {
                    aria: "切换语言为{language}",
                    title: "切换为{language}",
                },
                locales: {
                    "en-US": "英语",
                    "zh-CN": "简体中文",
                },
            },
        },
    });

    wrapper = mount(LanguageToggle, {
        global: {
            plugins: [i18n],
        },
    });

    expect(wrapper.text()).toContain("中");
    await wrapper.get("button").trigger("click");
    expect(toggleUiLocaleMock).toHaveBeenCalled();
});

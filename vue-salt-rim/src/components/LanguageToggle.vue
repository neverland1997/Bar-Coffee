<template>
    <button
        type="button"
        class="header-bar__navigation__link language-toggle"
        :class="{ 'language-toggle--on-light': variant === 'light' }"
        :aria-label="t('language-toggle.aria', { language: nextLabel })"
        :title="t('language-toggle.title', { language: nextLabel })"
        @click.prevent="onToggle"
    >
        <span class="language-toggle__label" aria-hidden="true">{{ currentShort }}</span>
    </button>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { normalizeUiLocale, oppositeUiLocale, toggleUiLocale } from "@/composables/useLocale";

withDefaults(
    defineProps<{
        variant?: "header" | "light";
    }>(),
    { variant: "header" },
);

const { t, locale } = useI18n();

const currentLocale = computed(() => normalizeUiLocale(String(locale.value)));
const currentShort = computed(() => (currentLocale.value === "zh-CN" ? "中" : "EN"));
const nextLocale = computed(() => oppositeUiLocale(currentLocale.value));
const nextLabel = computed(() => t("locales." + nextLocale.value));

async function onToggle(): Promise<void> {
    await toggleUiLocale(locale);
}
</script>

<style scoped>
.language-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    color: rgba(255, 255, 255, 0.7);
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
}

.language-toggle:focus-visible,
.language-toggle:active {
    color: #fff;
    background-color: rgba(255, 255, 255, 0.1);
}

@media (hover: hover) and (pointer: fine) {
    .language-toggle:hover {
        color: #fff;
        background-color: rgba(255, 255, 255, 0.1);
    }
}

.language-toggle__label {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    line-height: 1;
    user-select: none;
}

.language-toggle--on-light {
    color: var(--clr-gray-700, #444);
}

.language-toggle--on-light:focus-visible,
.language-toggle--on-light:active {
    color: var(--clr-gray-900, #111);
    background-color: rgba(0, 0, 0, 0.06);
}

@media (hover: hover) and (pointer: fine) {
    .language-toggle--on-light:hover {
        color: var(--clr-gray-900, #111);
        background-color: rgba(0, 0, 0, 0.06);
    }
}
</style>

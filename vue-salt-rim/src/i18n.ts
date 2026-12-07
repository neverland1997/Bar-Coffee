import { createI18n } from "vue-i18n";
import AppState from "./AppState";
import { applyDocumentLocale } from "./composables/useLocale";
import en_US from "./locales/en-US";
import hr_HR from "./locales/hr-HR";
import fr_FR from "./locales/fr-FR";
import de_DE from "./locales/de-DE";
import pl_PL from "./locales/pl-PL";
import it_IT from "./locales/it-IT";
import sv_SE from "./locales/sv-SE";
import zh_CN from "./locales/zh-CN";
import nl_NL from "./locales/nl-NL";
import cs_CZ from "./locales/cs-CZ";
import fi_FI from "./locales/fi-FI";

const appState = new AppState();

const userSelectedLocale = appState.language || window.srConfig.DEFAULT_LOCALE || "zh-CN";

applyDocumentLocale(userSelectedLocale);

// @ts-ignore — locale format objects are plain JSON-shaped configs matching runtime vue-i18n usage
export const i18n = createI18n({
    legacy: false,
    locale: userSelectedLocale,
    fallbackLocale: "en-US",
    numberFormats: {
        "en-US": en_US.numbers,
        "hr-HR": hr_HR.numbers,
        "fr-FR": fr_FR.numbers,
        "de-DE": de_DE.numbers,
        "pl-PL": pl_PL.numbers,
        "it-IT": it_IT.numbers,
        "sv-SE": sv_SE.numbers,
        "zh-CN": zh_CN.numbers,
        "nl-NL": nl_NL.numbers,
        "cs-CZ": cs_CZ.numbers,
        "fi-FI": fi_FI.numbers,
    },
    datetimeFormats: {
        "en-US": en_US.datetime,
        "hr-HR": hr_HR.datetime,
        "fr-FR": fr_FR.datetime,
        "de-DE": de_DE.datetime,
        "pl-PL": pl_PL.datetime,
        "it-IT": it_IT.datetime,
        "sv-SE": sv_SE.datetime,
        "zh-CN": zh_CN.datetime,
        "nl-NL": nl_NL.datetime,
        "cs-CZ": cs_CZ.datetime,
        "fi-FI": fi_FI.datetime,
    },
    messages: {
        "en-US": en_US.messages,
        "hr-HR": hr_HR.messages,
        "fr-FR": fr_FR.messages,
        "de-DE": de_DE.messages,
        "pl-PL": pl_PL.messages,
        "it-IT": it_IT.messages,
        "sv-SE": sv_SE.messages,
        "zh-CN": zh_CN.messages,
        "nl-NL": nl_NL.messages,
        "cs-CZ": cs_CZ.messages,
        "fi-FI": fi_FI.messages,
    },
});

export function getI18nLocaleRef(): { value: string } {
    return i18n.global.locale as unknown as { value: string };
}

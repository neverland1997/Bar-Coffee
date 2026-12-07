import { getI18nLocaleRef } from "@/i18n";
import BarAssistantClient from "@/api/BarAssistantClient";
import AppState from "@/AppState";
import { setUiLocale } from "@/composables/useLocale";
import { useTheme } from "@/composables/useTheme";

const useAuth = async (token: string): Promise<string> => {
    const appState = new AppState();
    appState.setToken(token);

    try {
        const profile = (await BarAssistantClient.getProfile())?.data;
        if (!profile) {
            appState.forgetUser();
            return "/login";
        }

        appState.setUser(profile);

        if (profile.settings?.language) {
            await setUiLocale(profile.settings.language, getI18nLocaleRef(), { syncProfile: false });
        }

        if (profile.settings?.theme) {
            appState.setTheme(profile.settings.theme);
            useTheme(profile.settings.theme);
        }
    } catch (e: any) {
        appState.forgetUser();

        return "/login";
    }

    const [bars, serverInfo] = await Promise.all([BarAssistantClient.getBars(), BarAssistantClient.getServerVersion()]);

    if (serverInfo?.data) {
        appState.setServerSettings(serverInfo.data.is_password_login_enabled, serverInfo.data.is_ai_enabled, serverInfo.data.is_ai_image_enabled, serverInfo.data.is_ai_classification_enabled);
    }

    if (bars?.data?.length == 1) {
        appState.setBar(bars.data[0]);

        return "/";
    } else {
        return "/bars";
    }
};

export { useAuth };

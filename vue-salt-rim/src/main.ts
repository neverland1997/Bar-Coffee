import { createApp } from "vue";
// @ts-ignore
import App from "./App.vue";
import ToastPlugin from "vue-toast-notification";
// @ts-ignore
import InstantSearch from "vue-instantsearch/vue3/es";
import router from "./router";
import dialog from "./components/Dialog/plugin";
import "./assets/main.css";
import AppState from "./AppState";
import { i18n } from "./i18n";
import { registerSW } from "virtual:pwa-register";
import { register as registerSwiperElements } from "swiper/element/bundle";

const UPDATE_CHECK_INTERVAL = 30 * 60 * 1000;
const UPDATE_CHECK_THROTTLE = 60 * 1000;

let isUpdatePending = false;

document.addEventListener("visibilitychange", () => {
    if (isUpdatePending && document.visibilityState === "hidden") {
        window.location.reload();
    }
});

registerSW({
    immediate: true,
    onNeedReload() {
        if (document.visibilityState === "hidden") {
            window.location.reload();
            return;
        }

        // Don't reload while the user is working, apply the update once the app is backgrounded
        isUpdatePending = true;
    },
    onRegisteredSW(_swScriptUrl, registration) {
        if (!registration) {
            return;
        }

        let lastUpdateCheck = 0;

        const checkForUpdate = () => {
            if (!navigator.onLine) {
                return;
            }

            if (Date.now() - lastUpdateCheck < UPDATE_CHECK_THROTTLE) {
                return;
            }

            lastUpdateCheck = Date.now();

            registration.update().catch(() => {
                // Update checks are best effort, the next one will retry
            });
        };

        setInterval(checkForUpdate, UPDATE_CHECK_INTERVAL);

        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") {
                checkForUpdate();
            }
        });

        window.addEventListener("online", checkForUpdate);
        window.addEventListener("focus", checkForUpdate);
    },
});
registerSwiperElements();

const appState = new AppState();

const userSelectedTheme = appState.theme;
if (userSelectedTheme == "dark" && !document.body.classList.contains("dark-theme")) {
    document.body.classList.add("dark-theme");
    const metaColor = document.querySelector('meta[name="theme-color"]');
    if (metaColor) {
        metaColor.setAttribute("content", "#282238");
    }
}

const app = createApp(App);

app.use(router);
app.use(dialog);
app.use(InstantSearch);
app.use(i18n);
app.use(ToastPlugin, {
    position: "top",
    type: "default",
    duration: 1500,
    pauseOnHover: true,
});

app.mount("#app");

console.info(`
                    ██▒▒██▒▒██
                      ██▒▒██▒▒
    ▒▒▒▒▒▒              ██▒▒██
  ▒▒      ▒▒          ▒▒  ██▒▒
  ▒▒  ██  ▒▒████████▒▒██    ██
  ▒▒  ██          ▒▒  ██

    ▒▒██░░░░░░░░▒▒░░░░██
        ██░░░░░░░░░░██
          ██░░░░░░██
            ██████
              ██
              ██
              ██
              ██
              ██
          ████░░████            `);

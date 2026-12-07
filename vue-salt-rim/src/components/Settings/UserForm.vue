<template>
    <form @submit.prevent="submit">
        <OverlayLoader v-if="isLoading" />
        <div class="dialog-title">{{ dialogTitle }}</div>
        <div class="form-group">
            <label class="form-label form-label--required" for="email">{{ $t("email") }}:</label>
            <input id="email" v-model="user.email" class="form-input" type="email" :disabled="user.id != null" required />
        </div>
        <template v-if="isCreating">
            <div class="form-group">
                <label class="form-label form-label--required" for="display-name">{{ $t("users.display-name") }}:</label>
                <input id="display-name" v-model="user.name" class="form-input" type="text" required />
            </div>
            <div class="form-group">
                <label class="form-label form-label--required" for="password">{{ $t("password") }}:</label>
                <input id="password" v-model="user.password" class="form-input" type="password" minlength="5" required />
                <p class="form-input-hint">{{ $t("users.provision-hint") }}</p>
            </div>
        </template>
        <div class="form-group">
            <label class="form-label">{{ $t("users.role") }}:</label>
            <div class="user-roles">
                <SaltRimRadio v-for="role in roles" :key="role.id" v-model="user.role.id" :value="role.id" :title="role.name" :description="role.description"></SaltRimRadio>
            </div>
        </div>
        <div class="dialog-actions">
            <button class="button button--outline" @click.prevent="$emit('userDialogClosed')">{{ $t("cancel") }}</button>
            <button class="button button--dark" type="submit">{{ $t("save") }}</button>
        </div>
    </form>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import BarAssistantClient from "@/api/BarAssistantClient";
import OverlayLoader from "@/components/OverlayLoader.vue";
import SaltRimRadio from "@/components/SaltRimRadio.vue";
import { useSaltRimToast } from "@/composables/toast";

type User = { id?: number; email?: string; name?: string; role?: { id?: number | null } };
type UserState = { id?: number; email?: string; name?: string; password?: string; role: { id?: number | null } };

const props = withDefaults(defineProps<{ sourceUser?: User; dialogTitle?: string }>(), {
    sourceUser: () => ({ role: {} }),
    dialogTitle: "",
});
const { t } = useI18n();
const toast = useSaltRimToast();

const emit = defineEmits<{ userDialogClosed: [] }>();

const isLoading = ref(false);
const user = ref<UserState>({ ...props.sourceUser, role: props.sourceUser?.role ?? {} });
const isCreating = computed(() => user.value.id == null);
const roles = [
    { id: 1, name: t("roles.name.Admin"), description: t("roles.description.Admin") },
    { id: 3, name: t("roles.name.General"), description: t("roles.description.General") },
    { id: 4, name: t("roles.name.Guest"), description: t("roles.description.Guest") },
];

function submit() {
    const selectedRoleId = user.value.role.id;
    let roleId: 1 | 3 | 4;
    if (selectedRoleId === 1) {
        roleId = 1;
    } else if (selectedRoleId === 3) {
        roleId = 3;
    } else if (selectedRoleId === 4) {
        roleId = 4;
    } else {
        toast.error("Please select a valid member role.");
        return;
    }

    isLoading.value = true;

    if (user.value.id) {
        const postData = {
            role_id: roleId,
        };

        BarAssistantClient.updateMember(user.value.id, postData)
            .then(() => {
                toast.default(t("users.update-success"));
                emit("userDialogClosed");
            })
            .catch(() => {
                toast.error("Unable to update a member.");
            })
            .finally(() => {
                isLoading.value = false;
            });
    } else {
        const postData = {
            email: user.value.email ?? "",
            name: user.value.name || undefined,
            password: user.value.password || undefined,
            role_id: roleId,
        };

        BarAssistantClient.saveMember(postData)
            .then(() => {
                toast.default(t("users.add-success"));
                emit("userDialogClosed");
            })
            .catch(() => {
                toast.error(t("users.add-error"));
            })
            .finally(() => {
                isLoading.value = false;
            });
    }
}
</script>

<style scoped>
.user-roles {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--gap-size-2);
}

.form-input-hint {
    margin: 0.35rem 0 0;
    font-size: 0.85rem;
    opacity: 0.75;
}

@media (max-width: 450px) {
    .user-roles {
        grid-template-columns: 1fr;
    }
}
</style>

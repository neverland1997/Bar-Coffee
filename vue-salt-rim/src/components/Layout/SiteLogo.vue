<template>
    <component :is="element" to="/" class="site-logo">
        <div class="site-logo__image">
            <img :src="image || '/icon.svg'" alt="Bar &amp; Coffee" style="border-radius: 22%;" />
        </div>
        <h1 class="site-logo__title">
            {{ name }}
            <span>{{ subtitle }}</span>
        </h1>
    </component>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { barBus } from "@/composables/eventBus";
import type { components } from "@/api/api";

type Bar = components["schemas"]["Bar"];

const { bar = {} as Bar, element = "RouterLink" } = defineProps<{
    bar?: Bar;
    element?: string;
}>();

const barRef = ref<Bar>(bar);

const name = computed(() => {
    return barRef.value.name || "Bar & Coffee";
});

const subtitle = computed(() => {
    return barRef.value.subtitle || "早C晚A · 家庭意式咖啡与酒柜";
});

const image = computed(() => {
    return barRef.value.images && barRef.value.images.length > 0 ? barRef.value.images[0].url : "";
});

onMounted(() => {
    barBus.on((e, payload) => {
        if (e === "barUpdated") {
            barRef.value = payload as Bar;
        }
    });
});
</script>

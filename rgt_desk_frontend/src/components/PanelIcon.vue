<script setup>
import { computed } from 'vue';
import { resolveIcon } from 'virtual:desk-icons';
const props = defineProps({ name: String });
const icon = computed(() => resolveIcon(props.name));
</script>
<template><span class="panel-icon"><component :is="icon" :size="20" :stroke-width="1.6" /></span></template>

<script setup>
import ToggleSwitch from './ToggleSwitch.vue';
import SliderInput from './SliderInput.vue';
import DropdownMenu from './DropdownMenu.vue';
import TextInput from './TextInput.vue';
import panelsConfig from '../config/config.json';

defineProps({
  param: {
    type: Object,
    required: true
  },
  modelValue: {
    required: true
  }
});

defineEmits(['update:modelValue']);

const OPTION_SETS = panelsConfig.options ?? {};

// A param's `options` is either the name of a shared option set in
// the frontend config (e.g. "robots") or an inline array of { label, value }.
function resolveOptions(param) {
  return Array.isArray(param.options) ? param.options : OPTION_SETS[param.options] ?? [];
}
</script>

<template>
  <ToggleSwitch
    v-if="param.type === 'toggle'"
    :model-value="modelValue"
    :label="param.label"
    @update:modelValue="$emit('update:modelValue', $event)"
  />
  <SliderInput
    v-else-if="param.type === 'slider'"
    :model-value="modelValue"
    :label="param.label"
    :min="param.min"
    :max="param.max"
    :step="param.step"
    :format="param.format"
    @update:modelValue="$emit('update:modelValue', $event)"
  />
  <DropdownMenu
    v-else-if="param.type === 'select'"
    :model-value="modelValue"
    :label="param.label"
    :options="resolveOptions(param)"
    :display="param.display"
    @update:modelValue="$emit('update:modelValue', $event)"
  />
  <TextInput
    v-else-if="param.type === 'text'"
    :model-value="modelValue"
    :label="param.label"
    :max-length="param.maxLength"
    @update:modelValue="$emit('update:modelValue', $event)"
  />
</template>

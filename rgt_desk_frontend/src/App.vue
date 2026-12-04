<script setup>
import { onMounted, onUnmounted } from 'vue';
import { RouterLink, RouterView } from 'vue-router';
import { useStore } from './stores/store';
import { Hexagon, Radio } from '@lucide/vue';
import { resolveIcon } from 'virtual:desk-icons';
import config from './config/config.json';

const store = useStore();
const links = Object.entries(config.tabs).map(([name, tab]) => ({
  name,
  title: tab.title,
  icon: resolveIcon(tab.icon),
}));
onMounted(() => store.startPolling());
onUnmounted(() => store.stopPolling());
</script>

<template>
  <div class="desk-shell">
    <header class="app-header">
      <RouterLink :to="{ name: config.defaultTab }" class="brand" aria-label="RGT Desk home">
        <Hexagon :size="23" :stroke-width="1.7" />
        <span>RGT <strong>Desk</strong></span>
      </RouterLink>
      <nav class="main-nav" aria-label="Main navigation">
        <RouterLink v-for="link in links" :key="link.name" :to="{ name: link.name }" class="nav-link" exact-active-class="is-active">
          <component :is="link.icon" :size="17" :stroke-width="1.7" />
          <span>{{ link.title }}</span>
        </RouterLink>
      </nav>
      <div class="connection-state" role="status">
        <span class="status-dot" :class="store.connection" />
        <span>{{ store.connection === 'connected' ? 'Connected' : store.connection === 'connecting' ? 'Connecting…' : 'Disconnected' }}</span>
      </div>
    </header>
    <main id="main-content" class="workspace-main">
      <div v-if="store.connection === 'disconnected'" class="connection-banner" role="alert">
        <Radio :size="16" /><span>Backend disconnected. Status may be out of date. Reconnecting…</span>
      </div>
      <RouterView :key="$route.name" />
    </main>
  </div>
</template>

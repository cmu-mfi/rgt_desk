import { createRouter, createWebHistory } from 'vue-router';
import PanelGrid from '../components/PanelGrid.vue';
import config from '../config/config.json';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: { name: config.defaultTab } },
    ...Object.entries(config.tabs).map(([name, tab]) => ({
      path: `/${name}`,
      name,
      component: PanelGrid,
      props: {
        title: tab.title,
        panels: tab.panels,
        columns: tab.columns,
        showLogs: tab.logs,
      },
    })),
  ]
});

export default router;

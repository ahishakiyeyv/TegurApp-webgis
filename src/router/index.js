import { createRouter, createWebHistory } from "vue-router";

import Overview from "../views/overview.vue";
import FloodMap from "../views/FloodMap.vue";
import Rainfall from "../views/Rainfall.vue";
import AIAnalysis from "../views/AIAnalysis.vue";
import FloodObservations from "../views/FloodObservations.vue";
import DataSources from "../views/DataSources.vue";

const routes = [
  { path: "/", name: "overview", component: Overview },
  { path: "/map", name: "map", component: FloodMap },
  { path: "/rainfall", name: "rainfall", component: Rainfall },
  { path: "/ai-analysis", name: "ai-analysis", component: AIAnalysis },
  { path: "/observations", name: "observations", component: FloodObservations },
  { path: "/data-sources", name: "data-sources", component: DataSources },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

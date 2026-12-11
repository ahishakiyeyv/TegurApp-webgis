<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

const emit = defineEmits(["toggle-menu"]);
const route = useRoute();

const titles = {
  "/": {
    title: "Overview",
    subtitle: "Flood monitoring and historical analysis for Gatumba, Burundi",
  },
  "/map": {
    title: "Flood Map",
    subtitle: "Interactive flood extent and risk visualization",
  },
  "/rainfall": {
    title: "Rainfall",
    subtitle: "Rainfall monitoring and seasonal patterns",
  },
  "/ai-analysis": {
    title: "AI Analysis",
    subtitle: "Model outputs and flood-detection insights",
  },
  "/observations": {
    title: "Flood Observations",
    subtitle: "Historical satellite-based flood records",
  },
  "/data-sources": {
    title: "Data Sources",
    subtitle: "Datasets and geospatial inputs used by TeguraApp",
  },
};

const page = computed(
  () =>
    titles[route.path] || {
      title: "TegurApp",
      subtitle: "Gatumba flood monitoring platform",
    },
);
const today = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
}).format(new Date());
</script>

<template>
  <header
    class="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur"
  >
    <div
      class="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
    >
      <div class="flex items-center gap-3">
        <button
          class="inline-flex rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 md:hidden"
          @click="emit('toggle-menu')"
          aria-label="Open menu"
        >
          <svg
            viewBox="0 0 24 24"
            class="h-5 w-5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          </svg>
        </button>
        <div>
          <p
            class="text-[11px] font-medium uppercase tracking-[0.16em] text-teal-700"
          >
            TegurApp
          </p>
          <h1
            class="text-xl font-semibold tracking-tight text-slate-900 sm:text-[28px]"
          >
            {{ page.title }}
          </h1>
          <p class="mt-0.5 hidden text-sm text-slate-500 sm:block">
            {{ page.subtitle }}
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2 sm:gap-3">
        <div
          class="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm lg:flex"
        >
          <svg
            viewBox="0 0 24 24"
            class="h-4 w-4 text-slate-400"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.7" />
          </svg>
          <span>Gatumba, Burundi</span>
        </div>
        <div
          class="hidden rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm sm:block"
        >
          {{ today }}
        </div>
        <div
          class="flex h-9 w-9 items-center justify-center rounded-full bg-teal-700 text-sm font-semibold text-white"
        >
          Y
        </div>
      </div>
    </div>
  </header>
</template>

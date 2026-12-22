<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

defineProps({
  mobile: { type: Boolean, default: false },
});
const emit = defineEmits(["navigate", "close"]);
const route = useRoute();

const navItems = [
  { label: "Overview", to: "/", icon: "overview" },
  { label: "Flood Map", to: "/map", icon: "map" },
  { label: "Rainfall", to: "/rainfall", icon: "rain" },
  { label: "AI Analysis", to: "/ai-analysis", icon: "ai" },
  { label: "Flood Observations", to: "/observations", icon: "waves" },
  { label: "Data Sources", to: "/data-sources", icon: "data" },
];

const isActive = (to) => computed(() => route.path === to).value;
</script>

<template>
  <aside
    :class="[
      'w-[250px] shrink-0 flex-col border-r border-[#1a3a57] bg-[#0F2942] text-white',
      mobile ? 'fixed inset-y-0 left-0 z-[1200] flex shadow-xl' : 'sticky top-0 z-40 h-screen',
    ]"
  >
    <div class="flex items-center justify-between px-5 py-5">
      <div class="flex items-center gap-3">
        <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/20 text-teal-200 ring-1 ring-white/10">
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M3 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" stroke-linecap="round"/>
            <path d="M3 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" stroke-linecap="round"/>
            <path d="M12 3v8m0 0 3-3m-3 3L9 8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div>
          <p class="text-[17px] font-semibold leading-tight text-white">TegurApp</p>
          <p class="text-[11px] text-slate-300/80">Gatumba Flood Monitoring</p>
        </div>
      </div>
      <button v-if="mobile" class="rounded-md p-2 text-slate-200 hover:bg-white/10" @click="emit('close')" aria-label="Close menu">
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18" stroke-linecap="round"/></svg>
      </button>
    </div>

    <div class="px-5 pb-3 pt-2">
      <p class="text-[10px] font-semibold tracking-[0.18em] text-slate-300/70">MONITORING</p>
    </div>

    <nav class="flex-1 space-y-1 px-3">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition"
        :class="isActive(item.to) ? 'bg-white/12 text-white ring-1 ring-white/10' : 'text-slate-200/80 hover:bg-white/5 hover:text-white'"
        @click="emit('navigate')"
      >
        <span class="flex h-5 w-5 items-center justify-center" :class="isActive(item.to) ? 'text-teal-200' : 'text-slate-300/70 group-hover:text-white'">
          <svg v-if="item.icon==='overview'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5" stroke-linecap="round"/></svg>
          <svg v-else-if="item.icon==='map'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.7"/></svg>
          <svg v-else-if="item.icon==='rain'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 18a4 4 0 0 1-.8-7.9A5.5 5.5 0 0 1 17 8.6a3.5 3.5 0 0 1-.5 7H7Z"/><path d="M9 20l-1 2m5-2-1 2m5-2-1 2" stroke-linecap="round"/></svg>
          <svg v-else-if="item.icon==='ai'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2"/><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 10h4v4h-4z"/></svg>
          <svg v-else-if="item.icon==='waves'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 17c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" stroke-linecap="round"/></svg>
          <svg v-else viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6"/><path d="M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6"/></svg>
        </span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

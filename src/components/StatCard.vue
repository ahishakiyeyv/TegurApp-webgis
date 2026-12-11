<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  note: { type: String, default: "" },
  tone: { type: String, default: "teal" },
});

const tones = {
  teal: "bg-teal-50 text-teal-700 ring-teal-100",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  blue: "bg-sky-50 text-sky-700 ring-sky-100",
  rose: "bg-rose-50 text-rose-700 ring-rose-100",
};
</script>

<template>
  <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="text-sm font-medium text-slate-500">{{ label }}</p>
        <p class="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{{ value }}</p>
        <p v-if="note" class="mt-2 text-sm text-slate-500">{{ note }}</p>
      </div>
      <div class="flex h-10 w-10 items-center justify-center rounded-xl ring-1" :class="tones[tone] || tones.teal">
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M4 19h16M7 16V9m5 7V5m5 11v-7" stroke-linecap="round"/>
        </svg>
      </div>
    </div>
  </div>
</template>

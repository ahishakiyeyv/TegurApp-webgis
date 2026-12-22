<script setup>
defineProps({
  level: { type: String, default: "Moderate" },
});

const map = {
  Low: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Moderate: "bg-amber-50 text-amber-700 ring-amber-200",
  High: "bg-orange-50 text-orange-700 ring-orange-200",
  Severe: "bg-rose-50 text-rose-700 ring-rose-200",
};
</script>

<template>
  <span class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ring-1" :class="map[level] || map.Moderate">
    <span class="h-1.5 w-1.5 rounded-full bg-current"></span>
    {{ level }} risk
  </span>
</template>

<script setup>
const observations = [
  {
    date: "24 April 2020",
    source: "OPERA and GFM",
    description: "Historical satellite flood observation",
    status: "Analysed",
  },
];

const comparison = [
  {
    label: "Detected by both products",
    area: "6.761 ha",
    pixels: "171",
    color: "bg-teal-600",
  },
  {
    label: "OPERA candidate only",
    area: "118.817 ha",
    pixels: "3,005",
    color: "bg-sky-500",
  },
  {
    label: "GFM floodwater only",
    area: "0.316 ha",
    pixels: "8",
    color: "bg-amber-500",
  },
];
</script>

<template>
  <div class="space-y-6">
    <div
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 class="text-2xl font-semibold tracking-tight text-slate-900">
        Historical flood observations
      </h2>
      <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
        Satellite-derived flood observations for Gatumba, based on the
        comparison of NASA OPERA and Global Flood Monitoring (GFM) products.
      </p>
    </div>

    <div class="grid gap-4 sm:grid-cols-3">
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm text-slate-500">Observation date</p>
        <p class="mt-2 text-2xl font-semibold text-slate-900">24 Apr 2020</p>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm text-slate-500">Combined satellite-detected area</p>
        <p class="mt-2 text-2xl font-semibold text-slate-900">125.894 ha</p>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm text-slate-500">Satellite products</p>
        <p class="mt-2 text-2xl font-semibold text-slate-900">OPERA + GFM</p>
      </div>
    </div>

    <div
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h3 class="text-base font-semibold text-slate-900">
        Flood detection comparison
      </h3>
      <p class="mt-1 text-sm text-slate-500">
        Detected area by satellite product agreement, 24 April 2020.
      </p>

      <div class="mt-6 space-y-5">
        <div v-for="item in comparison" :key="item.label">
          <div
            class="flex flex-wrap items-center justify-between gap-2 text-sm"
          >
            <span class="font-medium text-slate-800">{{ item.label }}</span>
            <span class="font-semibold text-slate-900">{{ item.area }}</span>
          </div>

          <div class="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              class="h-full rounded-full"
              :class="item.color"
              :style="{
                width: (parseFloat(item.area) / 125.894) * 100 + '%',
              }"
            ></div>
          </div>

          <p class="mt-1 text-xs text-slate-500">{{ item.pixels }} pixels</p>
        </div>
      </div>
    </div>

    <div
      class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div class="border-b border-slate-100 p-5">
        <h3 class="text-base font-semibold text-slate-900">
          Observation records
        </h3>
        <p class="mt-1 text-sm text-slate-500">
          Available analysed satellite observation events.
        </p>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-slate-50 text-slate-500">
            <tr>
              <th class="px-5 py-3 font-medium">Date</th>
              <th class="px-5 py-3 font-medium">Source</th>
              <th class="px-5 py-3 font-medium">Description</th>
              <th class="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-100">
            <tr v-for="item in observations" :key="item.date">
              <td
                class="whitespace-nowrap px-5 py-4 font-medium text-slate-900"
              >
                {{ item.date }}
              </td>
              <td class="px-5 py-4 text-slate-700">{{ item.source }}</td>
              <td class="px-5 py-4 text-slate-600">{{ item.description }}</td>
              <td class="px-5 py-4">
                <span
                  class="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-700"
                >
                  {{ item.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
      <h3 class="font-semibold text-amber-900">Interpretation note</h3>
      <p class="mt-2 text-sm leading-6 text-amber-900/90">
        The comparison shows areas where OPERA and GFM detections agree and
        differ. These differences should not be interpreted as proof that one
        product is more accurate than the other. The results represent
        satellite-derived observations, not independently verified flood
        measurements.
      </p>
    </div>
  </div>
</template>

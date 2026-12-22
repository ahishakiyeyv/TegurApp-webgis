<script setup>
const months = [
  { m: "Jan", v: 139.96 },
  { m: "Feb", v: 154.51 },
  { m: "Mar", v: 196.37 },
  { m: "Apr", v: 199.58 },
  { m: "May", v: 73.36 },
  { m: "Jun", v: 13.67 },
  { m: "Jul", v: 0.0 },
  { m: "Aug", v: 8.09 },
  { m: "Sep", v: 27.95 },
  { m: "Oct", v: 52.99 },
  { m: "Nov", v: 112.49 },
  { m: "Dec", v: 221.13 },
];

const max = Math.max(...months.map((x) => x.v));

const seasonalData = [
  { name: "MAM (March–May)", value: 472.3 },
  { name: "OND (October–December)", value: 386.6 },
];

const annualMean = 1203.09;
const wettestMonth = months.reduce((a, b) => (a.v > b.v ? a : b));
</script>

<template>
  <div class="space-y-6">
    <!-- Page introduction -->
    <div
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 class="text-2xl font-semibold tracking-tight text-slate-900">
        Rainfall monitoring
      </h2>
      <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
        CHIRPS rainfall estimates for the Gatumba study area, used to examine
        monthly and seasonal rainfall patterns relevant to flood exposure.
      </p>
    </div>

    <!-- Summary cards -->
    <div class="grid gap-4 sm:grid-cols-3">
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm text-slate-500">Annual mean rainfall (2020)</p>
        <p class="mt-2 text-3xl font-semibold text-slate-900">
          {{
            annualMean.toLocaleString("en-US", { minimumFractionDigits: 2 })
          }}
          mm
        </p>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm text-slate-500">Wettest month</p>
        <p class="mt-2 text-3xl font-semibold text-slate-900">
          {{ wettestMonth.m === "Dec" ? "December" : wettestMonth.m }}
        </p>
        <p class="mt-1 text-sm text-slate-500">
          {{ wettestMonth.v.toFixed(2) }} mm
        </p>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm text-slate-500">Data source</p>
        <p class="mt-2 text-3xl font-semibold text-slate-900">CHIRPS</p>
        <p class="mt-1 text-sm text-slate-500">2020 rainfall estimates</p>
      </div>
    </div>

    <!-- Monthly rainfall chart -->
    <div
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div>
        <h3 class="text-base font-semibold text-slate-900">
          Monthly rainfall distribution
        </h3>
        <p class="text-sm text-slate-500">
          Mean monthly rainfall across the Gatumba study area, 2020 (mm)
        </p>
      </div>

      <div class="mt-6 flex h-64 items-end gap-2 sm:gap-3">
        <div
          v-for="bar in months"
          :key="bar.m"
          class="flex h-full min-w-0 flex-1 flex-col items-center gap-2"
        >
          <span class="text-[10px] text-slate-500 sm:text-xs">
            {{ bar.v.toFixed(0) }}
          </span>

          <div
            class="flex min-h-0 w-full flex-1 items-end rounded-md bg-slate-50"
          >
            <div
              class="w-full rounded-md bg-gradient-to-t from-teal-600 to-sky-400 transition-all"
              :style="{ height: (bar.v / max) * 100 + '%' }"
              :title="`${bar.m}: ${bar.v.toFixed(2)} mm`"
            ></div>
          </div>

          <span class="text-[10px] text-slate-500 sm:text-xs">
            {{ bar.m }}
          </span>
        </div>
      </div>
    </div>

    <!-- Seasonal comparison -->
    <div
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div>
        <h3 class="text-base font-semibold text-slate-900">
          Seasonal rainfall comparison
        </h3>
        <p class="text-sm text-slate-500">
          Comparison between the March–May and October–December periods.
        </p>
      </div>

      <div class="mt-6 space-y-5">
        <div v-for="season in seasonalData" :key="season.name">
          <div class="mb-2 flex items-center justify-between gap-3">
            <span class="text-sm font-medium text-slate-700">
              {{ season.name }}
            </span>
            <span class="text-sm font-semibold text-slate-900">
              {{ season.value.toFixed(2) }} mm
            </span>
          </div>

          <div class="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              class="h-full rounded-full bg-gradient-to-r from-teal-600 to-sky-400"
              :style="{ width: (season.value / 500) * 100 + '%' }"
            ></div>
          </div>
        </div>
      </div>

      <div class="mt-6 rounded-xl bg-slate-50 p-4">
        <p class="text-sm font-medium text-slate-800">
          Seasonal difference: −85.69 mm
        </p>
        <p class="mt-1 text-sm text-slate-600">
          OND rainfall was approximately 18.13% lower than MAM rainfall in 2020.
        </p>
      </div>
    </div>

    <!-- Methodology note -->
    <div class="rounded-2xl border border-amber-200 bg-amber-50 p-5">
      <h3 class="text-sm font-semibold text-amber-900">Data interpretation</h3>
      <p class="mt-2 text-sm leading-6 text-amber-800">
        The rainfall analysis uses CHIRPS gridded rainfall estimates for 2020.
        The dataset has a spatial resolution of approximately 0.05 degrees.
        Therefore, rainfall values represent a coarse regional estimate and
        should not be interpreted as precise measurements at individual
        locations within Gatumba.
      </p>
    </div>
  </div>
</template>

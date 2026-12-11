<script setup>
import StatCard from "../components/StatCard.vue";
import MapPreview from "../components/MapPreview.vue";

const stats = [
  {
    label: "Reference event",
    value: "24 Apr 2020",
    note: "Historical OPERA / GFM analysis",
    tone: "teal",
  },
  {
    label: "Annual rainfall (2020)",
    value: "1,203.09 mm",
    note: "Mean CHIRPS estimate across 6 valid pixels",
    tone: "blue",
  },
  {
    label: "Combined detected area",
    value: "125.894 ha",
    note: "Area identified across OPERA and GFM detections",
    tone: "amber",
  },
  {
    label: "Model ROC-AUC",
    value: "0.712",
    note: "Exploratory Random Forest evaluation",
    tone: "rose",
  },
];

const observations = [
  {
    date: "24 Apr 2020",
    source: "OPERA / GFM",
    area: "Gatumba study area",
    status: "Analysed",
  },
];
</script>

<template>
  <div class="space-y-6">
    <!-- Page introduction -->
    <section
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div
        class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <h2 class="text-2xl font-semibold tracking-tight text-slate-900">
            Gatumba flood monitoring overview
          </h2>

          <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            Exploring historical flood observations, rainfall patterns, terrain
            characteristics, and machine-learning-based flood detection around
            Gatumba, Burundi. This is a research prototype, not an operational
            early-warning or forecasting system.
          </p>
        </div>

        <div class="flex flex-wrap gap-3">
          <RouterLink
            to="/map"
            class="inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-teal-800"
          >
            Open flood map
          </RouterLink>

          <RouterLink
            to="/observations"
            class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            View observations
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Summary statistics -->
    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard v-for="s in stats" :key="s.label" v-bind="s" />
    </section>

    <!-- Map and observations -->
    <section class="grid gap-6 xl:grid-cols-5">
      <div
        class="rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-3"
      >
        <div
          class="flex items-center justify-between border-b border-slate-100 px-5 py-4"
        >
          <div>
            <h3 class="text-base font-semibold text-slate-900">
              Gatumba flood analysis map
            </h3>

            <p class="text-sm text-slate-500">
              Gatumba and the Rusizi floodplain
            </p>
          </div>

          <span
            class="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
          >
            Map preview
          </span>
        </div>

        <div class="p-5">
          <MapPreview />
        </div>
      </div>

      <div
        class="rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2"
      >
        <div class="border-b border-slate-100 px-5 py-4">
          <h3 class="text-base font-semibold text-slate-900">
            Analysed flood observation
          </h3>
          <p class="text-sm text-slate-500">
            Historical satellite comparison - 24 April 2020
          </p>
        </div>

        <!-- Reference event -->
        <div class="overflow-x-auto">
          <table class="min-w-full text-left text-sm">
            <thead class="bg-slate-50 text-slate-500">
              <tr>
                <th class="px-5 py-3 font-medium">Date</th>
                <th class="px-5 py-3 font-medium">Source</th>
                <th class="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr class="text-slate-700">
                <td class="px-5 py-3">
                  <p class="font-medium text-slate-800">24 Apr 2020</p>
                  <p class="text-xs text-slate-500">Gatumba study area</p>
                </td>
                <td class="px-5 py-3">OPERA / GFM</td>
                <td class="px-5 py-3">
                  <span
                    class="inline-flex rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-700 ring-1 ring-teal-100"
                  >
                    Analysed
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Comparison summary -->
        <div class="border-t border-slate-100 px-5 py-4">
          <div class="mb-3">
            <h4 class="text-sm font-semibold text-slate-900">
              Satellite detection comparison
            </h4>
            <p class="mt-1 text-xs text-slate-500">
              Detected area by source, based on the reference event
            </p>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="h-2.5 w-2.5 rounded-full bg-sky-500"></span>
                <span class="text-sm text-slate-600">OPERA only</span>
              </div>
              <span class="text-sm font-semibold tabular-nums text-slate-900">
                118.817 ha
              </span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="h-2.5 w-2.5 rounded-full bg-teal-500"></span>
                <span class="text-sm text-slate-600">GFM only</span>
              </div>
              <span class="text-sm font-semibold tabular-nums text-slate-900">
                0.316 ha
              </span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="h-2.5 w-2.5 rounded-full bg-violet-500"></span>
                <span class="text-sm text-slate-600">Detected by both</span>
              </div>
              <span class="text-sm font-semibold tabular-nums text-slate-900">
                6.761 ha
              </span>
            </div>
          </div>

          <div class="mt-4 rounded-lg bg-slate-50 p-3">
            <div class="flex items-center justify-between gap-3">
              <span class="text-sm font-medium text-slate-700">
                Combined detected area
              </span>
              <span class="text-base font-bold tabular-nums text-slate-900">
                125.894 ha
              </span>
            </div>
          </div>

          <p class="mt-3 text-xs leading-5 text-slate-500">
            These figures represent areas identified by the satellite
            comparison. Differences between datasets do not establish which
            source is more accurate.
          </p>
        </div>

        <div class="border-t border-slate-100 px-5 py-3">
          <RouterLink
            to="/observations"
            class="text-sm font-medium text-teal-700 hover:text-teal-800"
          >
            View analysis details →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Project information cards -->
    <section class="grid gap-6 lg:grid-cols-3">
      <!-- Rainfall -->
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm font-medium text-slate-500">Rainfall context</p>

        <p class="mt-2 text-lg font-semibold text-slate-900">
          Understanding seasonal rainfall patterns
        </p>

        <p class="mt-2 text-sm leading-6 text-slate-600">
          CHIRPS rainfall estimates are used to examine monthly and seasonal
          rainfall patterns around Gatumba. The 2020 annual mean was 1,203.09 mm
          across six valid pixels.
        </p>

        <RouterLink
          to="/rainfall"
          class="mt-4 inline-block text-sm font-medium text-teal-700 hover:text-teal-800"
        >
          Explore rainfall →
        </RouterLink>
      </div>

      <!-- AI analysis -->
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm font-medium text-slate-500">AI analysis</p>

        <p class="mt-2 text-lg font-semibold text-slate-900">
          Exploratory flood-detection model
        </p>

        <p class="mt-2 text-sm leading-6 text-slate-600">
          A Random Forest model combines elevation, slope, and river distance to
          produce a spatial flood-detection score. It achieved a ROC-AUC of
          0.712 during spatial evaluation. The score is not a calibrated flood
          probability or a forecast.
        </p>

        <RouterLink
          to="/ai-analysis"
          class="mt-4 inline-block text-sm font-medium text-teal-700 hover:text-teal-800"
        >
          See model details →
        </RouterLink>
      </div>

      <!-- Data sources -->
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm font-medium text-slate-500">Data sources</p>

        <p class="mt-2 text-lg font-semibold text-slate-900">
          Built on open geospatial datasets
        </p>

        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="t in [
              'NASA OPERA',
              'GFM',
              'CHIRPS',
              'Elevation',
              'Slope',
              'River distance',
            ]"
            :key="t"
            class="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
          >
            {{ t }}
          </span>
        </div>

        <RouterLink
          to="/data-sources"
          class="mt-4 inline-block text-sm font-medium text-teal-700 hover:text-teal-800"
        >
          Browse datasets →
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const metrics = [
  {
    label: "ROC-AUC",
    value: "0.712",
    description: "Ability to distinguish the two classes",
  },
  {
    label: "Accuracy",
    value: "84.88%",
    description: "Overall correctly classified observations",
  },
  {
    label: "Precision",
    value: "8.49%",
    description: "Detected positives that were labelled positive",
  },
  {
    label: "Recall",
    value: "32.03%",
    description: "Detected positive cases identified by the model",
  },
  {
    label: "Specificity",
    value: "86.89%",
    description: "Correctly identified non-detections",
  },
  {
    label: "F1-score",
    value: "13.42%",
    description: "Balance between precision and recall",
  },
  {
    label: "Balanced accuracy",
    value: "59.46%",
    description: "Average of sensitivity and specificity",
  },
];

const factors = [
  {
    name: "River distance",
    value: 0.08604873,
    display: "0.08605",
  },
  {
    name: "Elevation",
    value: 0.05844008,
    display: "0.05844",
  },
  {
    name: "Slope",
    value: 0.01737695,
    display: "0.01738",
  },
];

const maxImportance = Math.max(...factors.map((f) => f.value));
</script>

<template>
  <div class="space-y-6">
    <!-- Introduction -->
    <div
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 class="text-2xl font-semibold tracking-tight text-slate-900">
        AI flood-detection analysis
      </h2>
      <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
        An exploratory Random Forest model uses terrain and hydrological
        predictors to generate a spatial flood-detection score for Gatumba. This
        score is not a calibrated flood probability or an operational flood
        warning.
      </p>
    </div>

    <!-- Model metrics -->
    <div>
      <div class="mb-4">
        <h3 class="text-base font-semibold text-slate-900">Model evaluation</h3>
        <p class="text-sm text-slate-500">
          Performance on the spatially held-out test dataset.
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div
          v-for="m in metrics"
          :key="m.label"
          class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p class="text-sm text-slate-500">{{ m.label }}</p>
          <p class="mt-2 text-3xl font-semibold text-slate-900">
            {{ m.value }}
          </p>
          <p class="mt-2 text-xs leading-5 text-slate-500">
            {{ m.description }}
          </p>
        </div>
      </div>
    </div>

    <!-- Predictor importance and limitations -->
    <div class="grid gap-6 lg:grid-cols-2">
      <div
        class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <h3 class="text-base font-semibold text-slate-900">
          Predictor importance
        </h3>
        <p class="mt-1 text-sm text-slate-500">
          Random Forest permutation importance
        </p>

        <div class="mt-6 space-y-5">
          <div v-for="f in factors" :key="f.name">
            <div class="flex items-center justify-between gap-3 text-sm">
              <span class="font-medium text-slate-800">
                {{ f.name }}
              </span>
              <span class="font-medium tabular-nums text-slate-600">
                {{ f.display }}
              </span>
            </div>

            <div class="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                class="h-full rounded-full bg-gradient-to-r from-teal-600 to-sky-400"
                :style="{ width: (f.value / maxImportance) * 100 + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <p
          class="mt-6 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600"
        >
          River distance had the highest permutation importance, followed by
          elevation and slope. These values describe the model's reliance on
          each predictor, not a causal relationship with flooding.
        </p>
      </div>

      <div
        class="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-sm sm:p-6"
      >
        <h3 class="text-base font-semibold text-amber-900">
          Model limitations
        </h3>

        <ul
          class="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-amber-900/90"
        >
          <li>
            The model is event-based and uses satellite observations from 24
            April 2020.
          </li>
          <li>
            Training labels are derived from OPERA and GFM observations, not
            independently verified ground flood reports.
          </li>
          <li>
            The dataset is highly imbalanced, which affects the interpretation
            of accuracy and precision.
          </li>
          <li>
            The output is a relative flood-detection score, not a calibrated
            probability of flooding.
          </li>
          <li>
            The model does not provide live forecasting or operational
            early-warning services.
          </li>
        </ul>
      </div>
    </div>

    <!-- Interpretation -->
    <div
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h3 class="text-base font-semibold text-slate-900">
        Understanding the results
      </h3>

      <p class="mt-2 text-sm leading-6 text-slate-600">
        Although the model achieved 84.88% accuracy, its precision was 8.49% and
        recall was 32.03%. This means that many observations predicted as
        positive were not positive according to the satellite-derived reference
        labels, and the model identified only a portion of the reference
        positive cases. Accuracy should therefore not be considered on its own
        when assessing model performance.
      </p>
    </div>
  </div>
</template>

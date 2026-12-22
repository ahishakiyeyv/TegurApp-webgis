<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const mapElement = ref(null);

let map = null;
let boundaryLayer = null;
let rfScoreLayer = null;
let statusTimer = null;

const mapStatus = ref("Loading map...");
const mapError = ref("");
const showStatus = ref(true);

function flashStatus(message, persist = false) {
  mapStatus.value = message;
  showStatus.value = true;
  if (statusTimer) clearTimeout(statusTimer);
  if (!persist) {
    statusTimer = setTimeout(() => {
      showStatus.value = false;
    }, 3000);
  }
}

onMounted(async () => {
  map = L.map(mapElement.value, {
    zoomControl: true,
    scrollWheelZoom: true,
    minZoom: 10,
    maxZoom: 18,
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map);

  rfScoreLayer = L.tileLayer("/tiles/gatumba_rf_score_xyz/{z}/{x}/{y}.png", {
    minZoom: 10,
    maxZoom: 18,
    maxNativeZoom: 16,
    opacity: 0.7,
    attribution: "TegurApp | Random Forest flood-detection score",
  });

  rfScoreLayer.addTo(map);

  try {
    const response = await fetch("/data/gatumba_boundary.geojson");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const boundaryData = await response.json();

    boundaryLayer = L.geoJSON(boundaryData, {
      style: {
        color: "#0f766e",
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0,
        dashArray: "7 5",
      },
    }).addTo(map);

    const bounds = boundaryLayer.getBounds();

    if (!bounds.isValid()) {
      throw new Error("The boundary contains no valid geometry.");
    }

    map.fitBounds(bounds, { padding: [15, 15] });
    flashStatus("Study area loaded");
  } catch (error) {
    console.error("Overview map error:", error);
    mapError.value = error.message;
    flashStatus("Map boundary unavailable");

    // Approximate fallback view if the boundary fails to load.
    map.setView([-3.35, 29.3], 12);
  }

  setTimeout(() => {
    map?.invalidateSize();
  }, 100);
});

onBeforeUnmount(() => {
  if (statusTimer) clearTimeout(statusTimer);
  if (map) {
    map.remove();
    map = null;
  }

  boundaryLayer = null;
  rfScoreLayer = null;
});
</script>

<template>
  <div>
    <div class="relative">
      <div
        ref="mapElement"
        class="h-[280px] w-full overflow-hidden rounded-xl sm:h-[340px]"
      ></div>

      <div
        v-if="showStatus"
        class="absolute left-3 top-3 z-[1000] rounded-lg bg-white/95 px-3 py-2 text-xs font-medium text-slate-700 shadow-sm"
      >
        {{ mapStatus }}
      </div>
    </div>

    <div class="mt-3 space-y-3 rounded-lg bg-slate-50 px-4 py-3">
      <div>
        <p class="text-xs font-semibold text-slate-800">
          Random Forest flood-detection score
        </p>

        <div
          class="mt-2 h-3 rounded-full"
          style="
            background: linear-gradient(
              to right,
              #ffffcc,
              #a1dab4,
              #41b6c4,
              #2c7fb8,
              #253494
            );
          "
        ></div>

        <div class="mt-1 flex justify-between text-[11px] text-slate-500">
          <span>0</span>
          <span>1</span>
        </div>

        <p class="mt-1 text-xs text-slate-500">
          Relative model score, not a calibrated flood probability.
        </p>
      </div>

      <div class="flex items-center gap-2 border-t border-slate-200 pt-2">
        <span class="inline-block h-0.5 w-5 rounded bg-teal-700"></span>
        <span class="text-xs text-slate-600">Gatumba study-area boundary</span>
      </div>
    </div>

    <p v-if="mapError" class="mt-2 text-xs text-red-600">
      {{ mapError }}
    </p>
  </div>
</template>

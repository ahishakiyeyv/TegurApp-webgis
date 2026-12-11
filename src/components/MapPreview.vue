<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const mapElement = ref(null);

let map = null;
let boundaryLayer = null;
let rfScoreLayer = null;

const mapStatus = ref("Loading map...");
const mapError = ref("");

onMounted(async () => {
  map = L.map(mapElement.value, {
    zoomControl: true,
    scrollWheelZoom: false,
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
    mapStatus.value = "Study area loaded";
  } catch (error) {
    console.error("Overview map error:", error);
    mapStatus.value = "Map boundary unavailable";
    mapError.value = error.message;

    // Approximate fallback view if the boundary fails to load.
    map.setView([-3.35, 29.3], 12);
  }

  setTimeout(() => {
    map?.invalidateSize();
  }, 100);
});

onBeforeUnmount(() => {
  if (map) {
    map.remove();
    map = null;
  }

  boundaryLayer = null;
  rfScoreLayer = null;
});
</script>

<template>
  <div class="relative">
    <div
      ref="mapElement"
      class="h-[280px] w-full overflow-hidden rounded-xl sm:h-[340px]"
    ></div>

    <div
      class="absolute left-3 top-3 z-[1000] rounded-lg bg-white/95 px-3 py-2 text-xs font-medium text-slate-700 shadow-sm"
    >
      {{ mapStatus }}
    </div>

    <p v-if="mapError" class="mt-2 text-xs text-red-600">
      {{ mapError }}
    </p>
  </div>
</template>

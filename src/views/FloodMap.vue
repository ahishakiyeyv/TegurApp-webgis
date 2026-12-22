<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const mapElement = ref(null);

// Basemap
const basemap = ref("osm");

// Layer visibility
const showElevation = ref(false);
const showSlope = ref(false);
const showRiverDistance = ref(false);
const showRfScore = ref(true);
const showOpera = ref(false);
const showGfm = ref(false);
const showBoundary = ref(true);

// Layer opacity
const elevationOpacity = ref(0.75);
const slopeOpacity = ref(0.75);
const riverDistanceOpacity = ref(0.75);
const rfOpacity = ref(0.75);
const operaOpacity = ref(0.8);
const gfmOpacity = ref(0.8);

// Leaflet map and layers
let map = null;

let osmLayer = null;
let satelliteLayer = null;

let elevationLayer = null;
let slopeLayer = null;
let riverDistanceLayer = null;
let rfScoreLayer = null;
let operaLayer = null;
let gfmLayer = null;
let boundaryLayer = null;

// Boundary status
const boundaryStatus = ref("Loading study-area boundary...");
const boundaryError = ref("");

function syncLayer(layer, visible) {
  if (!map || !layer) return;

  if (visible && !map.hasLayer(layer)) {
    layer.addTo(map);
  } else if (!visible && map.hasLayer(layer)) {
    map.removeLayer(layer);
  }
}

function updateBasemap() {
  if (!map) return;

  syncLayer(osmLayer, basemap.value === "osm");
  syncLayer(satelliteLayer, basemap.value === "satellite");

  const activeBase = basemap.value === "satellite" ? satelliteLayer : osmLayer;
  if (activeBase && map.hasLayer(activeBase)) {
    activeBase.bringToBack();
  }
}

function updateLayerVisibility() {
  if (!map) return;

  // Terrain layers
  syncLayer(elevationLayer, showElevation.value);
  syncLayer(slopeLayer, showSlope.value);
  syncLayer(riverDistanceLayer, showRiverDistance.value);

  // Flood analysis layers
  syncLayer(rfScoreLayer, showRfScore.value);
  syncLayer(operaLayer, showOpera.value);
  syncLayer(gfmLayer, showGfm.value);

  // Study-area boundary
  syncLayer(boundaryLayer, showBoundary.value);

  // Keep boundary above raster layers
  if (showBoundary.value && boundaryLayer && map.hasLayer(boundaryLayer)) {
    boundaryLayer.bringToFront();
  }
}

function updateLayerOpacity() {
  if (elevationLayer) {
    elevationLayer.setOpacity(elevationOpacity.value);
  }

  if (slopeLayer) {
    slopeLayer.setOpacity(slopeOpacity.value);
  }

  if (riverDistanceLayer) {
    riverDistanceLayer.setOpacity(riverDistanceOpacity.value);
  }

  if (rfScoreLayer) {
    rfScoreLayer.setOpacity(rfOpacity.value);
  }

  if (operaLayer) {
    operaLayer.setOpacity(operaOpacity.value);
  }

  if (gfmLayer) {
    gfmLayer.setOpacity(gfmOpacity.value);
  }
}

// Watch basemap
watch(basemap, updateBasemap);

// Watch layer visibility
watch(
  [
    showElevation,
    showSlope,
    showRiverDistance,
    showRfScore,
    showOpera,
    showGfm,
    showBoundary,
  ],
  updateLayerVisibility,
);

// Watch layer opacity
watch(
  [
    elevationOpacity,
    slopeOpacity,
    riverDistanceOpacity,
    rfOpacity,
    operaOpacity,
    gfmOpacity,
  ],
  updateLayerOpacity,
);

onMounted(async () => {
  // Initialize Leaflet map
  map = L.map(mapElement.value, {
    zoomControl: false,
    minZoom: 10,
    maxZoom: 18,
  });

  // Basemaps
  osmLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  });

  satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution:
        "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
      maxZoom: 19,
    },
  );

  // Zoom control
  L.control.zoom({ position: "topright" }).addTo(map);

  // Scale bar
  L.control
    .scale({
      position: "bottomright",
      metric: true,
      imperial: false,
    })
    .addTo(map);

  // Elevation tiles
  elevationLayer = L.tileLayer("/tiles/elevation_xyz/{z}/{x}/{y}.png", {
    minZoom: 10,
    maxZoom: 16,
    maxNativeZoom: 16,
    opacity: elevationOpacity.value,
    attribution: "TegurApp | Elevation data",
    errorTileUrl: "",
  });

  // Slope tiles
  slopeLayer = L.tileLayer("/tiles/slope_xyz/{z}/{x}/{y}.png", {
    minZoom: 10,
    maxZoom: 16,
    maxNativeZoom: 16,
    opacity: slopeOpacity.value,
    attribution: "TegurApp | Slope analysis",
    errorTileUrl: "",
  });

  // Distance from river tiles
  riverDistanceLayer = L.tileLayer(
    "/tiles/river_distance_xyz/{z}/{x}/{y}.png",
    {
      minZoom: 10,
      maxZoom: 16,
      maxNativeZoom: 16,
      opacity: riverDistanceOpacity.value,
      attribution: "TegurApp | Distance from river analysis",
      errorTileUrl: "",
    },
  );

  // Random Forest flood-detection score
  rfScoreLayer = L.tileLayer("/tiles/gatumba_rf_score_xyz/{z}/{x}/{y}.png", {
    minZoom: 10,
    maxZoom: 18,
    maxNativeZoom: 16,
    opacity: rfOpacity.value,
    attribution: "TegurApp | Random Forest flood-detection score",
    errorTileUrl: "",
  });

  // OPERA flood observations
  operaLayer = L.tileLayer("/tiles/opera_xyz/{z}/{x}/{y}.png", {
    minZoom: 10,
    maxZoom: 16,
    maxNativeZoom: 16,
    opacity: operaOpacity.value,
    attribution: "OPERA satellite flood observations",
    errorTileUrl: "",
  });

  // Global Flood Monitoring observations
  gfmLayer = L.tileLayer("/tiles/gfm_xyz/{z}/{x}/{y}.png", {
    minZoom: 10,
    maxZoom: 16,
    maxNativeZoom: 16,
    opacity: gfmOpacity.value,
    attribution: "Global Flood Monitoring",
    errorTileUrl: "",
  });

  // Load Gatumba boundary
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
    });

    const bounds = boundaryLayer.getBounds();

    if (!bounds.isValid()) {
      throw new Error("The GeoJSON contains no valid boundary geometry.");
    }

    map.fitBounds(bounds, { padding: [25, 25] });
    boundaryStatus.value = "Boundary loaded";
  } catch (error) {
    console.error("Failed to load Gatumba boundary:", error);
    boundaryStatus.value = "Boundary unavailable";
    boundaryError.value = error.message;
  }

  // Apply initial layer visibility and opacity
  updateBasemap();
  updateLayerVisibility();
  updateLayerOpacity();
});

onBeforeUnmount(() => {
  if (map) {
    map.remove();
    map = null;
  }

  osmLayer = null;
  satelliteLayer = null;

  elevationLayer = null;
  slopeLayer = null;
  riverDistanceLayer = null;
  rfScoreLayer = null;
  operaLayer = null;
  gfmLayer = null;
  boundaryLayer = null;
});
</script>

<template>
  <div class="space-y-6">
    <!-- Map introduction -->
    <div
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div
        class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <h2 class="text-2xl font-semibold tracking-tight text-slate-900">
            Interactive flood map
          </h2>

          <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            Explore terrain characteristics, distance from rivers, historical
            satellite flood observations and modelled flood-detection scores for
            Gatumba.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <span
            class="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 ring-1 ring-sky-100"
          >
            OPERA
          </span>

          <span
            class="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 ring-1 ring-teal-100"
          >
            GFM
          </span>

          <span
            class="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 ring-1 ring-amber-100"
          >
            Random Forest
          </span>
        </div>
      </div>
    </div>

    <!-- Map and controls -->
    <div class="grid gap-6 lg:grid-cols-4">
      <!-- Map -->
      <div
        class="order-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:order-2 lg:col-span-3"
      >
        <div
          ref="mapElement"
          class="h-[420px] w-full overflow-hidden rounded-xl sm:h-[560px]"
        ></div>

        <!-- Dynamic legends -->
        <div class="mt-3 space-y-3 rounded-lg bg-slate-50 px-4 py-3">
          <!-- Elevation legend -->
          <div v-if="showElevation">
            <p class="text-xs font-semibold text-slate-800">
              Elevation (metres)
            </p>

            <div
              class="mt-2 h-3 rounded-full"
              style="
                background: linear-gradient(
                  to right,
                  #2d6937,
                  #739b4b,
                  #bebf69,
                  #dcbe7d,
                  #91806d,
                  #f5f0e1
                );
              "
            ></div>

            <div class="mt-1 flex justify-between text-[11px] text-slate-500">
              <span>742 m</span>
              <span>796 m</span>
            </div>
          </div>

          <!-- Slope legend -->
          <div v-if="showSlope">
            <p class="text-xs font-semibold text-slate-800">Slope (degrees)</p>

            <div
              class="mt-2 h-3 rounded-full"
              style="
                background: linear-gradient(
                  to right,
                  #f5f5dc,
                  #d2e6aa,
                  #96c378,
                  #f5cd69,
                  #e6874b,
                  #be4b37,
                  #78232d
                );
              "
            ></div>

            <div class="mt-1 flex justify-between text-[11px] text-slate-500">
              <span>0°</span>
              <span>26.03°</span>
            </div>
          </div>

          <!-- River distance legend -->
          <div v-if="showRiverDistance">
            <p class="text-xs font-semibold text-slate-800">
              Distance from river (metres)
            </p>

            <div
              class="mt-2 h-3 rounded-full"
              style="
                background: linear-gradient(
                  to right,
                  #0868ac,
                  #67a9cf,
                  #d1e5f0,
                  #fdd49e,
                  #f16913
                );
              "
            ></div>

            <div class="mt-1 flex justify-between text-[11px] text-slate-500">
              <span>0 m (near river)</span>
              <span>3,104 m (farther away)</span>
            </div>

            <p class="mt-1 text-xs text-slate-500">
              Lower values indicate locations closer to mapped rivers.
            </p>
          </div>

          <!-- Random Forest legend -->
          <div v-if="showRfScore">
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

          <!-- OPERA and GFM legends -->
          <div v-if="showOpera || showGfm" class="flex flex-wrap gap-4">
            <div v-if="showOpera" class="flex items-center gap-2">
              <span class="h-3 w-3 rounded-sm bg-sky-600"></span>
              <span class="text-xs text-slate-600"> OPERA observations </span>
            </div>

            <div v-if="showGfm" class="flex items-center gap-2">
              <span class="h-3 w-3 rounded-sm bg-teal-600"></span>
              <span class="text-xs text-slate-600"> GFM observations </span>
            </div>
          </div>

          <!-- Empty legend state -->
          <div
            v-if="
              !showElevation &&
              !showSlope &&
              !showRiverDistance &&
              !showRfScore &&
              !showOpera &&
              !showGfm
            "
          >
            <p class="text-xs text-slate-500">
              No analysis layer is currently visible. Select a layer to display
              its legend.
            </p>
          </div>

          <div class="border-t border-slate-200 pt-2 text-xs text-slate-500">
            Historical reference date: 24 April 2020
          </div>
        </div>
      </div>

      <!-- Layer controls -->
      <div class="order-2 space-y-4 lg:order-1 lg:col-span-1">
        <!-- Basemap -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 class="text-sm font-semibold text-slate-900">Basemap</h3>

          <p class="mt-1 text-xs text-slate-500">
            Switch the background map.
          </p>

          <div class="mt-4 space-y-2">
            <label class="flex items-center gap-3 text-sm text-slate-700">
              <input
                v-model="basemap"
                type="radio"
                value="osm"
                class="h-4 w-4 border-slate-300 text-teal-700 focus:ring-teal-600"
              />
              <span>OpenStreetMap</span>
            </label>

            <label class="flex items-center gap-3 text-sm text-slate-700">
              <input
                v-model="basemap"
                type="radio"
                value="satellite"
                class="h-4 w-4 border-slate-300 text-teal-700 focus:ring-teal-600"
              />
              <span>Satellite</span>
            </label>
          </div>
        </div>

        <!-- Terrain -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 class="text-sm font-semibold text-slate-900">Terrain</h3>

          <p class="mt-1 text-xs text-slate-500">
            Physical characteristics of the study area.
          </p>

          <div class="mt-4 space-y-4">
            <!-- Elevation -->
            <div>
              <label class="flex items-center gap-3 text-sm text-slate-700">
                <input
                  v-model="showElevation"
                  type="checkbox"
                  class="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>Elevation</span>
              </label>

              <div v-if="showElevation" class="ml-7 mt-2">
                <div class="flex justify-between text-xs text-slate-500">
                  <span>Opacity</span>
                  <span>{{ Math.round(elevationOpacity * 100) }}%</span>
                </div>

                <input
                  v-model.number="elevationOpacity"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  class="mt-1 w-full accent-teal-700"
                />
              </div>
            </div>

            <!-- Slope -->
            <div>
              <label class="flex items-center gap-3 text-sm text-slate-700">
                <input
                  v-model="showSlope"
                  type="checkbox"
                  class="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>Slope</span>
              </label>

              <div v-if="showSlope" class="ml-7 mt-2">
                <div class="flex justify-between text-xs text-slate-500">
                  <span>Opacity</span>
                  <span>{{ Math.round(slopeOpacity * 100) }}%</span>
                </div>

                <input
                  v-model.number="slopeOpacity"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  class="mt-1 w-full accent-teal-700"
                />
              </div>
            </div>

            <!-- Distance from river -->
            <div>
              <label class="flex items-center gap-3 text-sm text-slate-700">
                <input
                  v-model="showRiverDistance"
                  type="checkbox"
                  class="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>Distance from river</span>
              </label>

              <div v-if="showRiverDistance" class="ml-7 mt-2">
                <div class="flex justify-between text-xs text-slate-500">
                  <span>Opacity</span>
                  <span>{{ Math.round(riverDistanceOpacity * 100) }}%</span>
                </div>

                <input
                  v-model.number="riverDistanceOpacity"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  class="mt-1 w-full accent-teal-700"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Flood analysis -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 class="text-sm font-semibold text-slate-900">Flood analysis</h3>

          <p class="mt-1 text-xs text-slate-500">
            Modelled scores and satellite observations.
          </p>

          <div class="mt-4 space-y-4">
            <!-- Random Forest -->
            <div>
              <label class="flex items-center gap-3 text-sm text-slate-700">
                <input
                  v-model="showRfScore"
                  type="checkbox"
                  class="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>AI detection score</span>
              </label>

              <div v-if="showRfScore" class="ml-7 mt-2">
                <div class="flex justify-between text-xs text-slate-500">
                  <span>Opacity</span>
                  <span>{{ Math.round(rfOpacity * 100) }}%</span>
                </div>

                <input
                  v-model.number="rfOpacity"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  class="mt-1 w-full accent-teal-700"
                />
              </div>
            </div>

            <!-- OPERA -->
            <div>
              <label class="flex items-center gap-3 text-sm text-slate-700">
                <input
                  v-model="showOpera"
                  type="checkbox"
                  class="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>Flood extent (OPERA)</span>
              </label>

              <div v-if="showOpera" class="ml-7 mt-2">
                <div class="flex justify-between text-xs text-slate-500">
                  <span>Opacity</span>
                  <span>{{ Math.round(operaOpacity * 100) }}%</span>
                </div>

                <input
                  v-model.number="operaOpacity"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  class="mt-1 w-full accent-teal-700"
                />
              </div>
            </div>

            <!-- GFM -->
            <div>
              <label class="flex items-center gap-3 text-sm text-slate-700">
                <input
                  v-model="showGfm"
                  type="checkbox"
                  class="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>Flood extent (GFM)</span>
              </label>

              <div v-if="showGfm" class="ml-7 mt-2">
                <div class="flex justify-between text-xs text-slate-500">
                  <span>Opacity</span>
                  <span>{{ Math.round(gfmOpacity * 100) }}%</span>
                </div>

                <input
                  v-model.number="gfmOpacity"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  class="mt-1 w-full accent-teal-700"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Reference -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 class="text-sm font-semibold text-slate-900">Reference</h3>

          <label class="mt-4 flex items-center gap-3 text-sm text-slate-700">
            <input
              v-model="showBoundary"
              type="checkbox"
              class="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
            />
            <span>Gatumba boundary</span>
          </label>

          <div class="mt-4 border-t border-slate-100 pt-3">
            <p class="text-xs text-slate-500">Study-area boundary</p>

            <p
              class="mt-1 text-xs font-medium"
              :class="boundaryError ? 'text-red-600' : 'text-teal-700'"
            >
              {{ boundaryStatus }}
            </p>

            <p v-if="boundaryError" class="mt-1 text-xs text-red-600">
              {{ boundaryError }}
            </p>
          </div>
        </div>

        <!-- Study area -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 class="text-sm font-semibold text-slate-900">Study area</h3>

          <p class="mt-2 text-sm text-slate-600">
            Gatumba, Bujumbura Rural Province, Burundi
          </p>

          <p class="mt-3 text-xs text-slate-500">
            Focus: Rusizi River floodplain
          </p>
        </div>

        <!-- Research limitation -->
        <div class="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p class="text-xs font-semibold text-amber-900">Research prototype</p>

          <p class="mt-1 text-xs leading-5 text-amber-800">
            The Random Forest model uses flood observations from 24 April 2020.
            Its score is not a live flood forecast or a calibrated probability.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

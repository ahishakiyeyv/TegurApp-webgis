<script setup>
const sources = [
  {
    name: "NASA OPERA",
    category: "Flood observations",
    tag: "Flood",
    type: "Original dataset",
    description:
      "Satellite-derived surface water and flood-related observations used to identify potential flood extent in the Gatumba study area.",
    usage:
      "Compared with GFM observations to examine areas of agreement and differences in flood detection.",
    details: [
      "Reference comparison event: 24 April 2020",
      "Used in the flood comparison and AI training labels",
    ],
    sourceUrl: "https://www.jpl.nasa.gov/go/opera/products/dswx-product-suite/",
    sourceLabel: "View official source",
    downloadUrl: "https://search.earthdata.nasa.gov/search?q=OPERA%20DSWx",
    downloadLabel: "Find and download data",
  },
  {
    name: "Global Flood Monitoring (GFM)",
    category: "Flood observations",
    tag: "Flood",
    type: "Original dataset",
    description:
      "Satellite-based flood monitoring observations used alongside OPERA to examine detected floodwater.",
    usage:
      "Used to compare flood detections and identify areas detected by GFM, OPERA, or both.",
    details: [
      "Reference comparison event: 24 April 2020",
      "Used in the flood comparison and AI training labels",
    ],
    sourceUrl: "https://emergency.copernicus.eu/data/",
    sourceLabel: "View official source",
    downloadUrl: "https://emergency.copernicus.eu/data/",
    downloadLabel: "Access GFM downloads",
  },
  {
    name: "CHIRPS",
    category: "Rainfall estimates",
    tag: "Rainfall",
    type: "Original dataset",
    description:
      "Climate Hazards Group InfraRed Precipitation with Station data, providing gridded rainfall estimates.",
    usage:
      "Used to examine monthly rainfall distribution and compare March–May (MAM) and October–December (OND) rainfall in 2020.",
    details: [
      "Analysis year: 2020",
      "Approximate spatial resolution: 0.05 degrees",
      "Annual mean rainfall: 1,203.09 mm",
      "Dataset version: CHIRPS v2",
    ],
    sourceUrl: "https://www.chc.ucsb.edu/data/chirps",
    sourceLabel: "View official source",
    downloadUrl: "https://data.chc.ucsb.edu/products/CHIRPS/v2.0/",
    downloadLabel: "Access CHIRPS v2 downloads",
  },
  {
    name: "Digital Elevation Model (DEM)",
    category: "Terrain data",
    tag: "Terrain",
    type: "Original dataset",
    description:
      "SRTM elevation data representing terrain height across the Gatumba study area.",
    usage:
      "Used to understand terrain conditions and as an input predictor in the Random Forest model.",
    details: [
      "Original dataset: SRTM 1 Arc-Second Global",
      "Data provider: USGS / NASA",
      "Processed elevation grid: 30 m",
      "Elevation range: 742–796 m",
      "Mean elevation: 777.05 m",
    ],
    sourceUrl:
      "https://www.usgs.gov/centers/eros/science/usgs-eros-archive-digital-elevation-shuttle-radar-topography-mission-srtm-1-arc-second-global",
    sourceLabel: "View official source",
    downloadUrl: "https://earthexplorer.usgs.gov/",
    downloadLabel: "Access DEM data",
  },
  {
    name: "Slope",
    category: "Terrain derivative",
    tag: "Terrain",
    type: "Derived dataset",
    description:
      "Terrain slope derived from the SRTM elevation model, representing the steepness of the land surface across Gatumba.",
    usage:
      "Used as a terrain predictor in the Random Forest model to examine the relationship between land steepness and flood detection.",
    details: [
      "Original elevation source: SRTM 1 Arc-Second Global",
      "Data provider: USGS / NASA",
      "Processing software: QGIS",
      "Processed grid: 30 m",
      "Slope range: 0–26.03 degrees",
      "Mean slope: 2.15 degrees",
    ],
    sourceUrl:
      "https://www.usgs.gov/centers/eros/science/usgs-eros-archive-digital-elevation-shuttle-radar-topography-mission-srtm-1-arc-second-global",
    sourceLabel: "View original DEM source",
    downloadUrl: "https://earthexplorer.usgs.gov/",
    downloadLabel: "Access original DEM",
    note: "This is a derived dataset, not a separately downloaded product. It was calculated in QGIS from the SRTM elevation raster.",
  },
  {
    name: "River Network and Distance",
    category: "Hydrology",
    tag: "Hydrology",
    type: "Derived dataset",
    description:
      "The river network was obtained from OpenStreetMap and accessed through QGIS. It was used to calculate the distance of locations from nearby rivers.",
    usage:
      "Supports the analysis of how proximity to rivers relates to flood detection in Gatumba.",
    details: [
      "Original river network: OpenStreetMap",
      "Access and processing: QGIS",
      "Derived layer: Distance from rivers",
      "Used as a Random Forest model predictor",
    ],
    sourceUrl: "https://www.openstreetmap.org/",
    sourceLabel: "View OpenStreetMap",
    downloadUrl: "https://www.openstreetmap.org/export",
    downloadLabel: "Explore map data",
  },
  {
    name: "Gatumba Study-Area Boundary",
    category: "Geographical data",
    tag: "Boundary",
    type: "Original dataset",
    description:
      "The geographical boundary defining the Gatumba study area was obtained from the Humanitarian Data Exchange (HDX).",
    usage:
      "Used to define the study area, clip spatial datasets, and limit the flood analysis to Gatumba.",
    details: [
      "Original source: Humanitarian Data Exchange (HDX)",
      "Used for spatial clipping and study-area definition",
      "WebGIS boundary format: GeoJSON",
    ],
    sourceUrl: "https://data.humdata.org/",
    sourceLabel: "Visit HDX",
    downloadUrl: "https://data.humdata.org/",
    downloadLabel: "Explore HDX datasets",
  },
];

const tagClass = (tag) => {
  const classes = {
    Flood: "bg-sky-50 text-sky-700 ring-sky-100",
    Rainfall: "bg-indigo-50 text-indigo-700 ring-indigo-100",
    Terrain: "bg-amber-50 text-amber-700 ring-amber-100",
    Hydrology: "bg-teal-50 text-teal-700 ring-teal-100",
    Boundary: "bg-slate-100 text-slate-700 ring-slate-200",
  };

  return classes[tag] || "bg-slate-100 text-slate-700 ring-slate-200";
};
</script>

<template>
  <div class="space-y-6">
    <!-- Page introduction -->
    <div
      class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 class="text-2xl font-semibold tracking-tight text-slate-900">
        Data sources
      </h2>

      <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
        Explore the geospatial datasets used to analyse historical flood
        observations, rainfall patterns, terrain conditions and flood-detection
        scores across the Gatumba study area.
      </p>

      <p class="mt-3 text-xs leading-5 text-slate-500">
        Official source and download links are provided where available. Some
        layers are derived from other datasets through GIS processing.
      </p>
    </div>

    <!-- Source cards -->
    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <article
        v-for="source in sources"
        :key="source.name"
        class="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <!-- Card heading -->
        <div class="flex items-start justify-between gap-3">
          <h3 class="text-base font-semibold text-slate-900">
            {{ source.name }}
          </h3>

          <span
            class="inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ring-1"
            :class="tagClass(source.tag)"
          >
            {{ source.tag }}
          </span>
        </div>

        <p
          class="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400"
        >
          {{ source.category }}
        </p>

        <div class="mt-3">
          <span
            class="inline-flex rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600"
          >
            {{ source.type }}
          </span>
        </div>

        <!-- Description -->
        <p class="mt-3 text-sm leading-6 text-slate-600">
          {{ source.description }}
        </p>

        <!-- Application -->
        <div class="mt-4 border-t border-slate-100 pt-4">
          <p
            class="text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            Application in TegurApp
          </p>

          <p class="mt-2 text-sm leading-6 text-slate-600">
            {{ source.usage }}
          </p>
        </div>

        <!-- Dataset information -->
        <div class="mt-4 rounded-xl bg-slate-50 p-3">
          <p class="text-xs font-semibold text-slate-700">
            Dataset information
          </p>

          <ul class="mt-2 space-y-1.5">
            <li
              v-for="detail in source.details"
              :key="detail"
              class="text-xs leading-5 text-slate-600"
            >
              • {{ detail }}
            </li>
          </ul>
        </div>

        <!-- Derived data / source notes -->
        <div
          v-if="source.note"
          class="mt-3 rounded-lg border border-amber-100 bg-amber-50 p-3"
        >
          <p class="text-xs leading-5 text-amber-800">
            {{ source.note }}
          </p>
        </div>

        <!-- External links -->
        <div
          class="mt-auto flex flex-wrap gap-3 border-t border-slate-100 pt-4"
        >
          <a
            v-if="source.sourceUrl"
            :href="source.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 transition hover:text-teal-900"
          >
            {{ source.sourceLabel }}
            <span aria-hidden="true">↗</span>
          </a>

          <a
            v-if="source.downloadUrl"
            :href="source.downloadUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
          >
            {{ source.downloadLabel }}
            <span aria-hidden="true">↗</span>
          </a>

          <span
            v-if="!source.sourceUrl && !source.downloadUrl"
            class="text-xs text-slate-400"
          >
            No separate download link available
          </span>
        </div>
      </article>
    </div>

    <!-- Data processing -->
    <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h3 class="text-base font-semibold text-slate-900">
        Data processing and integration
      </h3>

      <p class="mt-2 text-sm leading-6 text-slate-600">
        The datasets were prepared and processed using QGIS and geospatial
        analysis workflows. Raster layers were aligned where required for
        spatial comparison and modelling. Derived terrain layers, including
        slope and distance from rivers, were produced from their corresponding
        input datasets.
      </p>

      <p class="mt-3 text-sm leading-6 text-slate-600">
        The resulting flood-detection score and satellite observation layers
        were converted into XYZ tiles for display in the TegurApp WebGIS.
        Projected analysis datasets use EPSG:32735 where applicable, while the
        study-area boundary used in the WebGIS is provided in EPSG:4326.
      </p>
    </div>

    <!-- Data interpretation -->
    <div class="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
      <h3 class="font-semibold text-amber-900">Data interpretation</h3>

      <p class="mt-2 text-sm leading-6 text-amber-900/90">
        Satellite observations and gridded rainfall estimates have limitations
        in spatial coverage and resolution. Model outputs should be interpreted
        as exploratory flood-detection information, not as independently
        verified flood measurements or operational flood forecasts.
      </p>
    </div>
  </div>
</template>

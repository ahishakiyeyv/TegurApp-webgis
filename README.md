<<<<<<< HEAD
=======
<<<<<<< HEAD
# TegurApp-WebGIS

**A WebGIS platform for flood monitoring and geospatial analysis in Gatumba, Burundi.**

TegurApp is a geospatial platform designed to support flood monitoring, environmental analysis, and climate resilience in Gatumba, Burundi.

The project combines satellite-based flood observations, rainfall datasets, terrain information, and machine learning to explore flood patterns and present geospatial information through an interactive web application.

## Project Objectives

- Visualize historical flood observations from satellite-based products.
- Compare flood extents detected by OPERA and Global Flood Monitoring (GFM).
- Analyze rainfall patterns using CHIRPS data.
- Explore terrain and hydrological factors associated with flood detection.
- Apply machine learning to generate spatial flood-detection scores.
- Provide an interactive WebGIS interface for exploring geospatial datasets.

##  Study Area

The project focuses on **Gatumba, Burundi**, an area exposed to flooding, particularly around the Rusizi River and its surrounding floodplain.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Vue 3 |
| Build tool | Vite |
| Programming language | JavaScript |
| Styling | Tailwind CSS |
| Interactive maps | Leaflet |
| Geospatial analysis | QGIS |
| Spatial data | GeoJSON, GeoTIFF, XYZ tiles |
| Machine learning | Random Forest |
| Version control | Git and GitHub |

## Data Sources

The project uses the following datasets and products:

- **NASA OPERA:** Satellite-based surface water and flood-related observations.
- **Global Flood Monitoring (GFM):** Satellite-derived flood observations.
- **CHIRPS:** Historical rainfall estimates.
- **Elevation data:** Terrain elevation for the study area.
- **Slope data:** Terrain slope derived from elevation.
- **River proximity:** Distance to nearby rivers and watercourses.

Dataset dates, spatial resolutions, coordinate reference systems, and processing details will be documented as the platform develops.

##  Machine Learning

TegurApp uses a Random Forest model to generate a spatial flood-detection score based on terrain and hydrological predictors.

The current model uses:

- Elevation
- Slope
- River distance

The model was trained using flood-observation reference labels derived from OPERA and GFM data for 24 April 2020.

### Current Model Evaluation

| Metric | Result |
|---|---:|
| ROC-AUC | 0.712 |
| Accuracy | 84.88% |
| Precision | 8.49% |
| Recall | 32.03% |
| Specificity | 86.89% |
| F1-score | 13.42% |
| Balanced accuracy | 59.46% |

**Important limitation:** The current model is an exploratory, event-based model. Its output represents a relative flood-detection score, not a calibrated probability of flooding. It is not a live flood forecasting or operational early-warning system. Its reference labels are derived from satellite observations and are not independently verified flood occurrence data.

##  WebGIS Features

The planned application includes:

- Overview dashboard
- Interactive flood monitoring map
- Rainfall monitoring and seasonal analysis
- AI model analysis and evaluation
- Historical flood observations
- Geospatial dataset catalogue
- Project information and methodology


## 🚀 Getting Started

The WebGIS application is being developed with Vue 3 and Vite.

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/ahishakiyeyv/TegurApp-webgis.git

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at the local URL provided by Vite.

##  Development Status

TegurApp is currently under development.

The GIS data preparation, historical rainfall analysis, OPERA-GFM comparison, initial Random Forest modelling, and raster tile preparation have been completed. The Vue WebGIS interface is being developed to integrate and present these outputs.

##  Project Scope

TegurApp is currently a research and development prototype focused on historical flood observations and geospatial analysis in Gatumba.

It should not be used as an operational flood warning service or as a substitute for official emergency information.

##  Author

**Yvan Igor AHISHAKIYE**

Software Developer | Climate Change Engineer

Interested in GIS, remote sensing, climate information systems, and technology for climate resilience.

##  License

License to be determined.
=======
>>>>>>> temp-branch
# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).
<<<<<<< HEAD
=======
>>>>>>> 9ac83c8 (initializing the project)
>>>>>>> temp-branch

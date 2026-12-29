<div align="center">

<img src="https://raw.githubusercontent.com/mohamedaitabdelmalik/projet_collecte_dechets_nantes_france/b27d93621372d7db7d22c08336360a895937d55a/assets/banner.svg" alt="Waste Collection Tour Optimiser, Nantes Métropole" width="100%">

<br>

[![Live demo](https://img.shields.io/badge/🚀_Live_demo-open-10a37f?style=for-the-badge)](https://mohamedaitabdelmalik.github.io/projet_collecte_dechets_nantes_france/)
[![Data](https://img.shields.io/badge/📊_Open_data-Nantes-3b6cf6?style=for-the-badge)](https://www.data.gouv.fr/datasets/localisation-des-colonnes-dapports-volontaires-de-nantes-metropole)

![HTML](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=white)
![OSRM](https://img.shields.io/badge/Routing-OSRM-0b3b46)
![No build](https://img.shields.io/badge/Build-none_needed-c7f464)

**A web map that plans waste collection tours and finds where new collection points are needed.**

[✨ Features](#-features) · [🧠 How it works](#-how-it-works) · [▶️ Run](#️-run-it) · [📖 Use](#-quick-guide) · [⚠️ Limits](#️-limits) · [👥 Authors](#-authors)



<img src="https://github.com/mohamedaitabdelmalik/projet_collecte_dechets_nantes_france/blob/main/Photos/Screenshot%202026-12-26%20003248.png?raw=true" alt="Waste Collection Tour Optimiser, Nantes Métropole" width="100%">

<br>
</div>

---

## 🌍 In short

| 🇬🇧 English | 🇫🇷 Français | 🇲🇦 العربية |
|:---:|:---:|:---:|
| Shorter truck tours and better placed containers. | Des tournées plus courtes et des conteneurs mieux placés. | <span dir="rtl">جولات أقصر للشاحنات ومواقع أفضل للحاويات.</span> |

## ✨ Features

| | |
|---|---|
| 🚛 **Tour optimisation** | Truck capacity, road distances, Clarke-Wright + 2-opt, relocate and swap between tours |
| 📍 **Every stop reached** | Dashed final access when the car route stops short of a container |
| 🏘️ **Smart coverage** | Residents within a chosen radius, up to 5 new locations **only in residential land**, snapped to a street |
| 🏢 **3D buildings view** | IGN aerial imagery and real BD TOPO building heights, with points, routes, trucks and coverage on top |
| 📏 **Distance measure** | Click points on the map: straight-line length of each segment and total, or distance by road |
| 🧩 **Clear panel** | Numbered sections showing current settings, visual basemap picker |
| 🔥 **Heat map** | Container volume by waste type |
| 📶 **Fill simulation** | Collect only full containers and compare |
| ♻️ **Treatment centre** | Optional unloading before returning to the depot |
| ⛽ **Estimates** | Duration, diesel, cost, CO₂ |
| 📤 **Exports** | CSV, GeoJSON, print / PDF, saved scenarios |
| 🌐 **3 languages** | French, Arabic (right to left), English |
| 📱 **Responsive** | 5 basemaps, mobile layout |

## 🧠 How it works

```mermaid
flowchart LR
    A[📍 Containers]:::data --> B[📏 Road distance matrix]:::calc
    B --> C[🧭 Initial tours]:::calc --> D[⚙️ Optimisation]:::calc --> E[🗺️ Routes on the map]:::out
    F[🌾 Land use 2022]:::data --> G[🏘️ Residential cells]:::calc --> H[➕ New locations]:::out
    A --> G
    classDef data fill:#3b6cf6,color:#fff,stroke:#1e3a8a
    classDef calc fill:#0b3b46,color:#fff,stroke:#10a37f
    classDef out fill:#c7f464,color:#0b3b46,stroke:#4d7c0f
```

1. **Distances:** [OSRM](https://project-osrm.org/) `table` service. Large selections are split into sectors around the depot.
2. **Tours:** nearest neighbour (baseline) against [Clarke-Wright savings](https://en.wikipedia.org/wiki/Vehicle_routing_problem), improved with [2-opt](https://en.wikipedia.org/wiki/2-opt).
3. **Access:** the walking network of [routing.openstreetmap.de](https://routing.openstreetmap.de/) links the road to points it cannot reach.
4. **Coverage:** the population is spread over residential land only, weighted by housing type. A greedy search picks the locations that reach the most uncovered residents.

## ▶️ Run it

```bash
python -m http.server 8000
```

Then open **http://localhost:8000**. You can also open `index.html` directly. An internet connection is needed.

## 📖 Quick guide

1. 🗑️ Choose the **waste type** and the **municipality**.
2. 🏭 Drag the **depot** where you want it.
3. 🚚 Set the **truck capacity** and **fill level**, then click **Calculate tours**.
4. 🏘️ Set a **radius** and click **Analyse coverage** to get new locations.

> [!TIP]
> Click a tour in the table to hide it, or 🔍 to zoom on it and see the stop order.

<details>
<summary><b>📊 Example results (click to open)</b></summary>

<br>

| Scenario | Result |
|---|---|
| Nantes, 553 stops | 57 tours, 934.8 km, **7.8 %** shorter than nearest neighbour |
| Nantes, full containers only (≥ 82 %, simulated) | 123 stops, 338.7 km instead of 934.8 |
| Rezé, coverage within 400 m | **48.4 % → 74.7 %** of residents with 5 new locations |

Results change with the settings and with the routing service.

</details>

## 🗂️ Project structure

```text
├── index.html          🧱 Page structure
├── style.css           🎨 Design
├── app.js              🗺️ Map, interface, languages, exports
├── solver.js           ⚙️ Optimisation, routing, final access
├── features.js         🏘️ Fill simulation, unloading, coverage
├── data.js             📍 2,750 collection columns
├── communes.js         🧭 24 municipal boundaries
├── zones.js            🌾 Inhabited 50 m cells
├── ui.js               🧩 Section summaries, basemap picker, distance measure
├── view3d.js           🏢 3D buildings view (MapLibre GL)
├── heat.js             🔥 Leaflet.heat
├── tools/build_zones.js 🛠️ Rebuilds zones.js
└── assets/banner.svg   🖼️ Banner
```

To rebuild the residential cells from a newer land-use file:

```bash
node tools/build_zones.js occupation-sol.geojson
```

## ⚠️ Limits

> [!WARNING]
> This is a study tool. Check every proposed location and access on site.

- Depot, treatment centre, truck capacity and fill levels are **assumptions**, not real operating data.
- Routing uses a **car** profile, not a truck profile.
- Coverage uses straight-line distance and **estimated** population per cell. Door-to-door collection is not counted.
- Public routing servers have usage limits and can be unavailable.

## 🔗 Data and tools

| Resource | Use |
|---|---|
| [Collection columns, Nantes Métropole](https://www.data.gouv.fr/datasets/localisation-des-colonnes-dapports-volontaires-de-nantes-metropole) | Containers |
| [Land use, Nantes Métropole](https://www.data.gouv.fr/datasets/occupation-du-sol-2018-de-niveau-3-de-nantes-metropole) (2018 edition page; the project uses the 2022 file) | Residential areas |
| [INSEE](https://www.insee.fr/) | Municipal population |
| [Leaflet](https://leafletjs.com/) · [Leaflet.heat](https://github.com/Leaflet/Leaflet.heat) (BSD-2-Clause) | Map and heat map |
| [OSRM](https://project-osrm.org/) · [OpenStreetMap](https://www.openstreetmap.org/copyright) | Routing |
| [Esri](https://www.esri.com/) | Basemaps |
| [IGN Géoplateforme](https://geoservices.ign.fr/) | Orthophotos and BD TOPO buildings (3D) |
| [MapLibre GL JS](https://maplibre.org/) · [OpenFreeMap](https://openfreemap.org/) | 3D view and buildings |

## 👥 Authors

<div align="center">

**Mohamed AIT ABDELMALK** · **Mohammed ELOUAHMANI**

🎓 Professional workshop project, Master in Applied Geomatics, **FSBM Casablanca**

⭐ *If this project helps you, give it a star!*

</div>

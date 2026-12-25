# ♻️ Waste collection tour optimisation

A web map that plans waste collection tours for the municipalities of Nantes Métropole (France). Interface in French, Arabic and English.

Professional workshop project, Master in Applied Geomatics (Master Géomatique Appliquée), FSBM Casablanca.

**Authors:** Mohamed AIT ABDELMALK and Mohammed ELOUAHMANI

## Features

- Capacity-constrained vehicle routing on road distances (OSRM)
- Routes reach every container: final access along the walking network (dashed) when the car profile stops short
- Comparison of nearest neighbour with Clarke-Wright + 2-opt
- Administrative boundaries of the 24 municipalities, one colour each
- All 2,750 collection columns, with a full information sheet on click and a waste type filter
- Heat map of column volume for each waste type or all types
- Simulated fill levels and full-containers-only collection, with comparison
- Optional unloading at a treatment centre
- Coverage analysis of residents (radius around containers), with up to 5 suggested locations, placed only in residential land and snapped to a street
- Relocate and swap optimisation across tours
- Movable depot: coordinates, map click or drag
- Truck animation, tour zoom and stop order
- Estimates of duration, diesel, fuel cost and CO₂, with editable assumptions
- Saved scenario comparison
- CSV, GeoJSON and print/PDF export
- Five basemaps, mobile layout

## Run

No installation or build. Open `index.html` in a recent browser with an internet connection.

Or serve it locally:

```bash
python -m http.server 8000
```

then open http://localhost:8000.

## Files

| File | Role |
|---|---|
| `index.html` | Page structure |
| `style.css` | Design |
| `app.js` | Map, interface, languages, exports |
| `solver.js` | Optimisation and OSRM calls |
| `heat.js` | [Leaflet.heat](https://github.com/Leaflet/Leaflet.heat) plugin (BSD-2-Clause) |
| `features.js` | Fill simulation, unloading, coverage |
| `zones.js` | Inhabited 50 m cells, from Nantes Métropole land use 2022 |
| `tools/build_zones.js` | Rebuilds `zones.js` from the land-use GeoJSON |
| `data.js` | Collection points |
| `communes.js` | Municipal boundaries |

## Method

1. Road distance matrix from the OSRM `table` service.
2. Initial tours by nearest neighbour (baseline) and Clarke-Wright savings.
3. Each tour improved with 2-opt; the shorter solution is kept.
4. Road geometry from the OSRM `route` service.

## Limits

- Collection points come from Nantes Métropole open data. Depot, fill level, truck capacity and cost assumptions are hypothetical.
- Routing uses a car profile, not a truck profile, and ignores trips to a disposal site.
- The public OSRM demo server is meant for light use and may be unavailable.
- The solution is heuristic, so it is not guaranteed to be optimal.

## Credits

[Leaflet](https://leafletjs.com) · [OSRM](https://project-osrm.org) · Basemaps © Esri · Road data © OpenStreetMap contributors · Data: Nantes Métropole open data · Boundaries: [france-geojson](https://github.com/gregoiredavid/france-geojson), from IGN and INSEE data

Missing column volumes are taken as the pit volume, or 4 m³. Tours can be calculated for up to 600 points. Above 99, points are split into angular sectors around the depot and each sector is optimised separately.

Fill levels are simulated, the treatment centre position is hypothetical, and coverage estimates residents from INSEE commune totals (even spread), or uses an imported population GeoJSON.

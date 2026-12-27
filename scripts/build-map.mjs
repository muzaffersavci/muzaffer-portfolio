// Gezi haritasını üretir: node scripts/build-map.mjs  ->  src/data/map.json
import { readFileSync, writeFileSync } from 'node:fs'
import { geoContains, geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'

const W = 1000, H = 860
const world = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-50m.json', import.meta.url)))
const all = feature(world, world.objects.countries).features
const keys = { 528: 'nl', '056': 'be', 250: 'fr', 826: 'gb', 818: 'eg', 807: 'mk', 792: 'tr' }

const frame = { type: 'MultiPoint', coordinates: [[-11, 23.5], [43, 58.5]] }
const projection = geoMercator().fitExtent([[0, 0], [W, H]], frame).clipExtent([[-160, -130], [W + 160, H + 60]])
const path = geoPath(projection).digits(0)

const land = [], marked = {}
for (const f of all) {
  const d = path(f)
  if (!d) continue
  if (keys[f.id]) marked[keys[f.id]] = d
  else land.push(d)
}
const at = (lon, lat) => projection([lon, lat]).map((n) => Math.round(n))
const points = {
  tr: at(28.98, 41.01), gb: at(-0.13, 51.51), nl: at(5.6, 52.3), be: at(4.7, 50.6),
  fr: at(2.4, 46.6), mk: at(21.43, 42.0), eg: at(30, 27),
}
writeFileSync(new URL('../src/data/map.json', import.meta.url), JSON.stringify({ w: W, h: H, land: land.join(''), marked, points }))
console.log(Object.keys(marked), points)

// Girişteki noktalı dünya: karaya düşen noktalar [boylam, enlem]
const w110 = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url)))
const landShape = feature(w110, w110.objects.land)
const dots = []
for (let i = 0, n = 6400; i < n; i++) {
  const lat = Math.asin(1 - 2 * (i + 0.5) / n) * 180 / Math.PI
  const lon = (i * 137.50776405) % 360 - 180
  if (geoContains(landShape, [lon, lat])) dots.push(Math.round(lon), Math.round(lat))
}
writeFileSync(new URL('../src/data/globe.json', import.meta.url), JSON.stringify(dots))
console.log('kara noktası', dots.length / 2)

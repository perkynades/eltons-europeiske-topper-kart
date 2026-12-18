# Eltons europeiske topper kart

Kart som visualiserer reisene relatert til Eltons europeiske topper prosjektet

### Eksempel på overpass turbo spørring for en spesifik toglinje

```
[out:json][timeout:60];
area["name"="Lazio"]["admin_level"="4"]->.lazio;
(
  relation["type"="route"]["route"="train"]["name"~"Leonardo",i](area.lazio);
  relation["type"="route"]["route"="train"]["from"~"Fiumicino",i]["to"~"Termini",i](area.lazio);
  relation["type"="route"]["route"="train"]["from"~"Termini",i]["to"~"Fiumicino",i](area.lazio);
)->.routes;
.routes out body;

// Only track members (empty role), skipping stops and platforms
way(r.routes:"")->.tracks;
.tracks out body;
node(w.tracks);
out skel qt;
```

### Eksempel på overpass turvo spørring for en toglinje mellom to byer
```
[out:json][timeout:90];

nwr["railway"="station"]["name"~"^Nice.Ville$",i](43.69,7.25,43.75,7.43)->.nice;
nwr["railway"="station"]["name"~"^Monaco",i](43.69,7.25,43.75,7.43)->.monaco;
.nice out center;
.monaco out center;

way(around.nice:150)["railway"="rail"]->.wNice;
way(around.monaco:150)["railway"="rail"]->.wMonaco;
rel(bw.wNice)["type"="route"]["route"="train"]->.rNice;
rel(bw.wMonaco)["type"="route"]["route"="train"]->.rMonaco;
rel.rNice.rMonaco->.routes;
.routes out body;

way(r.routes:"")(43.695,7.2617,43.745,7.4196)->.tracks;
.tracks out body;

// Clip points: west edge = Nice-Ville lon, east edge = Monaco-Monte-Carlo lon
node(w.tracks)(43.695,7.2617,43.745,7.4196);
out skel qt;
```

## Konvertere Open Street Map togruter til et array av koordinater (lat, lng)

### Eksempel for alle ruter -> [{ id, navn, koordinater: [[lon, lat], ...] }, ...]

```bash
./osm-til-koordinater.sh src/data/49_vatikanstaten/tog.geojson
```

### Eksempel til et vanlig array av koordinater

```bash
./osm-til-koordinater.sh src/data/49_vatikanstaten/tog.geojson src/data/49_vatikanstaten/tog.json 11856
```

### Enda en variant

```bash
./osm-til-koordinater.sh src/data/48_monaco/tog.geojson \
  src/data/48_monaco/tog.json --between 3400645194 9952646937
```

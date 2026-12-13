# Eltons europeiske topper kart

Kart som visualiserer reisene relatert til Eltons europeiske topper prosjektet

## Eksempel på overpass turbo spørring for en spesifik toglinje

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

## Konvertere Open Street Map togruter til et array av koordinater (lat, lng)

### Eksempel for alle ruter -> [{ id, navn, koordinater: [[lon, lat], ...] }, ...]

```bash
./osm-til-koordinater.sh src/data/49_vatikanstaten/tog.geojson
```

### Eksempel til et vanlig array av koordinater

```bash
./osm-til-koordinater.sh src/data/49_vatikanstaten/tog.geojson src/data/49_vatikanstaten/tog.json 11856
```

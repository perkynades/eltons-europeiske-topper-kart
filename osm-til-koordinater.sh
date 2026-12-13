#!/usr/bin/env bash
# Converts Overpass/OSM JSON (relation -> ways -> nodes) to [lon, lat] coordinate arrays.
set -euo pipefail

command -v jq >/dev/null || { echo "jq mangler: brew install jq" >&2; exit 1; }

INPUT="${1:?Bruk: $0 <input> [output] [relasjon-id]}"
OUTPUT="${2:-${INPUT%.*}.koordinater.json}"
RELASJON="${3:-}"

jq -c --arg rel "$RELASJON" '
def dedupe: reduce .[] as $x ([]; if length > 0 and .[-1] == $x then . else . + [$x] end);

# Joins ways end to end and flips them when they point the wrong way
def stitch:
  reduce .[] as $ids ([];
    if length == 0 then $ids
    else
      . as $acc | $acc[0] as $f | $acc[-1] as $s
      | if   $ids[0]  == $s then $acc + $ids
        elif $ids[-1] == $s then $acc + ($ids | reverse)
        elif $ids[-1] == $f then $ids + $acc
        elif $ids[0]  == $f then ($acc | reverse) + $ids
        else $acc + $ids end
    end);

(reduce (.elements[] | select(.type == "node")) as $n ({}; .[$n.id | tostring] = [$n.lon, $n.lat])) as $noder
| (reduce (.elements[] | select(.type == "way")) as $w ({}; .[$w.id | tostring] = $w.nodes)) as $veier
| [ .elements[]
    | select(.type == "relation")
    | select($rel == "" or (.id | tostring) == $rel)
    | {
        id,
        navn: (.tags.name // .tags["name:it"] // null),
        koordinater: (
          [ .members[]
            | select(.type == "way" and (.role | test("platform") | not))
            | $veier[.ref | tostring] // empty ]
          | stitch
          | dedupe
          | map($noder[tostring] // empty)
        )
      } ]
| if $rel != "" then .[0].koordinater else . end
' "$INPUT" > "$OUTPUT"

echo "Skrev $OUTPUT"
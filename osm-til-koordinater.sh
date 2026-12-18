#!/usr/bin/env bash
# Converts Overpass/OSM relations or connected rail tracks to [lon, lat] arrays.
set -euo pipefail

command -v jq >/dev/null || { echo "jq mangler: brew install jq" >&2; exit 1; }

usage() {
  echo "Bruk: $0 <input> [output] [relasjon-id | --between fra-node til-node]" >&2
  exit 1
}

[[ $# -ge 1 ]] || usage
INPUT="$1"
OUTPUT="${2:-${INPUT%.*}.koordinater.json}"
RELASJON="${3:-}"
FRA=""
TIL=""

if [[ "$RELASJON" == "--between" ]]; then
  [[ $# -eq 5 ]] || usage
  [[ "$4" =~ ^[0-9]+$ && "$5" =~ ^[0-9]+$ ]] || usage
  FRA="$4"
  TIL="$5"
else
  [[ $# -le 3 ]] || usage
fi

RESULTAT=$(jq -ce --arg rel "$RELASJON" --arg fra "$FRA" --arg til "$TIL" '
def dedupe:
  reduce .[] as $x ([];
    if length > 0 and .[-1] == $x then . else . + [$x] end);

def stitch:
  reduce .[] as $ids ([];
    if length == 0 then $ids
    else
      . as $acc | $acc[0] as $f | $acc[-1] as $s
      | if   $ids[0]  == $s then $acc + $ids
        elif $ids[-1] == $s then $acc + ($ids | reverse)
        elif $ids[-1] == $f then $ids + $acc
        elif $ids[0]  == $f then ($acc | reverse) + $ids
        else error("Usammenhengende veier ved node \($ids[0]); bruk --between for et utsnitt")
        end
    end);

# Skipp kanten hvis en av nodene mangler; ikke bygg bro over hullet.
def railgraf($noder):
  reduce (.elements[] | select(.type == "way" and .tags.railway == "rail") | .nodes) as $ids ({};
    reduce range(1; ($ids | length)) as $i (.;
      ($ids[$i - 1] | tostring) as $a
      | ($ids[$i] | tostring) as $b
      | if ($noder | (has($a) and has($b))) then
          .[$a] += [$b] | .[$b] += [$a]
        else . end));

def finn_rute($graf; $fra; $til):
  {frontier: [$fra], parents: {($fra): null}}
  | until((.parents | has($til)) or (.frontier | length == 0);
      reduce .frontier[] as $id ({frontier: [], parents: .parents};
        reduce ($graf[$id] // [])[] as $n (.;
          if (.parents | has($n)) then .
          else .parents[$n] = $id | .frontier += [$n] end)))
  | if (.parents | has($til)) then
      .parents as $parents
      | [$til | recurse(if . == $fra then empty else $parents[.] end)] | reverse
    else
      error("Ingen sammenhengende togrute fra node \($fra) til node \($til)")
    end;

(reduce (.elements[] | select(.type == "node")) as $n ({};
  .[$n.id | tostring] = [$n.lon, $n.lat])) as $noder
| if $fra != "" then
    railgraf($noder) as $graf
    | if $fra == $til or ($graf | (has($fra) and has($til)) | not) then
        error("Angi to ulike noder paa skinnesporet")
      else
        finn_rute($graf; $fra; $til) | map($noder[.])
      end
  else
    (reduce (.elements[] | select(.type == "way")) as $w ({};
      .[$w.id | tostring] = $w.nodes)) as $veier
    | [ .elements[]
        | select(.type == "relation")
        | select($rel == "" or (.id | tostring) == $rel)
        | {
            id,
            navn: (.tags.name // .tags["name:it"] // null),
            koordinater: (
              [ .members[]
                | select(.type == "way" and ((.role // "") | test("platform") | not))
                | .ref as $ref
                | $veier[$ref | tostring] // error("Mangler OSM-vei \($ref)") ]
              | stitch
              | dedupe
              | map(. as $id | $noder[$id | tostring] // error("Mangler OSM-node \($id)"))
            )
          } ]
    | if $rel == "" then .
      elif length == 0 then error("Fant ikke relasjon \($rel)")
      else .[0].koordinater end
  end
' "$INPUT")

printf '%s\n' "$RESULTAT" > "$OUTPUT"
echo "Skrev $OUTPUT"
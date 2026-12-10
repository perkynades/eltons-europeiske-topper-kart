import {
  Map,
  MapArc, type MapArcDatum, MapControls, MapGeoJSON,
  MapMarker, MapPopup,
  MarkerContent,
  MarkerLabel,
} from "@/components/ui/map";
import {useMemo, useState} from "react";
import {vatikanstatenPolygon} from "./landPolygoner/vatikanstaten.ts";

interface PlanePath extends MapArcDatum {
  origin: string
  destination: string
  flightId: string
  flightTime: string
}

const planePaths: PlanePath[] = [
  {
    id: "osl-fco",
    origin: "Oslo",
    destination: "Roma",
    from: [11.09964854756634, 60.193833896921355],
    to: [12.254831157675143, 41.7955958036534],
    flightId: "DY1872",
    flightTime: "3t 15m",
  },
  {
    id: "fco-arn",
    origin: "Roma",
    destination: "Stockholm",
    from: [12.254831157675143, 41.7955958036534],
    to: [17.92981733305103, 59.649310205786314],
    flightId: "D84356",
    flightTime: "3t 10m"
  },
  {
    id: "arn-osl",
    origin: "Stockholm",
    destination: "Oslo",
    from: [17.92981733305103, 59.649310205786314],
    to: [11.09964854756634, 60.193833896921355],
    flightId: "DY817",
    flightTime: "1t"
  }
]

interface SelectedPlath {
  planePath: PlanePath,
  popupLngLat: { lng: number; lat: number }
}

function App() {

  const [selected, setSelected] = useState<SelectedPlath | null>(null)

  const endpoints = useMemo(() => {
    const points: { name: string; coords: [number, number]}[] = []
    const seen = new Set<string>()

    for (const planePath of planePaths) {
      if (!seen.has(planePath.origin)) {
        seen.add(planePath.origin)
        points.push({ name: planePath.origin, coords: planePath.from})
      }

      if (!seen.has(planePath.destination)) {
        seen.add(planePath.destination)
        points.push({ name: planePath.destination, coords: planePath.to})
      }
    }

    return points
  }, [])

  return (
    <div className="relative h-[1200px] w-full">
      <Map center={[10.349362191404117, 50.022377118546984]} zoom={4} projection={{ type: "globe"}}>
        <MapControls
            position="top-right"
            showZoom
            showCompass
            showLocate
            showFullscreen
        />
        <MapArc<PlanePath>
            data={planePaths}
            paint={{ "line-color": "#000", "line-width": 1.5}}
            hoverPaint={{
              "line-width": 3,
              "line-opacity": 1,
            }}
            onHover={(event) => {
              setSelected(
                  event
                    ? {
                    planePath: event.arc,
                    popupLngLat: {
                      lng: event.longitude,
                      lat: event.latitude
                    }
                  }
                  : null
              )
            }}
        />

        {endpoints.map((point) => (
            <MapMarker
                key={point.name}
                longitude={point.coords[0]}
                latitude={point.coords[1]}
            >
              <MarkerContent>
                <div className="bg-foreground/80 size-2 rounded-full shadow-sm" />
                <MarkerLabel
                    position="top"
                    className="text-foreground/80 tracking-tight"
                >
                  {point.name}
                </MarkerLabel>
              </MarkerContent>
            </MapMarker>
        ))}

        {selected && (
            <MapPopup
                longitude={selected.popupLngLat.lng}
                latitude={selected.popupLngLat.lat}
                offset={12}
                closeOnClick={false}
                className="p-0"
            >
              <div className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-nowrap">
                <span className="font-medium">
                {selected.planePath.origin} → {selected.planePath.destination}
              </span>
                <span className="text-muted-foreground border-l pl-2">
                {selected.planePath.flightId}
              </span>
                <span className="text-muted-foreground border-l pl-2">
                {selected.planePath.flightTime}
              </span>
              </div>
            </MapPopup>
        )}

        <MapGeoJSON
            data={vatikanstatenPolygon}
            fillPaint={{ "fill-color": "#3b82f6", "fill-opacity": 0.25 }}
            linePaint={{ "line-color": "#2563eb", "line-width": 2 }}
        />
      </Map>
    </div>
  )
}

export default App

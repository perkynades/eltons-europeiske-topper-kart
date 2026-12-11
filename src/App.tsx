import {
  Map,
  MapControls,
  MapGeoJSON,
} from "@/components/ui/map";
import {alleLand} from "./data/alleLand.ts";
import {FlyruterMapArc} from "./components/FlyruterMapArc.tsx";

function App() {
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

        {alleLand.map((land) => (
            <>
              <FlyruterMapArc flyruter={land.kartData.flyruter} />
              <MapGeoJSON
                  data={land.kartData.landPolygon}
                  fillPaint={{ "fill-color": land.kartData.landPolygon.fillPaint, "fill-opacity": 0.25 }}
                  linePaint={{ "line-color": land.kartData.landPolygon.lineColor, "line-width": 2 }}
              />
            </>
        ))}
      </Map>
    </div>
  )
}

export default App

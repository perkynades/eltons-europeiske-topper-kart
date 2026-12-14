import { Map, MapControls, MapGeoJSON } from "@/components/ui/map";
import { FlyruterMapArc } from "./components/FlyruterMapArc.tsx";
import { HøyestePunktMapMarker } from "./components/HøyestePunktMapMarker.tsx";
import { TogruterMapRoute } from "./components/TogruterMapRoute.tsx";
import { alleLand } from "./data/alleLand.ts";

function App() {
    return (
        <div className="relative h-[1200px] w-full">
            <Map center={[10.349362191404117, 50.022377118546984]} zoom={4} projection={{ type: "globe" }}>
                <MapControls position="top-right" showZoom showCompass showLocate showFullscreen />

                {alleLand.map((land) => (
                    <>
                        <FlyruterMapArc flyruter={land.kartData.flyruter} />
                        {!!land.kartData.togruter?.length && <TogruterMapRoute togruter={land.kartData.togruter} />}
                        <MapGeoJSON
                            data={land.kartData.landPolygon}
                            fillPaint={{ "fill-color": land.kartData.landPolygon.fillPaint, "fill-opacity": 0.25 }}
                            linePaint={{ "line-color": land.kartData.landPolygon.lineColor, "line-width": 2 }}
                        />
                        <HøyestePunktMapMarker høyestePunktMarkør={land.kartData.høyestePunktMarkør} />
                    </>
                ))}
            </Map>
        </div>
    );
}

export default App;

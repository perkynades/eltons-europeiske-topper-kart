import { cn } from "cn";
import { useState } from "react";
import { Map, MapControls, MapGeoJSON } from "@/components/ui/map";
import { FlyruterMapArc } from "./components/FlyruterMapArc.tsx";
import { HøyestePunktMapMarker } from "./components/HøyestePunktMapMarker.tsx";
import { TogruterMapRoute } from "./components/TogruterMapRoute.tsx";
import { VeiruterMapRoute } from "./components/VeiruterMapRoute.tsx";
import { alleLand } from "./data/alleLand.ts";

function App() {
    const [valgtLandIndex, setValgtLandIndex] = useState<number>(0);

    const landSortertPåRang = [...alleLand].sort((a, b) => a.rang - b.rang);

    return (
        <div className="relative h-[1200px] w-full">
            <Map center={[10.349362191404117, 50.022377118546984]} zoom={4} projection={{ type: "globe" }}>
                <MapControls position="top-right" showZoom showCompass showLocate showFullscreen />

                <FlyruterMapArc flyruter={landSortertPåRang[valgtLandIndex].kartData.flyruter} />

                {landSortertPåRang[valgtLandIndex].kartData.togruter?.length && (
                    <TogruterMapRoute togruter={landSortertPåRang[valgtLandIndex].kartData.togruter} />
                )}

                {landSortertPåRang[valgtLandIndex].kartData.veiruter?.length && (
                    <VeiruterMapRoute veiruter={landSortertPåRang[valgtLandIndex].kartData.veiruter} />
                )}

                <MapGeoJSON
                    data={landSortertPåRang[valgtLandIndex].kartData.landPolygon}
                    fillPaint={{
                        "fill-color": landSortertPåRang[valgtLandIndex].kartData.landPolygon.fillPaint,
                        "fill-opacity": 0.25,
                    }}
                    linePaint={{
                        "line-color": landSortertPåRang[valgtLandIndex].kartData.landPolygon.lineColor,
                        "line-width": 2,
                    }}
                />

                <HøyestePunktMapMarker
                    høyestePunktMarkør={landSortertPåRang[valgtLandIndex].kartData.høyestePunktMarkør}
                />
            </Map>
            <div
                role="radiogroup"
                className="bg-background/95 border-border/50 absolute top-3 left-3 w-48 space-y-0.5 rounded-lg border p-1 shadow-lg backdrop-blur-md"
            >
                {landSortertPåRang.map((land, index) => {
                    const erAktiv = index === valgtLandIndex;

                    return (
                        <button
                            key={index}
                            type="button"
                            role="radio"
                            aria-checked={erAktiv}
                            onClick={() => setValgtLandIndex(index)}
                            className={cn(
                                "flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors",
                                erAktiv ? "bg-muted" : "hover:bg-muted/50",
                            )}
                        >
                            <span
                                className={cn("text-sm font-medium tabular-nums", !erAktiv && "text-muted-foreground")}
                            >
                                {`${land.rang}. ${land.land}`}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default App;

import { useMemo, useState } from "react";
import { MapArc, MapMarker, MapPopup, MarkerContent, MarkerLabel } from "@/components/ui/map.tsx";
import type { Flyrute } from "../types.ts";

interface ValgtFlyrute {
    flyrute: Flyrute;
    popupLngLat: { lng: number; lat: number };
}

export const FlyruterMapArc = ({ flyruter }: { flyruter: Flyrute[] }) => {
    const [valgFlyrute, setValgtFlyrute] = useState<ValgtFlyrute | null>(null);

    const flyplassPunkter = useMemo(() => {
        const punkter: { navn: string; koordinater: [number, number] }[] = [];
        const sett = new Set<string>();

        for (const flyrute of flyruter) {
            if (!sett.has(flyrute.origin)) {
                sett.add(flyrute.origin);
                punkter.push({ navn: flyrute.origin, koordinater: flyrute.from });
            }

            if (!sett.has(flyrute.destination)) {
                sett.add(flyrute.destination);
                punkter.push({ navn: flyrute.destination, koordinater: flyrute.to });
            }
        }

        return punkter;
    }, [flyruter]);

    return (
        <>
            <MapArc<Flyrute>
                data={flyruter}
                paint={{ "line-color": "#000", "line-width": 1.5 }}
                hoverPaint={{
                    "line-width": 3,
                    "line-opacity": 1,
                }}
                onHover={(event) => {
                    setValgtFlyrute(
                        event
                            ? {
                                  flyrute: event.arc,
                                  popupLngLat: {
                                      lng: event.longitude,
                                      lat: event.latitude,
                                  },
                              }
                            : null,
                    );
                }}
            />

            {flyplassPunkter.map((punkt) => (
                <MapMarker key={punkt.navn} longitude={punkt.koordinater[0]} latitude={punkt.koordinater[1]}>
                    <MarkerContent>
                        <div className="bg-foreground/80 size-2 rounded-full shadow-sm" />
                        <MarkerLabel position="top" className="text-foreground/80 tracking-tight">
                            {punkt.navn}
                        </MarkerLabel>
                    </MarkerContent>
                </MapMarker>
            ))}

            {valgFlyrute && (
                <MapPopup
                    longitude={valgFlyrute.popupLngLat.lng}
                    latitude={valgFlyrute.popupLngLat.lat}
                    offset={12}
                    closeOnClick={false}
                    className="p-0"
                >
                    <div className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-nowrap">
                        <span className="font-medium">
                            {valgFlyrute.flyrute.origin} → {valgFlyrute.flyrute.destination}
                        </span>
                        <span className="text-muted-foreground border-l pl-2">{valgFlyrute.flyrute.flightId}</span>
                        <span className="text-muted-foreground border-l pl-2">{valgFlyrute.flyrute.flightTime}</span>
                    </div>
                </MapPopup>
            )}
        </>
    );
};

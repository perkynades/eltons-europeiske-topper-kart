import { Fragment } from "react";
import { MapMarker, MapRoute, MarkerContent } from "@/components/ui/map.tsx";
import type { Togrute } from "../types.ts";

export const TogruterMapRoute = ({ togruter }: { togruter: Togrute[] }) => {
    return togruter.map((togrute, index) => (
        <Fragment key={index}>
            <MapRoute coordinates={togrute.ruteKoordinater} color="#3b82f6" width={4} opacity={0.8} />
            <MapMarker longitude={togrute.ruteKoordinater[0][0]} latitude={togrute.ruteKoordinater[0][1]}>
                <MarkerContent>
                    <div className="border-foreground bg-background size-3.5 rounded-full border-2 shadow-md" />
                </MarkerContent>
            </MapMarker>
            <MapMarker
                longitude={togrute.ruteKoordinater[togrute.ruteKoordinater.length - 1][0]}
                latitude={togrute.ruteKoordinater[togrute.ruteKoordinater.length - 1][1]}
            >
                <MarkerContent>
                    <div className="border-foreground bg-background size-3.5 rounded-full border-2 shadow-md" />
                </MarkerContent>
            </MapMarker>
        </Fragment>
    ));
};

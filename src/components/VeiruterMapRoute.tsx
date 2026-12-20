import { Fragment } from "react";
import { MapMarker, MapRoute, MarkerContent } from "@/components/ui/map.tsx";

export const VeiruterMapRoute = ({ veiruter }: { veiruter: [number, number][][] }) => {
    return veiruter.map((veirute, index) => (
        <Fragment key={index}>
            <MapRoute coordinates={veirute} color="#3b82f6" width={4} opacity={0.8} />
            <MapMarker longitude={veirute[0][0]} latitude={veirute[0][1]}>
                <MarkerContent>
                    <div className="border-foreground bg-background size-3.5 rounded-full border-2 shadow-md" />
                </MarkerContent>
            </MapMarker>
            <MapMarker longitude={veirute[veirute.length - 1][0]} latitude={veirute[veirute.length - 1][1]}>
                <MarkerContent>
                    <div className="border-foreground bg-background size-3.5 rounded-full border-2 shadow-md" />
                </MarkerContent>
            </MapMarker>
        </Fragment>
    ));
};

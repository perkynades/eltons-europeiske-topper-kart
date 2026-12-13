import { MapMarker, MarkerContent, MarkerTooltip } from "@/components/ui/map.tsx";
import type { HøyestePunktMarkør } from "../types.ts";

export const HøyestePunktMapMarker = ({ høyestePunktMarkør }: { høyestePunktMarkør: HøyestePunktMarkør }) => {
    return (
        <MapMarker longitude={høyestePunktMarkør.lng} latitude={høyestePunktMarkør.lat}>
            <MarkerContent>
                <div className="bg-primary size-4 rounded-full border-2 border-white shadow-lg" />
            </MarkerContent>
            <MarkerTooltip>
                {høyestePunktMarkør.navn} {høyestePunktMarkør.moh} moh
            </MarkerTooltip>
        </MapMarker>
    );
};

import type { FeatureCollection } from "geojson";
import type { MapArcDatum } from "@/components/ui/map.tsx";

export interface Land {
    land: string;
    rang: number;
    fom: string;
    tom: string;
    kartData: KartData;
}

export interface KartData {
    flyruter: Flyrute[];
    togruter?: Togrute[];
    veiruter?: [number, number][][];
    landPolygon: LandPolygon;
    høyestePunktMarkør: HøyestePunktMarkør;
    hotellMarkører?: HotellMarkør[];
}

export interface LandPolygon extends FeatureCollection {
    fillPaint: string;
    lineColor: string;
}

export interface Flyrute extends MapArcDatum {
    origin: string;
    destination: string;
    flightId: string;
    flightTime: string;
}

export interface Togrute {
    origin: string;
    destination: string;
    ruteKoordinater: [number, number][];
}

export interface HøyestePunktMarkør {
    navn: string;
    moh: number;
    lng: number;
    lat: number;
}

export interface HotellMarkør {
    navn: string;
    lng: number;
    lat: number;
    antallOvernattinger: number;
}

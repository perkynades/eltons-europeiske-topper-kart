import type {MapArcDatum} from "@/components/ui/map.tsx";
import type {FeatureCollection} from "geojson";

export interface Land {
    land: string
    høyestePunkt: string
    høystePunktMoh: number
    fom: string
    tom: string
    kartData: KartData
}

export interface KartData {
    flyruter: Flyrute[]
    landPolygon: FeatureCollection
}

export interface Flyrute extends MapArcDatum {
    origin: string
    destination: string
    flightId: string
    flightTime: string
}
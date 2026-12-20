import type { Flyrute, HøyestePunktMarkør, Land } from "../../types.ts";
import { danmarkLandPolygon } from "./polygon.ts";
import { billundLufthavnTilMøllehøjVeiKoordinater } from "./vei.ts";

const danmarkFlyruter: Flyrute[] = [
    {
        id: "osl-bll",
        origin: "Oslo",
        destination: "Billund",
        from: [11.09964854756634, 60.193833896921355],
        to: [9.148135369649225, 55.746134875275125],
        flightId: "DY994",
        flightTime: "1t 10m",
    },
    {
        id: "bll-osl",
        origin: "Billund",
        destination: "Oslo",
        from: [9.148135369649225, 55.746134875275125],
        to: [11.09964854756634, 60.193833896921355],
        flightId: "SK1904",
        flightTime: "1t 5m",
    },
];

const danmarkHøyestePunktMarkør: HøyestePunktMarkør = {
    navn: "Møllehøj",
    moh: 171,
    lng: 9.82633918541487,
    lat: 55.97746510890163,
};

export const danmarkLandData: Land = {
    land: "Danmark",
    rang: 47,
    fom: "06.04.2025",
    tom: "06.04.2025",
    kartData: {
        flyruter: danmarkFlyruter,
        høyestePunktMarkør: danmarkHøyestePunktMarkør,
        landPolygon: danmarkLandPolygon,
        veiruter: [billundLufthavnTilMøllehøjVeiKoordinater],
    },
};

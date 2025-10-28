"use client"
import { useEffect, useRef } from "react";
import { Loader } from "@googlemaps/js-api-loader"

export default function Map() {
    const mapRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const loader = new Loader({
            apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
            version: "weekly"
        });
        let map: google.maps.Map;

        loader.load().then(async () => {
            const { Map } = (await google.maps.importLibrary("maps")) as google.maps.MapsLibrary;
            const { AdvancedMarkerElement } = (await google.maps.importLibrary("marker")) as google.maps.MarkerLibrary;
            const position = { lat: 59.91544, lng: 10.75353 };

            map = new Map(mapRef.current as HTMLElement, {
            zoom: 10,
            center: position,
            mapId: "DEMO_MAP_ID",
        });
        new AdvancedMarkerElement({
            map: map,
            position: position,
        });
    }).catch((error) => {
        console.error("Loading error:", error)
    });
}, []);

return (
<div id="map" className="w-full max-w-lg md:max-w-2xl h-80 rounded-lg shadow border-4 border-orange-400" ref={mapRef}></div>
);
}
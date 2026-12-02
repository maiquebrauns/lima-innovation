"use client";

import React, { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap, Marker, StyleSpecification } from "maplibre-gl";
import type { FeatureCollection, LineString } from "geojson";
import "maplibre-gl/dist/maplibre-gl.css";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { button } from "@/lib/ui";

// Geographic data for Northern Colorado service areas
export interface ServiceLocation {
  id: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
  isPrimary: boolean;
  note: string;
  description: string;
  distanceFromHub: string;
  direction: string;
}

export const NORTHERN_COLORADO_LOCATIONS: ServiceLocation[] = [
  {
    id: "loveland",
    city: "Loveland",
    state: "CO",
    lat: 40.3978,
    lng: -105.0750,
    isPrimary: true,
    note: "Home Base & Primary Hub",
    description: "Corporate headquarters and primary staging facility for high-performance exterior installations.",
    distanceFromHub: "Central Hub",
    direction: "HQ",
  },
  {
    id: "fort-collins",
    city: "Fort Collins",
    state: "CO",
    lat: 40.5853,
    lng: -105.0844,
    isPrimary: false,
    note: "Full Service Area",
    description: "Full residential installation of custom windows, exterior doors, engineered siding, and decks.",
    distanceFromHub: "13 miles",
    direction: "North",
  },
  {
    id: "longmont",
    city: "Longmont",
    state: "CO",
    lat: 40.1672,
    lng: -105.1019,
    isPrimary: false,
    note: "Full Service Area",
    description: "Architectural exterior remodeling built for longevity against Colorado's dramatic seasonal shifts.",
    distanceFromHub: "16 miles",
    direction: "South",
  },
  {
    id: "windsor",
    city: "Windsor",
    state: "CO",
    lat: 40.4775,
    lng: -104.9014,
    isPrimary: false,
    note: "Full Service Area",
    description: "Precision craftsman window and siding replacement services for premier residential properties.",
    distanceFromHub: "12 miles",
    direction: "Northeast",
  },
  {
    id: "berthoud",
    city: "Berthoud",
    state: "CO",
    lat: 40.3083,
    lng: -105.0811,
    isPrimary: false,
    note: "Full Service Area",
    description: "Direct proximity service for high-efficiency windows, weather-tight lap siding, and outdoor decks.",
    distanceFromHub: "7 miles",
    direction: "South",
  },
  {
    id: "greeley",
    city: "Greeley",
    state: "CO",
    lat: 40.4233,
    lng: -104.7091,
    isPrimary: false,
    note: "Full Service Area",
    description: "Complete exterior renovations with full thermal insulation, durability, and manufacturer warranties.",
    distanceFromHub: "20 miles",
    direction: "East",
  },
];

// Initial camera center bounding Northern Colorado service zone
/** Frame that always contains every town we serve, at any screen width. */
const SERVICE_BOUNDS: [[number, number], [number, number]] = [
  [-105.16, 40.13],
  [-104.66, 40.62],
];

/** On wider screens the town card sits over the map's left side. */
function mapPadding() {
  return window.innerWidth >= 640 ? { top: 48, bottom: 48, left: 360, right: 80 } : 32;
}

export function ServiceAreaMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Record<string, Marker>>({});
  
  const [selectedLocation, setSelectedLocation] = useState<ServiceLocation>(
    NORTHERN_COLORADO_LOCATIONS[0]
  );
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);

  // Camera navigation to selected location
  const focusCity = (loc: ServiceLocation) => {
    setSelectedLocation(loc);

    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo({
        center: [loc.lng, loc.lat],
        zoom: loc.isPrimary ? 10.2 : 10.8,
        speed: 1.2,
        curve: 1.4,
        essential: true,
      });
    }
  };

  // Keep the latest handler for marker clicks registered once at init.
  const focusCityRef = useRef(focusCity);
  useEffect(() => {
    focusCityRef.current = focusCity;
  });

  // Initialize MapLibre GL
  useEffect(() => {
    let isMounted = true;

    async function initMap() {
      if (!mapContainerRef.current || mapInstanceRef.current) return;

      try {
        const maplibregl = await import("maplibre-gl");

        // Explicitly set self-hosted worker to prevent Next.js/Turbopack bundler worker URL 404
        if (typeof window !== "undefined" && typeof maplibregl.setWorkerUrl === "function") {
          maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");
        }

        // High-contrast, crystal-clear OpenStreetMap basemap
        // Ultra-fast global CDN, zero API keys, fully visible road networks and towns
        const osmStyle: StyleSpecification = {
          version: 8,
          sources: {
            "osm-tiles": {
              type: "raster",
              tiles: [
                "https://a.tile.openstreetmap.org/{z}/{x}/{y}.png",
                "https://b.tile.openstreetmap.org/{z}/{x}/{y}.png",
                "https://c.tile.openstreetmap.org/{z}/{x}/{y}.png",
              ],
              tileSize: 256,
              attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
            },
          },
          layers: [
            {
              id: "osm-bg",
              type: "background",
              paint: {
                "background-color": "#F3F4F1",
              },
            },
            {
              id: "osm-layer",
              type: "raster",
              source: "osm-tiles",
              paint: {
                "raster-opacity": 1,
                "raster-saturation": -0.65,
                "raster-contrast": -0.05,
                "raster-fade-duration": 0,
              },
            },
          ],
        };

        if (!mapContainerRef.current || !isMounted || mapInstanceRef.current) return;

        const map = new maplibregl.Map({
          container: mapContainerRef.current,
          style: osmStyle,
          bounds: SERVICE_BOUNDS,
          fitBoundsOptions: { padding: mapPadding() },
          minZoom: 8,
          maxZoom: 13.5,
          maxBounds: [
            [-105.7, 39.8], // Southwest bound (Longmont/Boulder foothills)
            [-104.2, 40.9], // Northeast bound (Fort Collins/Greeley plains)
          ],
          fadeDuration: 0,
          attributionControl: false,
          scrollZoom: false, // Prevent intercepting page scroll on mobile
          cooperativeGestures: true, // Use Cmd/Ctrl + scroll to zoom
        });

        // Add minimal compact attribution
        map.addControl(
          new maplibregl.AttributionControl({
            compact: true,
          }),
          "bottom-right"
        );

        // Catch and handle map events gracefully to prevent unhandled overlay exceptions
        map.on("error", (e) => {
          console.warn("MapLibre event:", e?.error?.message || e);
        });

        // Safety fallback timer so loading skeleton never hangs
        const loadTimer = setTimeout(() => {
          if (isMounted) setIsMapLoaded(true);
        }, 800);

        const setupLayersAndReveal = () => {
          clearTimeout(loadTimer);
          if (!isMounted) return;
          setIsMapLoaded(true);

          if (!map.getSource("hub-connections")) {
            // Add GeoJSON for subtle decorative connecting lines between Loveland HQ and other cities
            const hub = NORTHERN_COLORADO_LOCATIONS[0];
            const linesGeoJson: FeatureCollection<LineString> = {
              type: "FeatureCollection",
              features: NORTHERN_COLORADO_LOCATIONS.filter((l) => !l.isPrimary).map((loc) => ({
                type: "Feature",
                properties: {
                  cityId: loc.id,
                },
                geometry: {
                  type: "LineString",
                  coordinates: [
                    [hub.lng, hub.lat],
                    [loc.lng, loc.lat],
                  ],
                },
              })),
            };

            map.addSource("hub-connections", {
              type: "geojson",
              data: linesGeoJson,
            });

            // Glow layer under connection lines
            map.addLayer({
              id: "hub-lines-glow",
              type: "line",
              source: "hub-connections",
              paint: {
                "line-color": "#A45A2A",
                "line-width": 5,
                "line-opacity": 0.15,
                "line-blur": 1,
              },
            });

            // Delicate dashed connector
            map.addLayer({
              id: "hub-lines",
              type: "line",
              source: "hub-connections",
              paint: {
                "line-color": "#A45A2A",
                "line-width": 1.5,
                "line-opacity": 0.9,
                "line-dasharray": [2, 3],
              },
            });
          }
        };

        map.on("load", setupLayersAndReveal);
        map.on("styledata", () => {
          if (isMounted && map.isStyleLoaded()) {
            setupLayersAndReveal();
          }
        });

          // Add custom HTML Markers for each city
          NORTHERN_COLORADO_LOCATIONS.forEach((loc) => {
            const el = document.createElement("button");
            el.className = "lima-marker relative cursor-pointer";
            el.setAttribute("aria-label", `Show ${loc.city}, CO`);
            el.setAttribute("type", "button");

            // Marker: square survey pin + label
            const size = loc.isPrimary ? "w-4 h-4 bg-cedar" : "w-3 h-3 bg-forest";
            el.innerHTML = `
              <span class="relative flex flex-col items-center">
                <span class="block ${size} border-2 border-white shadow-sm"></span>
                <span class="absolute top-5 whitespace-nowrap bg-white/95 px-1.5 py-0.5 text-[12px] font-semibold text-forest border border-line">
                  ${loc.city}${loc.isPrimary ? " (home base)" : ""}
                </span>
              </span>
            `;

            el.addEventListener("click", () => {
              focusCityRef.current(loc);
            });

            const marker = new maplibregl.Marker({
              element: el,
              anchor: "center",
            })
              .setLngLat([loc.lng, loc.lat])
              .addTo(map);

            markersRef.current[loc.id] = marker;
          });

        mapInstanceRef.current = map;
      } catch (err: unknown) {
        console.error("MapLibre GL failed to initialize:", err);
        if (isMounted) {
          setMapError("The map could not load on this device. Pick your town below.");
        }
      }
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Reset to initial geographic overview
  const resetView = () => {
    setSelectedLocation(NORTHERN_COLORADO_LOCATIONS[0]);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.fitBounds(SERVICE_BOUNDS, { padding: mapPadding(), duration: 900 });
    }
  };

  const handleRequestService = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      // Dispatch custom event to auto-fill city in the quote form
      window.dispatchEvent(
        new CustomEvent("lima:select-city", {
          detail: { city: selectedLocation.city },
        })
      );

      // Smooth scroll to contact/quote section
      const contactEl = document.getElementById("quote");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }

      // Smooth focus on city input
      setTimeout(() => {
        const cityInput = document.getElementById("quote-city") as HTMLInputElement;
        if (cityInput) {
          cityInput.focus();
        }
      }, 500);
    }
  };

  const zoomIn = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomIn({ duration: 300 });
    }
  };

  const zoomOut = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomOut({ duration: 300 });
    }
  };

  const distanceLine = selectedLocation.isPrimary
    ? "Our home base"
    : `${selectedLocation.distanceFromHub} ${selectedLocation.direction.toLowerCase()} of Loveland`;

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="relative flex flex-col gap-3 sm:block">
      <div className="relative h-[360px] w-full overflow-hidden border border-line bg-snow sm:h-[520px]">
        <div ref={mapContainerRef} className="absolute inset-0 h-full w-full" />

        {!isMapLoaded && !mapError && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-snow text-granite">
            Loading map…
          </div>
        )}

        {mapError && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-snow p-6 text-center text-granite">
            {mapError}
          </div>
        )}

        {/* Map controls */}
        <div className="absolute right-3 top-3 z-20 flex flex-col border border-line bg-paper sm:right-5 sm:top-5">
          <button onClick={zoomIn} type="button" aria-label="Zoom in" className="flex h-11 w-11 items-center justify-center text-forest hover:bg-snow">
            <Plus aria-hidden="true" className="h-4 w-4" />
          </button>
          <button onClick={zoomOut} type="button" aria-label="Zoom out" className="flex h-11 w-11 items-center justify-center border-t border-line text-forest hover:bg-snow">
            <Minus aria-hidden="true" className="h-4 w-4" />
          </button>
          <button onClick={resetView} type="button" aria-label="Show the whole service area" className="flex h-11 w-11 items-center justify-center border-t border-line text-forest hover:bg-snow">
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Selected town card */}
        <div className="border border-line bg-paper p-4 sm:absolute sm:left-5 sm:top-5 sm:z-20 sm:w-[300px] sm:p-5">
          <p className="text-sm font-semibold text-granite" aria-live="polite">
            {distanceLine}
          </p>
          <p className="font-display mt-1 text-[28px] text-forest sm:text-[32px]">
            {selectedLocation.city}, {selectedLocation.state}
          </p>
          <a href="#quote" onClick={handleRequestService} className={`${button("primary")} mt-4 w-full`}>
            Request service in {selectedLocation.city}
          </a>
        </div>

      </div>

      <div role="group" aria-label="Towns we serve" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {NORTHERN_COLORADO_LOCATIONS.map((loc) => {
          const isSelected = selectedLocation.id === loc.id;
          return (
            <button
              key={loc.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => focusCity(loc)}
              className={`flex min-h-16 flex-col justify-center rounded-[2px] border px-4 py-3 text-left transition-colors ${
                isSelected ? "border-forest bg-forest text-paper" : "border-line bg-paper text-forest hover:border-forest"
              }`}
            >
              <span className="font-semibold">{loc.city}</span>
              <span className={`text-sm ${isSelected ? "text-paper/75" : "text-granite"}`}>
                {loc.isPrimary ? "Home base" : loc.distanceFromHub}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

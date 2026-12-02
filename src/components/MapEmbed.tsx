"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { directionsUrl, fullAddress, mapEmbedUrl, site } from "@/content/site";
import { track } from "@/lib/analytics";

/** Click-to-load Google Map: no third-party requests until the visitor asks for the map. */
export function MapEmbed({ className = "" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-midnight ${className}`}>
      {loaded ? (
        <iframe
          title={`Map showing ${site.name}`}
          src={mapEmbedUrl()}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-6 text-center text-chalk">
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
            <defs>
              <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0H0V24" fill="none" stroke="#1e3f86" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="400" height="300" fill="url(#grid)" />
            <path d="M-10 210 C80 190 120 120 210 140 S340 90 420 60" fill="none" stroke="#2c55aa" strokeWidth="6" />
            <path d="M150 -10 C160 80 190 150 180 320" fill="none" stroke="#2c55aa" strokeWidth="3" />
            <circle cx="200" cy="140" r="34" fill="none" stroke="#f26a1b" strokeWidth="1.5" />
          </svg>
          <div className="relative">
            <MapPin className="mx-auto h-8 w-8 text-crescent" aria-hidden="true" />
            <p className="mt-3 font-display text-xl font-semibold">{fullAddress()}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => {
                  setLoaded(true);
                  track("map_load");
                }}
              >
                Load interactive map
              </button>
              <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary" onClick={() => track("directions_click", { location: "map" })}>
                <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
              </a>
            </div>
            <p className="mt-4 text-xs text-mist">Loading the map connects to Google Maps.</p>
          </div>
        </div>
      )}
    </div>
  );
}

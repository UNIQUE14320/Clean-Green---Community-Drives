import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { ExternalLink, Navigation, MapPin } from 'lucide-react';

interface LeafletMapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  spotName?: string;
  interactive?: boolean; // If true, user can click to change coordinates (e.g. mentor event creator)
  onLocationSelect?: (lat: number, lng: number) => void;
  className?: string;
  showGoogleMapsButton?: boolean;
}

export const LeafletMap: React.FC<LeafletMapProps> = ({
  latitude,
  longitude,
  zoom = 15,
  spotName = 'Event Cleanup Location',
  interactive = false,
  onLocationSelect,
  className = 'h-64 w-full rounded-xl overflow-hidden',
  showGoogleMapsButton = true,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Check if map is already initialized on this node
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Modern clean SVG Pin DivIcon avoiding broken image asset URLs in bundler
    const customIcon = L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div style="transform: translate(-50%, -100%);">
          <div style="background-color: #15803d; color: white; width: 34px; height: 34px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.3); border: 2px solid #ffffff;">
            <div style="transform: rotate(45deg); display: flex; align-items: center; justify-content: center;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
              </svg>
            </div>
          </div>
          <div style="width: 10px; height: 4px; background: rgba(0,0,0,0.25); border-radius: 50%; margin: -4px auto 0 auto;"></div>
        </div>
      `,
      iconSize: [34, 42],
      iconAnchor: [17, 42],
    });

    const map = L.map(mapContainerRef.current, {
      center: [latitude, longitude],
      zoom: zoom,
      zoomControl: true,
      scrollWheelZoom: interactive,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const marker = L.marker([latitude, longitude], {
      icon: customIcon,
      draggable: interactive,
    }).addTo(map);

    if (spotName) {
      marker.bindPopup(`<strong>${spotName}</strong><br/>Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
    }

    if (interactive && onLocationSelect) {
      map.on('click', (e: L.LeafletMouseEvent) => {
        const { lat, lng } = e.latlng;
        marker.setLatLng([lat, lng]);
        onLocationSelect(Number(lat.toFixed(6)), Number(lng.toFixed(6)));
      });

      marker.on('dragend', () => {
        const pos = marker.getLatLng();
        onLocationSelect(Number(pos.lat.toFixed(6)), Number(pos.lng.toFixed(6)));
      });
    }

    mapInstanceRef.current = map;
    markerRef.current = marker;

    // Invalidate size to guarantee tile rendering inside modal/tabs
    setTimeout(() => {
      map.invalidateSize();
    }, 250);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [latitude, longitude, zoom, interactive]);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

  return (
    <div className="relative group">
      <div ref={mapContainerRef} className={className} />

      {/* Free Google Maps Navigation Overlay Button */}
      {showGoogleMapsButton && (
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3 z-[1000] flex items-center gap-2 bg-stone-900/90 hover:bg-stone-900 text-white text-xs font-medium px-3 py-2 rounded-lg shadow-md backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Navigation className="w-3.5 h-3.5 text-emerald-400" />
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3 h-3 text-stone-400" />
        </a>
      )}

      {interactive && (
        <div className="absolute top-3 left-12 z-[1000] bg-white/95 text-stone-700 text-xs px-3 py-1.5 rounded-md shadow-sm border border-stone-200 pointer-events-none flex items-center gap-1.5">
          <MapPin className="w-3 h-3 text-emerald-600" />
          <span>Click anywhere on the map or drag pin to set location</span>
        </div>
      )}
    </div>
  );
};

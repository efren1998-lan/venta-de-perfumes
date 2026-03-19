'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation, Loader2 } from 'lucide-react';

// IMPORTANT: Direct import of Leaflet CSS inside the client component
import 'leaflet/dist/leaflet.css';

// Custom Luxury Gold Marker
const GoldMarkerSVG = `
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" fill="#c9a96e" stroke="#000" stroke-width="1"/>
    <circle cx="12" cy="9" r="3" fill="#000"/>
    <path d="M12 2.5C15.5899 2.5 18.5 5.41015 18.5 9C18.5 10.8249 17.6534 13.0189 16.0354 15.3517C14.4258 17.6719 12.8711 19.4975 12 20.4578C11.1289 19.4975 9.57421 17.6719 7.96464 15.3517C6.34657 13.0189 5.5 10.8249 5.5 9C5.5 5.41015 8.41015 2.5 12 2.5Z" stroke="#e8c98a" stroke-opacity="0.5"/>
  </svg>
`;

const goldIcon = L.divIcon({
  html: GoldMarkerSVG,
  className: 'custom-gold-marker',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

// Component to fly to a location AND fix size
const MapController = ({ center }: { center: [number, number] }) => {
  const map = useMap();
  
  useEffect(() => {
    // Crucial: Fixes the "bad tiles" issue by forcing multiple size recalculations
    const timer1 = setTimeout(() => map.invalidateSize(), 100);
    const timer2 = setTimeout(() => map.invalidateSize(), 1000);
    const timer3 = setTimeout(() => map.invalidateSize(), 3000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [map]);

  useEffect(() => {
    if (center) {
      map.flyTo(center, 15, {
        duration: 1.5,
        easeLinearity: 0.25
      });
    }
  }, [center, map]);
  
  return null;
};

// Component to handle map clicks
const MapEvents = ({ onMapClick }: { onMapClick: (lat: number, lon: number) => void }) => {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

interface InteractiveMapProps {
  center: [number, number];
  onAddressSelect: (address: string, lat: number, lon: number) => void;
}

export default function InteractiveMap({ center, onAddressSelect }: InteractiveMapProps) {
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);

  const handleMyLocation = () => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      setLocError("Geolocalización no soportada.");
      return;
    }
    
    setLocating(true);
    setLocError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        handleMapClick(latitude, longitude);
        setLocating(false);
      },
      (err) => {
        setLocating(false);
        const msg = err.code === 1 ? "Permiso denegado." : "Ubicación no disponible.";
        setLocError(msg);
        setTimeout(() => setLocError(null), 3000);
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
  };

  const handleMapClick = async (lat: number, lon: number) => {
    try {
      const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
      const data = await resp.json();
      if (data.display_name) {
        onAddressSelect(data.display_name, lat, lon);
      }
    } catch (error) {
      console.error('Reverse geocoding error:', error);
    }
  };

  return (
    <div className="w-full h-full relative z-0 flex items-center justify-center overflow-hidden">
      {/* Ensure the MapContainer is wrapped in a relative/absolute container with 100% height */}
      <div className="absolute inset-0 z-0">
        <MapContainer 
          center={center} 
          zoom={13} 
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%', background: '#080808', position: 'absolute' }}
          zoomControl={false}
          className="leaflet-luxury-theme"
        >
          {/* Using CartoDB Voyager - It's light/blue but still looks professional. 
              Or Dark Matter: https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png
              Let's try Voyager first to confirm visibility. */}
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <Marker position={center} icon={goldIcon} />
          <MapEvents onMapClick={handleMapClick} />
          <MapController center={center} />
        </MapContainer>
      </div>

      {/* Luxury Map Overlay Controls */}
      <div className="absolute bottom-8 left-8 z-[1000] space-y-4 pointer-events-none">
         {/* My Location Button */}
         <button 
           onClick={handleMyLocation}
           disabled={locating}
           className="w-14 h-14 bg-black/90 backdrop-blur-xl border border-gold-base/30 text-gold-base flex items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.8)] hover:bg-gold-base hover:text-black transition-all pointer-events-auto group relative overflow-hidden"
           title="Mi Ubicación"
         >
           <div className="absolute inset-0 bg-gold-base/10 opacity-0 group-hover:opacity-100 transition-opacity" />
           {locating ? <Loader2 size={24} className="animate-spin" /> : <Navigation size={24} />}
         </button>

         <motion.div 
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="bg-black/95 backdrop-blur-xl border border-gold-base/30 px-5 py-3 flex items-center gap-3 shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
         >
            <div className="w-2.5 h-2.5 rounded-full bg-gold-base animate-pulse shadow-[0_0_15px_rgba(201,169,110,0.8)]" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold-light font-bold">
               RADAR DE ENTREGA L'ESSENCE
            </span>
         </motion.div>
         <div className="bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-cream/40 font-medium">
            COORDENADAS ACTUALES: {center[0].toFixed(6)}, {center[1].toFixed(6)}
         </div>

         <AnimatePresence>
           {locError && (
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: 10 }}
               className="bg-error/90 backdrop-blur-md border border-error/20 px-4 py-2 text-[10px] text-white font-bold uppercase tracking-wider pointer-events-none shadow-xl"
             >
               {locError}
             </motion.div>
           )}
         </AnimatePresence>
      </div>

      {/* Tech Grid Overlay - Made more subtle to not hide the map */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[linear-gradient(to_right,#c9a96e_1px,transparent_1px),linear-gradient(to_bottom,#c9a96e_1px,transparent_1px)] bg-[size:60px_60px] z-10" />
      
      {/* Vignette effect */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.8)] z-20" />
    </div>
  );
}

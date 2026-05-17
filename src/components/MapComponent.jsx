import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix for default marker icons not appearing in Leaflet with React/Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper to auto-center the map when markers change
const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom || map.getZoom());
    }
  }, [center, zoom, map]);
  return null;
};

const MapComponent = ({ 
  center = [11.6643, 78.1460], // Default to Salem, Tamil Nadu
  zoom = 13, 
  markers = [], 
  className = "h-full w-full rounded-2xl overflow-hidden",
  theme = "light" 
}) => {
  
  // Custom dark mode filter for Leaflet
  const tileUrl = theme === 'dark' 
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' 
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  return (
    <div className={className}>
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <ChangeView center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={tileUrl}
        />
        {markers.map((marker, idx) => (
          <Marker key={idx} position={marker.position}>
            {marker.popup && (
              <Popup>
                <div className="font-sans">
                  <p className="font-bold text-slate-900 mb-1">{marker.title}</p>
                  <p className="text-xs text-slate-600 leading-tight">{marker.popup}</p>
                  {marker.type === 'food' && (
                     <div className="mt-2 text-[10px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded w-fit">
                        Available Now
                     </div>
                  )}
                </div>
              </Popup>
            )}
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;

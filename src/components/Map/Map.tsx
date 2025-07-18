import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer } from 'react-leaflet'


function Map (  ) {
  return(
   <MapContainer className="w-full h-full" center={[48.528, 35.861]} zoom={13} scrollWheelZoom={true}>
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png"
    />
  </MapContainer>
  );
}

export default Map;

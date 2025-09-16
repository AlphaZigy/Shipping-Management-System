import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet';

export default function TrackingMap({ coords, shipment, midpoint }) {
  useEffect(() => {
    return () => {
      // This will force Leaflet to remove all maps from the page
      const containers = document.querySelectorAll('.leaflet-container');
      containers.forEach(container => {
        if (container._leaflet_id) {
          container._leaflet_id = null;
        }
      });
    };
  }, []);

  return (
    <MapContainer
      center={midpoint}
      zoom={7}
      style={{ height: '500px', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polyline positions={coords} color="blue" />
      <Marker position={coords[0]}>
        <Popup>Origin: {shipment.origin}</Popup>
      </Marker>
      <Marker position={coords[1]}>
        <Popup>Destination: {shipment.destination}</Popup>
      </Marker>
    </MapContainer>
  );
}
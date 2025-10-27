import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { RoutePoint } from '../types/route';

interface VehicleMapProps {
  routeData: RoutePoint[];
  currentPosition: [number, number];
  visitedPoints: [number, number][];
}

const VehicleMap = ({ routeData, currentPosition, visitedPoints }: VehicleMapProps) => {
  const mapRef = useRef<L.Map | null>(null);
  const vehicleMarkerRef = useRef<L.Marker | null>(null);
  const routePolylineRef = useRef<L.Polyline | null>(null);
  const fullRoutePolylineRef = useRef<L.Polyline | null>(null);

  useEffect(() => {
    if (!mapRef.current && routeData.length > 0) {
      const map = L.map('map').setView(
        [routeData[0].latitude, routeData[0].longitude],
        14
      );

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);

      const fullRoute = routeData.map((point) => [
        point.latitude,
        point.longitude,
      ] as [number, number]);
      fullRoutePolylineRef.current = L.polyline(fullRoute, {
        color: '#cbd5e1',
        weight: 4,
        opacity: 0.5,
        dashArray: '10, 10',
      }).addTo(map);

      routePolylineRef.current = L.polyline([], {
        color: '#3b82f6',
        weight: 5,
        opacity: 0.8,
      }).addTo(map);

      const vehicleIcon = L.divIcon({
        className: 'custom-vehicle-icon',
        html: `
          <div style="
            background: #ef4444;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          "></div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      vehicleMarkerRef.current = L.marker(
        [routeData[0].latitude, routeData[0].longitude],
        { icon: vehicleIcon }
      ).addTo(map);

      mapRef.current = map;
    }
  }, [routeData]);

  useEffect(() => {
    if (vehicleMarkerRef.current) {
      vehicleMarkerRef.current.setLatLng(currentPosition);
    }

    if (routePolylineRef.current && visitedPoints.length > 0) {
      routePolylineRef.current.setLatLngs(visitedPoints);
    }
  }, [currentPosition, visitedPoints]);

  return (
    <div id="map" className="w-full h-full rounded-lg shadow-lg" />
  );
};

export default VehicleMap;

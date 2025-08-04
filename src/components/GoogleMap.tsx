import React, { useMemo } from 'react';
import { GoogleMap as GoogleMapComponent, Marker, useLoadScript } from '@react-google-maps/api';

interface GoogleMapProps {
  center: {
    lat: number;
    lng: number;
  };
  zoom?: number;
  height?: string;
  markers?: Array<{
    position: { lat: number; lng: number };
    title: string;
    info?: string;
  }>;
}

const GOOGLE_MAPS_API_KEY = 'AIzaSyB6tSGQTeFbaS0mxyN-v3ePJ0gojitIIOE';
const libraries: ("places")[] = ["places"];

const GoogleMap: React.FC<GoogleMapProps> = ({
  center,
  zoom = 15,
  height = '400px',
  markers = []
}) => {
  const { isLoaded, loadError } = useLoadScript({ key: GOOGLE_MAPS_API_KEY, libraries });
  const mapCenter = useMemo(() => center, [center]);

  if (loadError) {
    return (
      <div style={{ height, width: '100%' }} className="rounded-xl shadow-lg border border-gray-200 flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <div className="text-gray-400 mb-2">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <p className="text-gray-600 text-sm">Map temporarily unavailable</p>
          <p className="text-gray-500 text-xs mt-1">Please refresh the page</p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div style={{ height, width: '100%' }} className="rounded-xl shadow-lg border border-gray-200 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-600 text-sm">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ height, width: '100%' }} className="rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <GoogleMapComponent
        mapContainerStyle={{ width: '100%', height: '100%' }}
        center={mapCenter}
        zoom={zoom}
        options={{
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
          zoomControl: true,
          styles: [
            { featureType: 'all', elementType: 'geometry.fill', stylers: [{ weight: '2.00' }] },
            { featureType: 'all', elementType: 'geometry.stroke', stylers: [{ color: '#9c9c9c' }] },
            { featureType: 'landscape', elementType: 'all', stylers: [{ color: '#f2f2f2' }] },
            { featureType: 'poi', elementType: 'all', stylers: [{ visibility: 'off' }] },
            { featureType: 'road', elementType: 'all', stylers: [{ saturation: -100 }, { lightness: 45 }] },
            { featureType: 'road', elementType: 'geometry.fill', stylers: [{ color: '#eeeeee' }] },
            { featureType: 'road.highway', elementType: 'all', stylers: [{ visibility: 'simplified' }] },
            { featureType: 'transit', elementType: 'all', stylers: [{ visibility: 'off' }] },
            { featureType: 'water', elementType: 'all', stylers: [{ color: '#46bcec' }, { visibility: 'on' }] }
          ]
        }}
      >
        {markers.map((marker, idx) => (
          <Marker key={idx} position={marker.position} title={marker.title} />
        ))}
      </GoogleMapComponent>
    </div>
  );
};

export default GoogleMap;
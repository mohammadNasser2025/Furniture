import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const center = {
  lat: 33.6619,
  lng: 35.4480,
};

const mapContainerStyle = {
  width: '100%',
  height: '600px',
};

const MyMapComponent = () => (
  <div>
    <LoadScript googleMapsApiKey="">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={12}
      >
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
  </div>
);

export default MyMapComponent;

import React from "react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "100%",
};

function Map({ places, onSelectPlace }) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyAXaC56vfePi-nw3nF1gYSeh5Zmwkzvs0I",
  });

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={places[0].location}
      zoom={15}
    >
      {places.map((place) => (
        <Marker
          key={place.id}
          position={place.location}
          onClick={() => onSelectPlace(place)} // <-- important
        />
      ))}
    </GoogleMap>
  );
}

export default React.memo(Map);

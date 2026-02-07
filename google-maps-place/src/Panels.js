import React from "react";
import Timings from "./Timings";
import Photos from "./Photos";

function Panel({ place }) {
  if (!place) return <div className="panel">Select a place</div>;

  return (
    <div className="panel">
      <h2>{place.name}</h2>
      <p className="address">{place.address}</p>
      <Timings timings={place.timings} />
      <Photos photos={place.photos} />
    </div>
  );
}

export default Panel;
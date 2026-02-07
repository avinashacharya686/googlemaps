import React from "react";

function Photos({ photos }) {
  return (
    <div className="photos">
      {photos.map((src, i) => (
        <img key={i} src={src} alt={`photo${i + 1}`} />
      ))}
    </div>
  );
}

export default Photos;

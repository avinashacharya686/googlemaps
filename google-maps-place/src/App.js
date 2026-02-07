import React, { useState } from "react";
import Map from "./Maps";
import Panel from "./Panels";
import "./App.css";

const placesData = [
  {
    id: 1,
    name: "Café Aroma 4.4",
    address: "123 Brew Street, New York",
    location: { lat: 40.7128, lng: -74.006 },
    timings: [
      "Mon–Fri: 8:00 AM – 10:00 PM",
      "Sat: 9:00 AM – 11:00 PM",
      "Sun: 9:00 AM – 9:00 PM",
    ],
    photos: [
      "https://source.unsplash.com/80x80/?coffee",
      "https://source.unsplash.com/80x80/?cafe",
      "https://source.unsplash.com/80x80/?latte",
    ],
  },
  {
    id: 2,
    name: "Bistro Bella  4.7",
    address: "456 Gourmet Lane, New York",
    location: { lat: 40.7138, lng: -74.007 },
    timings: ["Mon–Fri: 9:00 AM – 9:00 PM", "Sat–Sun: 10:00 AM – 10:00 PM"],
    photos: [
      "https://source.unsplash.com/80x80/?bistro",
      "https://source.unsplash.com/80x80/?restaurant",
    ],
  },
];

function App() {
  const [selectedPlace, setSelectedPlace] = useState(placesData[0]); // <-- state

  return (
    <div className="app">
      <Map places={placesData} onSelectPlace={setSelectedPlace} /> {/* <-- pass setter */}
      <Panel place={selectedPlace} />
    </div>
  );
}

export default App;

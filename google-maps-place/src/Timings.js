import React, { useState } from "react";

function Timings({ timings }) {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div className="timings">
      <button onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? "View Timings" : "Hide Timings"}
      </button>
      {!collapsed && (
        <ul>
          {timings.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Timings;

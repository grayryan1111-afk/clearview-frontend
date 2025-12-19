import React from "react";

const GOOGLE_KEY = import.meta.env.VITE_GOOGLE_MAPS_KEY;

export default function StreetViewPreview({ address }) {
  if (!address || !GOOGLE_KEY) return null;

  const headings = [0, 90, 180, 270];

  return (
    <div className="section">
      <h3 className="section-title">Street View Analysis</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
          gap: 12
        }}
      >
        {headings.map(h => (
          <div
            key={h}
            style={{
              borderRadius: 14,
              overflow: "hidden",
              boxShadow: "0 8px 20px rgba(0,0,0,0.12)"
            }}
          >
            <img
              src={`https://maps.googleapis.com/maps/api/streetview?size=400x400&fov=80&heading=${h}&location=${encodeURIComponent(
                address
              )}&key=${GOOGLE_KEY}`}
              alt={`Street view ${h}`}
              style={{ width: "100%", display: "block" }}
            />
          </div>
        ))}
      </div>

      <p style={{ fontSize: 12, opacity: 0.7, marginTop: 10 }}>
        Images used for AI-assisted window, floor, and access analysis.
      </p>
    </div>
  );
}

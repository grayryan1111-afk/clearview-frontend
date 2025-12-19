import React from "react";
import { Wrapper, Status } from "@googlemaps/react-wrapper";

const render = (status) => {
  if (status === Status.LOADING) return <h3>Loading...</h3>;
  if (status === Status.FAILURE) return <h3>Error</h3>;
  return null;
};

function MyMapComponent({ center, zoom }) {
  const ref = React.useRef();

  React.useEffect(() => {
    const map = new window.google.maps.Map(ref.current, {
      center,
      zoom,
      mapTypeId: "hybrid", // satellite + labels
      tilt: 45, // 3D tilt
      heading: 90, // rotate for 3D
      mapTypeControl: false,
      streetViewControl: false
    });
    new window.google.maps.Marker({ position: center, map });
  }, [center, zoom]);

  return <div ref={ref} style={{ width: "100%", height: "400px", borderRadius: "12px" }} />;
}

export default function ThreeDMap({ lat, lng }) {
  const center = { lat, lng };
  const zoom = 20;

  return (
    <Wrapper apiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY} render={render}>
      <MyMapComponent center={center} zoom={zoom} />
    </Wrapper>
  );
}

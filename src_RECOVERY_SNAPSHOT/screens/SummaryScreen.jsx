import { useLocation, useNavigate } from "react-router-dom";

export default function SummaryScreen() {
  const navigate = useNavigate();
  const { state } = useLocation() || {};
  if (!state) return null;

  const { address, windows, floors, confidence } = state;

  const basePrice = 8;
  const floorMult = floors > 2 ? 1.25 : 1;
  const price = Math.round(windows * basePrice * floorMult);

  return (
    <div style={{ padding: 20 }}>
      <h2>Quote Summary</h2>

      <div><strong>Address:</strong> {address}</div>
      <div><strong>Windows:</strong> {windows}</div>
      <div><strong>Floors:</strong> {floors}</div>
      <div><strong>AI Confidence:</strong> {confidence}%</div>

      <h3>Total Estimate</h3>
      <div style={{ fontSize: 24 }}>${price}</div>

      <button onClick={() => navigate("/")}>Back</button>
    </div>
  );
}

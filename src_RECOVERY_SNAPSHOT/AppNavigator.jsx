import { BrowserRouter, Routes, Route } from "react-router-dom";
import NewQuoteScreen from "./screens/NewQuoteScreen.jsx";
import SummaryScreen from "./screens/SummaryScreen.jsx";

export default function AppNavigator() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NewQuoteScreen />} />
        <Route path="/summary" element={<SummaryScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

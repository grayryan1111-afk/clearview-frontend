import { BrowserRouter, Routes, Route } from "react-router-dom";
import Clouds from "./components/Clouds.jsx";
import { SubscriptionProvider } from "./context/SubscriptionContext.jsx";

import DashboardScreen from "./screens/DashboardScreen.jsx";
import NewQuoteScreen from "./screens/NewQuoteScreen.jsx";
import SavedQuotesScreen from "./screens/SavedQuotesScreen.jsx";
import AIDetectScreen from "./screens/AIDetectScreen.jsx";
import RopePlannerScreen from "./screens/RopePlannerScreen.jsx";
import WeatherScreen from "./screens/WeatherScreen.jsx";
import PricingScreen from "./screens/PricingScreen.jsx";
import SubscriptionScreen from "./screens/SubscriptionScreen.jsx";
import SummaryScreen from "./screens/SummaryScreen.jsx";

export default function App() {
  return (
    <SubscriptionProvider>
      <Clouds />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardScreen />} />
          <Route path="/new" element={<NewQuoteScreen />} />
          <Route path="/quotes" element={<SavedQuotesScreen />} />
          <Route path="/ai" element={<AIDetectScreen />} />
          <Route path="/rope" element={<RopePlannerScreen />} />
          <Route path="/weather" element={<WeatherScreen />} />
          <Route path="/pricing" element={<PricingScreen />} />
          <Route path="/summary" element={<SummaryScreen />} />
          <Route path="/subscribe" element={<SubscriptionScreen />} />
        </Routes>
      </BrowserRouter>
    </SubscriptionProvider>
  );
}

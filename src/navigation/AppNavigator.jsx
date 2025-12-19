import React from "react";
import { Routes, Route } from "react-router-dom";

import DashboardScreen from "../screens/DashboardScreen";
import QuotesScreen from "../screens/QuotesScreen";
import NewQuoteScreen from "../screens/NewQuoteScreen";
import ExportsScreen from "../screens/ExportsScreen";

export default function AppNavigator() {
  return (
    <Routes>
      <Route path="/" element={<DashboardScreen />} />
      <Route path="/quotes" element={<QuotesScreen />} />
      <Route path="/new-quote" element={<NewQuoteScreen />} />
      <Route path="/exports" element={<ExportsScreen />} />
    </Routes>
  );
}

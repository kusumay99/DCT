import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import HomePage from "./pages/HomePage";
import FeedbackPage from "./pages/FeedbackPage";

function RoutesConfig() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/feedback" element={<FeedbackPage />} />
    </Routes>
  );
}

export default RoutesConfig;
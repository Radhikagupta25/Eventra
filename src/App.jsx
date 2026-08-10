import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ToastProvider } from "./hooks/useToast";

import Landing from "./pages/Landing";
import Explore from "./pages/Explore";
import EventDetails from "./pages/EventDetails";
import CreatePlan from "./pages/CreatePlan";
import PlanDashboard from "./pages/PlanDashboard";
import PlanExpenses from "./pages/PlanExpenses";
import PlanItinerary from "./pages/PlanItinerary";
import MyPlans from "./pages/MyPlans";

export default function App() {
  const location = useLocation();

  return (
    <ToastProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-ivory">
        <Navbar />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Landing />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/events/:eventId" element={<EventDetails />} />
              <Route path="/plans/create/:eventId" element={<CreatePlan />} />
              <Route path="/plans/:planId" element={<PlanDashboard />} />
              <Route path="/plans/:planId/expenses" element={<PlanExpenses />} />
              <Route path="/plans/:planId/itinerary" element={<PlanItinerary />} />
              <Route path="/plans" element={<MyPlans />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}

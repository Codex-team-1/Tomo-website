import { lazy } from "react";
import { MotionConfig } from "motion/react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { Layout } from "@/components/layout/Layout";
import HomePage from "@/pages/HomePage";

const MenuPage = lazy(() => import("@/pages/MenuPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/menu/:slug" element={<MenuPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Legacy routes redirected cleanly to Home */}
              <Route path="/reserve" element={<Navigate to="/" replace />} />
              <Route path="/pre-order" element={<Navigate to="/" replace />} />
              <Route path="/events" element={<Navigate to="/" replace />} />
              <Route path="/admin" element={<Navigate to="/" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;

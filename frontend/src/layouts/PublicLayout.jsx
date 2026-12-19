import { motion, useReducedMotion } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { FloatingWhatsApp } from "../components/FloatingWhatsApp";
import { Footer } from "../components/Footer";
import { MobileStickyBar } from "../components/MobileStickyBar";
import { APPLE_EASE } from "../components/MotionPrimitives";
import { Navbar } from "../components/Navbar";

export function PublicLayout() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F7F6] pb-16 lg:pb-0">
      <Navbar />
      <main className="flex-1">
        <ErrorBoundary key={location.pathname}>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.96, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: APPLE_EASE }}
          >
            <Outlet />
          </motion.div>
        </ErrorBoundary>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileStickyBar />
    </div>
  );
}

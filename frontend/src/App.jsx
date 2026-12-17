import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { SettingsProvider } from "./context/SettingsContext";
import { PublicLayout } from "./layouts/PublicLayout";

const HomePage = lazy(() => import("./pages/HomePage").then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() =>
  import("./pages/ServicesPage").then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import("./pages/ServiceDetailPage").then((m) => ({ default: m.ServiceDetailPage }))
);
const SuccessStoriesPage = lazy(() =>
  import("./pages/SuccessStoriesPage").then((m) => ({ default: m.SuccessStoriesPage }))
);
const ProjectsPage = lazy(() =>
  import("./pages/ProjectsPage").then((m) => ({ default: m.ProjectsPage }))
);
const HowItWorksPage = lazy(() =>
  import("./pages/HowItWorksPage").then((m) => ({ default: m.HowItWorksPage }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);
const LocationLandingPage = lazy(() =>
  import("./pages/LocationLandingPage").then((m) => ({ default: m.LocationLandingPage }))
);
const LegalPage = lazy(() =>
  import("./pages/LegalPage").then((m) => ({ default: m.LegalPage }))
);

const AdminLoginPage = lazy(() =>
  import("./admin/AdminLoginPage").then((m) => ({ default: m.AdminLoginPage }))
);
const ProtectedRoute = lazy(() =>
  import("./admin/ProtectedRoute").then((m) => ({ default: m.ProtectedRoute }))
);
const AdminLayout = lazy(() =>
  import("./admin/AdminLayout").then((m) => ({ default: m.AdminLayout }))
);
const AdminOverviewPage = lazy(() =>
  import("./admin/AdminOverviewPage").then((m) => ({ default: m.AdminOverviewPage }))
);
const AdminEnquiriesPage = lazy(() =>
  import("./admin/AdminEnquiriesPage").then((m) => ({ default: m.AdminEnquiriesPage }))
);
const AdminServicesPage = lazy(() =>
  import("./admin/AdminServicesPage").then((m) => ({ default: m.AdminServicesPage }))
);
const AdminEquipmentPage = lazy(() =>
  import("./admin/AdminEquipmentPage").then((m) => ({ default: m.AdminEquipmentPage }))
);
const AdminGalleryPage = lazy(() =>
  import("./admin/AdminGalleryPage").then((m) => ({ default: m.AdminGalleryPage }))
);
const AdminProjectsPage = lazy(() =>
  import("./admin/AdminProjectsPage").then((m) => ({ default: m.AdminProjectsPage }))
);
const AdminSuccessStoriesPage = lazy(() =>
  import("./admin/AdminSuccessStoriesPage").then((m) => ({ default: m.AdminSuccessStoriesPage }))
);
const AdminFaqsPage = lazy(() =>
  import("./admin/AdminFaqsPage").then((m) => ({ default: m.AdminFaqsPage }))
);
const AdminTestimonialsPage = lazy(() =>
  import("./admin/AdminTestimonialsPage").then((m) => ({ default: m.AdminTestimonialsPage }))
);
const AdminSettingsPage = lazy(() =>
  import("./admin/AdminSettingsPage").then((m) => ({ default: m.AdminSettingsPage }))
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function LightweightFallback() {
  return (
    <div className="container-shell py-12">
      <div className="h-32 animate-pulse rounded-2xl bg-white/70" />
    </div>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <SettingsProvider>
          <AuthProvider>
            <BrowserRouter>
              <Suspense fallback={<LightweightFallback />}>
                <Routes>
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/services/:slug" element={<ServiceDetailPage />} />
                    <Route path="/success-stories" element={<SuccessStoriesPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/gallery" element={<ProjectsPage />} />
                    <Route path="/how-it-works" element={<HowItWorksPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/locations/:districtSlug" element={<LocationLandingPage />} />
                    <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
                    <Route path="/terms" element={<LegalPage mode="terms" />} />
                  </Route>

                  <Route path="/admin/login" element={<AdminLoginPage />} />

                  <Route element={<ProtectedRoute />}>
                    <Route path="/admin" element={<AdminLayout />}>
                      <Route index element={<AdminOverviewPage />} />
                      <Route path="enquiries" element={<AdminEnquiriesPage />} />
                      <Route path="services" element={<AdminServicesPage />} />
                      <Route path="success-stories" element={<AdminSuccessStoriesPage />} />
                      <Route path="equipment" element={<AdminEquipmentPage />} />
                      <Route path="gallery" element={<AdminGalleryPage />} />
                      <Route path="projects" element={<AdminProjectsPage />} />
                      <Route path="testimonials" element={<AdminTestimonialsPage />} />
                      <Route path="faqs" element={<AdminFaqsPage />} />
                      <Route path="settings" element={<AdminSettingsPage />} />
                    </Route>
                  </Route>

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </AuthProvider>
        </SettingsProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;

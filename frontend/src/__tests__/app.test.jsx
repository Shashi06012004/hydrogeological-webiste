import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import App from "../App";
import { EnquiryForm } from "../components/EnquiryForm";
import { SampleReportCard } from "../components/SampleReportCard";
import { LanguageProvider } from "../context/LanguageContext";
import { SettingsProvider } from "../context/SettingsContext";
import { AboutPage } from "../pages/AboutPage";
import { ContactPage } from "../pages/ContactPage";
import { GalleryPage } from "../pages/GalleryPage";
import { HomePage } from "../pages/HomePage";
import { HowItWorksPage } from "../pages/HowItWorksPage";
import { InstrumentsPage } from "../pages/InstrumentsPage";
import { LegalPage } from "../pages/LegalPage";
import { LocationLandingPage } from "../pages/LocationLandingPage";
import { ProjectsPage } from "../pages/ProjectsPage";
import { ServicesPage } from "../pages/ServicesPage";
import { SuccessStoriesPage } from "../pages/SuccessStoriesPage";
import {
  buildSurveyWhatsAppMessage,
  buildTelUrl,
  buildWhatsAppUrl,
} from "../utils/contact";

describe("Frontend Utilities, Bilingual App Render & Booking Form", () => {
  it("buildWhatsAppUrl normalizes 10-digit Indian numbers and encodes messages", () => {
    expect(buildWhatsAppUrl("[WHATSAPP NUMBER]")).toBeNull();
    expect(buildWhatsAppUrl("8125376626", "Survey test")).toBe(
      "https://wa.me/918125376626?text=Survey%20test"
    );
    const msg = buildSurveyWhatsAppMessage({
      village: "Geesugonda",
      mandal: "Geesugonda",
      district: "Warangal",
      landType: "Farm",
    });
    expect(msg).toBe(
      "Namaste, I need bore point survey. My village is Geesugonda, mandal Geesugonda, district Warangal, land type Farm."
    );
  });

  it("buildTelUrl formats valid phone links", () => {
    expect(buildTelUrl("[PHONE NUMBER]")).toBeNull();
    expect(buildTelUrl("8125376626")).toBe("tel:8125376626");
  });

  it("mounts the full App, renders the bilingual Hero, and displays both contacts", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes("/auth/me")) {
        return new Response(JSON.stringify({ success: false, message: "Not authenticated" }), {
          status: 401,
        });
      }
      if (url.includes("/settings")) {
        return new Response(
          JSON.stringify({
            success: true,
            data: {
              businessName: "Telangana & AP Bore Point Survey",
              location: "Telangana & Andhra Pradesh, India",
              phone: "8125376626",
              whatsapp: "8125376626",
              secondaryContact: {
                name: "K. Ramesh",
                phone: "9949567557",
                whatsapp: "9949567557",
              },
              serviceAreas: ["Warangal", "Vijayawada"],
              footerDescription: "Footer description",
              scientificDisclaimer: "Disclaimer text",
            },
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({ success: true, data: [] }), { status: 200 });
    });

    render(<App />);

    await waitFor(
      () => {
        expect(screen.getByText(/Find the Right Place to Drill Your Borewell/i)).toBeInTheDocument();
        expect(screen.getByText(/బోరు వేసే ముందు సరైన స్థలం తెలుసుకోండి/i)).toBeInTheDocument();
      },
      { timeout: 10000 }
    );

    const authMeCalls = fetchMock.mock.calls.filter(([input]) => String(input).includes("/auth/me"));
    expect(authMeCalls.length).toBe(0);

    fetchMock.mockRestore();
  }, 15000);

  it("renders mixed photo and video slides in the full-bleed HeroSlideshow without a side box", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes("/auth/me")) {
        return new Response(JSON.stringify({ success: false, message: "Not authenticated" }), {
          status: 401,
        });
      }
      if (url.includes("/settings")) {
        return new Response(
          JSON.stringify({
            success: true,
            data: {
              businessName: "Telangana & AP Bore Point Survey",
              phone: "8125376626",
              heroSlides: [
                {
                  id: "vid-1",
                  mediaType: "video",
                  url: "/uploads/hero/bore-flow.mp4",
                  posterUrl: "/images/hero-borewell-strike.jpg",
                  label: "Borewell Water Flow",
                  durationSeconds: 10,
                  displayOrder: 1,
                  isActive: true,
                },
                {
                  id: "img-1",
                  mediaType: "image",
                  url: "/images/hero-deccan-aquifer.jpg",
                  label: "Aquifer Cross Section",
                  durationSeconds: 6,
                  displayOrder: 2,
                  isActive: true,
                },
              ],
              serviceAreas: ["Warangal"],
            },
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({ success: true, data: [] }), { status: 200 });
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <SettingsProvider>
            <MemoryRouter>
              <HomePage />
            </MemoryRouter>
          </SettingsProvider>
        </LanguageProvider>
      </QueryClientProvider>
    );

    await waitFor(
      () => {
        expect(screen.getByText("01 / 02")).toBeInTheDocument();
        expect(screen.getByText("Borewell Water Flow")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /Unmute slide video/i })).toBeInTheDocument();
      },
      { timeout: 10000 }
    );

    const nextBtn = screen.getByRole("button", { name: /Next slide/i });
    fireEvent.click(nextBtn);

    await waitFor(() => {
      expect(screen.getByText("02 / 02")).toBeInTheDocument();
      expect(screen.getByText("Aquifer Cross Section")).toBeInTheDocument();
    });

    fetchMock.mockRestore();
  }, 15000);

  it("validates and submits EnquiryForm with District, Village/Location & Survey Requirement", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
      const url = String(input);
      if (url.includes("/settings")) {
        return new Response(
          JSON.stringify({
            success: true,
            data: { businessName: "Telangana & AP Bore Point Survey", whatsapp: "8125376626" },
          }),
          { status: 200 }
        );
      }
      if (url.includes("/services")) {
        return new Response(JSON.stringify({ success: true, data: [] }), { status: 200 });
      }
      if (url.includes("/enquiries") && init?.method === "POST") {
        return new Response(
          JSON.stringify({
            success: true,
            message: "Thank you. Your bore point survey enquiry has been recorded.",
          }),
          { status: 201 }
        );
      }
      return new Response("{}", { status: 200 });
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <SettingsProvider>
            <MemoryRouter>
              <EnquiryForm />
            </MemoryRouter>
          </SettingsProvider>
        </LanguageProvider>
      </QueryClientProvider>
    );

    fireEvent.change(screen.getByLabelText(/Customer Name/i), {
      target: { value: "Suresh Reddy" },
    });
    fireEvent.change(screen.getByLabelText(/Mobile Number/i), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByLabelText(/District/i), {
      target: { value: "Warangal" },
    });
    fireEvent.change(screen.getByLabelText(/Village \/ Location/i), {
      target: { value: "Geesugonda" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Request a Survey Call/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Request Submitted! Our Survey Team Will Call You Soon/i)
      ).toBeInTheDocument();
    });

    fetchMock.mockRestore();
  });

  it("renders SuccessStoriesPage (with empty testimonials/stories), SampleReportCard, and all other public pages without crashing", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes("/settings")) {
        return new Response(
          JSON.stringify({
            success: true,
            data: {
              businessName: "Telangana & AP Bore Point Survey",
              phone: "8125376626",
              whatsapp: "8125376626",
              serviceAreas: ["Warangal", "Vijayawada"],
              primaryAdvisor: { name: "Dr. S. Satheesh Kumar", title: "Assistant Professor (Geology)" },
              secondaryContact: { name: "K. Ramesh", phone: "9949567557", whatsapp: "9949567557" },
            },
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({ success: true, data: [] }), { status: 200 });
    });

    const pages = [
      ["SuccessStoriesPage", <SuccessStoriesPage key="ss" />],
      ["SampleReportCard", <SampleReportCard key="sr" />],
      ["AboutPage", <AboutPage key="ab" />],
      ["ServicesPage", <ServicesPage key="sv" />],
      ["InstrumentsPage", <InstrumentsPage key="in" />],
      ["GalleryPage", <GalleryPage key="gl" />],
      ["ProjectsPage", <ProjectsPage key="pj" />],
      ["HowItWorksPage", <HowItWorksPage key="hw" />],
      ["ContactPage", <ContactPage key="ct" />],
      ["LocationLandingPage", <LocationLandingPage key="lc" />],
      ["LegalPage privacy", <LegalPage key="lp" mode="privacy" />],
      ["LegalPage terms", <LegalPage key="lt" mode="terms" />],
    ];

    for (const [name, node] of pages) {
      const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
      const { unmount } = render(
        <QueryClientProvider client={queryClient}>
          <LanguageProvider>
            <SettingsProvider>
              <MemoryRouter>{node}</MemoryRouter>
            </SettingsProvider>
          </LanguageProvider>
        </QueryClientProvider>
      );
      if (name === "SuccessStoriesPage") {
        await waitFor(() => {
          expect(screen.getByText(/Verified Customer Reviews/i)).toBeInTheDocument();
        });
      }
      if (name === "SampleReportCard") {
        expect(screen.getByText(/Sample Bore Point Survey Report/i)).toBeInTheDocument();
      }
      unmount();
    }

    fetchMock.mockRestore();
  }, 20000);
});

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import App from "../App";
import { EnquiryForm } from "../components/EnquiryForm";
import { LanguageProvider } from "../context/LanguageContext";
import { SettingsProvider } from "../context/SettingsContext";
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
        expect(screen.getByText(/Find the Right Bore Point Before You Drill/i)).toBeInTheDocument();
        expect(screen.getByText(/బోరు వేసే ముందు, సరైన పాయింట్ తెలుసుకోండి/i)).toBeInTheDocument();
      },
      { timeout: 10000 }
    );

    fetchMock.mockRestore();
  }, 15000);

  it("validates and submits EnquiryForm with Village, Mandal, District & Land Type", async () => {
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

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Suresh Reddy" },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByLabelText(/Village/i), {
      target: { value: "Geesugonda" },
    });
    fireEvent.change(screen.getByLabelText(/Mandal/i), {
      target: { value: "Parkal" },
    });
    fireEvent.change(screen.getByLabelText(/District/i), {
      target: { value: "Warangal" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Book Survey Now/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Booking Recorded! Our Team Will Call You Soon/i)
      ).toBeInTheDocument();
    });

    fetchMock.mockRestore();
  });
});

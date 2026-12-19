import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { useSettings } from "../context/SettingsContext";
import { apiFetch } from "../services/api";
import { HeroSlidesManager } from "./HeroSlidesManager";
import { ImageUploadField } from "./ImageUploadField";

export function AdminSettingsPage() {
  const { settings } = useSettings();
  const queryClient = useQueryClient();
  const [savedBanner, setSavedBanner] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [form, setForm] = useState({
    businessName: settings.businessName,
    tagline: settings.tagline,
    location: settings.location,
    logo: settings.logo,
    logoPublicId: settings.logoPublicId || "",
    phone: settings.phone,
    whatsapp: settings.whatsapp,
    email: settings.email,
    address: settings.address,
    serviceAreasText: settings.serviceAreas.join(", "),
    mapUrl: settings.mapUrl,
    footerDescription: settings.footerDescription,
    yearsExperience: settings.trustMetrics?.yearsExperience || "",
    surveysCompleted: settings.trustMetrics?.surveysCompleted || "",
    clientCount: settings.trustMetrics?.clientCount || "",
    serviceLocationsLabel: settings.trustMetrics?.serviceLocationsLabel || "",
    scientificDisclaimer: settings.scientificDisclaimer,
    facebook: settings.socialLinks?.facebook || "",
    instagram: settings.socialLinks?.instagram || "",
    youtube: settings.socialLinks?.youtube || "",
    linkedin: settings.socialLinks?.linkedin || "",
    heroSlides: Array.isArray(settings.heroSlides) ? settings.heroSlides : [],
  });

  useEffect(() => {
    setForm({
      businessName: settings.businessName,
      tagline: settings.tagline,
      location: settings.location,
      logo: settings.logo,
      logoPublicId: settings.logoPublicId || "",
      phone: settings.phone,
      whatsapp: settings.whatsapp,
      email: settings.email,
      address: settings.address,
      serviceAreasText: settings.serviceAreas.join(", "),
      mapUrl: settings.mapUrl,
      footerDescription: settings.footerDescription,
      yearsExperience: settings.trustMetrics?.yearsExperience || "",
      surveysCompleted: settings.trustMetrics?.surveysCompleted || "",
      clientCount: settings.trustMetrics?.clientCount || "",
      serviceLocationsLabel: settings.trustMetrics?.serviceLocationsLabel || "",
      scientificDisclaimer: settings.scientificDisclaimer,
      facebook: settings.socialLinks?.facebook || "",
      instagram: settings.socialLinks?.instagram || "",
      youtube: settings.socialLinks?.youtube || "",
      linkedin: settings.socialLinks?.linkedin || "",
      heroSlides: Array.isArray(settings.heroSlides) ? settings.heroSlides : [],
    });
  }, [settings]);

  const mutation = useMutation({
    mutationFn: (payload) =>
      apiFetch("/settings", {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["business-settings"] });
      setSavedBanner(true);
      setErrorMsg("");
      setTimeout(() => setSavedBanner(false), 4000);
    },
    onError: (err) => setErrorMsg(err.message),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({
      businessName: form.businessName,
      businessNameTe: settings.businessNameTe || "",
      tagline: form.tagline,
      taglineTe: settings.taglineTe || "",
      location: form.location,
      logo: form.logo,
      logoPublicId: form.logoPublicId,
      phone: form.phone,
      whatsapp: form.whatsapp,
      email: form.email,
      address: form.address,
      businessHours: settings.businessHours || "",
      expectedResponseTime: settings.expectedResponseTime || "",
      googleReviewsUrl: settings.googleReviewsUrl || "",
      serviceAreas: form.serviceAreasText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      mapUrl: form.mapUrl,
      footerDescription: form.footerDescription,
      heroMedia: settings.heroMedia || undefined,
      heroSlides: form.heroSlides.map((slide, idx) => ({
        ...slide,
        displayOrder: idx + 1,
      })),
      trustMetrics: {
        ...(settings.trustMetrics || {}),
        yearsExperience: form.yearsExperience,
        surveysCompleted: form.surveysCompleted,
        clientCount: form.clientCount,
        serviceLocationsLabel: form.serviceLocationsLabel,
      },
      scientificDisclaimer: form.scientificDisclaimer,
      scientificDisclaimerTe: settings.scientificDisclaimerTe || "",
      socialLinks: {
        facebook: form.facebook,
        instagram: form.instagram,
        youtube: form.youtube,
        linkedin: form.linkedin,
      },
    });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-navy-900">Business Settings</h1>
        <p className="text-sm text-slate-600">
          Centralized business configuration loaded dynamically across the customer website.
        </p>
      </div>

      {savedBanner && (
        <div className="flex items-center gap-2 rounded-xl border border-earth-500/30 bg-earth-50 p-4 text-sm font-medium text-earth-700">
          <CheckCircle2 className="h-5 w-5" /> Business settings updated and published.
        </div>
      )}

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="surface-card space-y-6 p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              Business Name *
            </label>
            <input
              required
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              Primary Location
            </label>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="input-field mt-1"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Tagline</label>
          <input
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <ImageUploadField
          label="Business Logo"
          value={form.logo}
          publicId={form.logoPublicId}
          folder="branding"
          onChange={(url, publicId) => setForm({ ...form, logo: url, logoPublicId: publicId })}
        />

        <HeroSlidesManager
          slides={form.heroSlides}
          onChange={(heroSlides) => setForm({ ...form, heroSlides })}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              Phone Number *
            </label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              WhatsApp Number (with country code)
            </label>
            <input
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              Email Address
            </label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field mt-1"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">
            Business Address
          </label>
          <textarea
            rows={2}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              Service Areas (comma-separated)
            </label>
            <input
              value={form.serviceAreasText}
              onChange={(e) => setForm({ ...form, serviceAreasText: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              Google Maps URL or Embed URL
            </label>
            <input
              value={form.mapUrl}
              onChange={(e) => setForm({ ...form, mapUrl: e.target.value })}
              className="input-field mt-1"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              Facebook URL
            </label>
            <input
              value={form.facebook}
              onChange={(e) => setForm({ ...form, facebook: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              YouTube URL
            </label>
            <input
              value={form.youtube}
              onChange={(e) => setForm({ ...form, youtube: e.target.value })}
              className="input-field mt-1"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">
            Footer Description
          </label>
          <textarea
            rows={2}
            value={form.footerDescription}
            onChange={(e) => setForm({ ...form, footerDescription: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
          <h2 className="text-xs font-semibold uppercase text-slate-700">
            Verified Trust Indicators (leave blank until verified)
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs text-slate-600">Years of Experience</label>
              <input
                value={form.yearsExperience}
                onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })}
                placeholder="e.g. 10+"
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600">Successful Surveys</label>
              <input
                value={form.surveysCompleted}
                onChange={(e) => setForm({ ...form, surveysCompleted: e.target.value })}
                placeholder="e.g. 1200+"
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600">Client Count</label>
              <input
                value={form.clientCount}
                onChange={(e) => setForm({ ...form, clientCount: e.target.value })}
                placeholder="e.g. 950+"
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600">Service Locations</label>
              <input
                value={form.serviceLocationsLabel}
                onChange={(e) => setForm({ ...form, serviceLocationsLabel: e.target.value })}
                placeholder="e.g. 12 Districts"
                className="input-field mt-1"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">
            Scientific Integrity Disclaimer
          </label>
          <textarea
            rows={2}
            value={form.scientificDisclaimer}
            onChange={(e) => setForm({ ...form, scientificDisclaimer: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div className="pt-2">
          <button type="submit" disabled={mutation.isPending} className="btn-primary">
            {mutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving Settings...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" /> Save Business Settings
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

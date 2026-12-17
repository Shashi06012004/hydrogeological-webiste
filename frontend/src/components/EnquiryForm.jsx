import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { DISTRICTS } from "../data/districts";
import { apiFetch } from "../services/api";
import { buildSurveyWhatsAppMessage, buildWhatsAppUrl } from "../utils/contact";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Please enter a valid 10-digit mobile number"),
  village: z.string().trim().min(2, "Please enter village / area name"),
  mandal: z.string().trim().min(2, "Please enter mandal name"),
  district: z.string().trim().min(2, "Please enter district name"),
  landType: z.string().trim().min(2, "Please select land type"),
  landSize: z.string().trim().max(80).optional().default(""),
  preferredDate: z.string().trim().max(60).optional().default(""),
  mapPinUrl: z.string().trim().max(500).optional().default(""),
  service: z.string().trim().optional().default("Bore Point Survey"),
  preferredContact: z.enum(["Phone", "WhatsApp", "Email"]).optional().default("Phone"),
  message: z.string().trim().max(2000).optional().default(""),
});

export function EnquiryForm({ defaultService = "", defaultDistrict = "" }) {
  const { settings } = useSettings();
  const { t, landTypeLabel } = useLanguage();

  const { data: servicesRes } = useQuery({
    queryKey: ["public-services"],
    queryFn: () => apiFetch("/services"),
  });

  const services = servicesRes?.data || [];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      village: "",
      mandal: "",
      district: defaultDistrict || "",
      landType: "Farm",
      landSize: "",
      preferredDate: "",
      mapPinUrl: "",
      service: defaultService || "Farm Bore Point Survey",
      preferredContact: "Phone",
      message: "",
    },
  });

  useEffect(() => {
    if (defaultService) setValue("service", defaultService);
  }, [defaultService, setValue]);

  useEffect(() => {
    if (defaultDistrict) setValue("district", defaultDistrict);
  }, [defaultDistrict, setValue]);

  const mutation = useMutation({
    mutationFn: (values) =>
      apiFetch("/enquiries", {
        method: "POST",
        body: JSON.stringify({
          ...values,
          location: [values.village, values.mandal, values.district].filter(Boolean).join(", "),
        }),
      }),
    onSuccess: () => {
      reset({
        name: "",
        phone: "",
        village: "",
        mandal: "",
        district: defaultDistrict || "",
        landType: "Farm",
        landSize: "",
        preferredDate: "",
        mapPinUrl: "",
        service: defaultService || services[0]?.title || "Farm Bore Point Survey",
        preferredContact: "Phone",
        message: "",
      });
    },
  });

  const village = watch("village");
  const mandal = watch("mandal");
  const district = watch("district");
  const landType = watch("landType");

  const waHref = buildWhatsAppUrl(
    settings.whatsapp || settings.phone || "8125376626",
    buildSurveyWhatsAppMessage({ village, mandal, district, landType })
  );

  return (
    <div className="surface-card p-6 sm:p-8">
      <h3 className="text-xl font-semibold text-[#1A2421]">{t.booking.formTitle}</h3>
      <p className="mt-1.5 text-sm text-[#4F5B56]">{t.booking.subtitle}</p>

      {mutation.isSuccess && (
        <div
          role="status"
          className="mt-5 flex flex-col gap-3 rounded-lg border border-[#1A7F4B]/30 bg-[#EEF7F2] p-4 text-sm text-[#0F5C4D]"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1A7F4B]" />
            <div>
              <p className="font-semibold">{t.booking.successTitle}</p>
              <p className="mt-0.5 text-xs text-[#4F5B56]">{mutation.data?.message}</p>
            </div>
          </div>
          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp w-fit px-4 py-2 text-xs"
            >
              <MessageCircle className="h-4 w-4" />
              {t.booking.sendWhatsappBtn}
            </a>
          )}
        </div>
      )}

      {mutation.isError && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {mutation.error?.message || "Failed to submit enquiry. Please check your details."}
        </div>
      )}

      <form onSubmit={handleSubmit((values) => mutation.mutate(values))} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-name" className="block text-xs font-medium text-[#1A2421]">
              {t.booking.nameLabel}
            </label>
            <input
              id="enq-name"
              type="text"
              placeholder={t.booking.namePlaceholder}
              className="input-field mt-1.5"
              {...register("name")}
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="enq-phone" className="block text-xs font-medium text-[#1A2421]">
              {t.booking.phoneLabel}
            </label>
            <input
              id="enq-phone"
              type="tel"
              placeholder={t.booking.phonePlaceholder}
              className="input-field mt-1.5"
              {...register("phone")}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="enq-village" className="block text-xs font-medium text-[#1A2421]">
              {t.booking.villageLabel}
            </label>
            <input
              id="enq-village"
              type="text"
              placeholder={t.booking.villagePlaceholder}
              className="input-field mt-1.5"
              {...register("village")}
            />
            {errors.village && (
              <p className="mt-1 text-xs text-red-600">{errors.village.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="enq-mandal" className="block text-xs font-medium text-[#1A2421]">
              {t.booking.mandalLabel}
            </label>
            <input
              id="enq-mandal"
              type="text"
              placeholder={t.booking.mandalPlaceholder}
              className="input-field mt-1.5"
              {...register("mandal")}
            />
            {errors.mandal && (
              <p className="mt-1 text-xs text-red-600">{errors.mandal.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="enq-district" className="block text-xs font-medium text-[#1A2421]">
              {t.booking.districtLabel}
            </label>
            <input
              id="enq-district"
              type="text"
              list="tg-ap-districts"
              placeholder={t.booking.districtPlaceholder}
              className="input-field mt-1.5"
              {...register("district")}
            />
            <datalist id="tg-ap-districts">
              {DISTRICTS.map((d) => (
                <option key={d.slug} value={d.name} />
              ))}
            </datalist>
            {errors.district && (
              <p className="mt-1 text-xs text-red-600">{errors.district.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="enq-landType" className="block text-xs font-medium text-[#1A2421]">
              {t.booking.landTypeLabel}
            </label>
            <select id="enq-landType" className="input-field mt-1.5" {...register("landType")}>
              {t.booking.landTypes.map((type) => (
                <option key={type} value={type}>
                  {landTypeLabel(type)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="enq-landSize" className="block text-xs font-medium text-[#1A2421]">
              {t.booking.landSizeLabel}
            </label>
            <input
              id="enq-landSize"
              type="text"
              placeholder={t.booking.landSizePlaceholder}
              className="input-field mt-1.5"
              {...register("landSize")}
            />
          </div>

          <div>
            <label htmlFor="enq-date" className="block text-xs font-medium text-[#1A2421]">
              {t.booking.preferredDateLabel}
            </label>
            <input id="enq-date" type="date" className="input-field mt-1.5" {...register("preferredDate")} />
          </div>
        </div>

        <div>
          <label htmlFor="enq-mapPin" className="block text-xs font-medium text-[#1A2421]">
            {t.booking.mapPinLabel}
          </label>
          <input
            id="enq-mapPin"
            type="text"
            placeholder={t.booking.mapPinPlaceholder}
            className="input-field mt-1.5"
            {...register("mapPinUrl")}
          />
        </div>

        <div>
          <label htmlFor="enq-message" className="block text-xs font-medium text-[#1A2421]">
            {t.booking.messageLabel}
          </label>
          <textarea
            id="enq-message"
            rows={3}
            placeholder={t.booking.messagePlaceholder}
            className="input-field mt-1.5"
            {...register("message")}
          />
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={mutation.isPending}
            className="btn-primary flex-1 justify-center"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {t.booking.submittingBtn}
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                {t.booking.submitBtn}
              </>
            )}
          </button>

          {waHref && (
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-whatsapp justify-center">
              <MessageCircle className="h-4 w-4" />
              {t.booking.sendWhatsappBtn}
            </a>
          )}
        </div>
      </form>
    </div>
  );
}

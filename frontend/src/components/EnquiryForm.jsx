import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Loader2, MessageCircle, Phone, Send } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { DISTRICTS } from "../data/districts";
import { apiFetch } from "../services/api";
import {
  buildSurveyWhatsAppMessage,
  buildTelUrl,
  buildWhatsAppUrl,
  formatPhoneDisplay,
  isConfiguredValue,
} from "../utils/contact";

const SURVEY_REQUIREMENTS = ["Agricultural Land", "Residential", "Commercial", "Other"];

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter customer name"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{10,20}$/, "Please enter a valid mobile number (at least 10 digits)"),
  district: z.string().trim().min(2, "Please enter district name"),
  village: z.string().trim().min(2, "Please enter village or location name"),
  landType: z.enum(["Agricultural Land", "Residential", "Commercial", "Other"]),
  message: z.string().trim().max(2000).optional().default(""),
});

export function EnquiryForm({ defaultService = "", defaultDistrict = "" }) {
  const { settings } = useSettings();
  const { lang, t } = useLanguage();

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
      district: defaultDistrict || "",
      village: "",
      landType: "Agricultural Land",
      message: defaultService ? `Interested in: ${defaultService}` : "",
    },
  });

  useEffect(() => {
    if (defaultDistrict) setValue("district", defaultDistrict);
  }, [defaultDistrict, setValue]);

  const mutation = useMutation({
    mutationFn: (values) =>
      apiFetch("/enquiries", {
        method: "POST",
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          district: values.district,
          village: values.village,
          location: [values.village, values.district].filter(Boolean).join(", "),
          landType: values.landType,
          service: values.landType,
          preferredContact: "Phone",
          message: values.message,
        }),
      }),
    onSuccess: () => {
      reset({
        name: "",
        phone: "",
        district: defaultDistrict || "",
        village: "",
        landType: "Agricultural Land",
        message: "",
      });
    },
  });

  const village = watch("village");
  const district = watch("district");
  const landType = watch("landType");

  const primaryPhone = settings.phone || "8125376626";
  const telHref = buildTelUrl(primaryPhone);
  const waHref = buildWhatsAppUrl(
    settings.whatsapp || primaryPhone,
    buildSurveyWhatsAppMessage({ village, district, landType })
  );

  const requirementLabel = (type) => {
    if (lang !== "te") return type;
    const teMap = {
      "Agricultural Land": "వ్యవసాయ భూమి (Agricultural Land)",
      Residential: "ఇంటి స్థలం (Residential)",
      Commercial: "వాణిజ్య స్థలం (Commercial)",
      Other: "ఇతర అవసరం (Other)",
    };
    return teMap[type] || type;
  };

  return (
    <div className="glass-surface p-6 sm:p-8">
      <h3 className="text-xl font-semibold text-[#0A2128]">{t.booking.formTitle}</h3>
      <p className="mt-1.5 text-sm text-[#38535B]">{t.booking.subtitle}</p>

      {mutation.isSuccess && (
        <div
          role="status"
          className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#0B6E87]/25 bg-[#0B6E87]/10 p-4 text-sm text-[#06181F]"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6E87]" />
            <div>
              <p className="font-semibold">{t.booking.successTitle}</p>
              <p className="mt-0.5 text-xs text-[#38535B]">{mutation.data?.message}</p>
            </div>
          </div>
          {waHref && isConfiguredValue(settings.whatsapp || primaryPhone) && (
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
          className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {mutation.error?.message ||
            "Could not submit your request. Please check your details or call us directly."}
        </div>
      )}

      <form
        onSubmit={handleSubmit((values) => {
          if (mutation.isPending) return;
          mutation.mutate(values);
        })}
        className="mt-6 space-y-4"
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-name" className="block text-xs font-medium text-[#0A2128]">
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
            <label htmlFor="enq-phone" className="block text-xs font-medium text-[#0A2128]">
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-district" className="block text-xs font-medium text-[#0A2128]">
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

          <div>
            <label htmlFor="enq-village" className="block text-xs font-medium text-[#0A2128]">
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
        </div>

        <div>
          <label htmlFor="enq-landType" className="block text-xs font-medium text-[#0A2128]">
            {t.booking.landTypeLabel}
          </label>
          <select id="enq-landType" className="input-field mt-1.5" {...register("landType")}>
            {SURVEY_REQUIREMENTS.map((type) => (
              <option key={type} value={type}>
                {requirementLabel(type)}
              </option>
            ))}
          </select>
          {errors.landType && (
            <p className="mt-1 text-xs text-red-600">{errors.landType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="enq-message" className="block text-xs font-medium text-[#0A2128]">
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

          {telHref && isConfiguredValue(primaryPhone) && (
            <a href={telHref} className="btn-call justify-center text-xs sm:text-sm">
              <Phone className="h-4 w-4" />
              {t.nav.callNow}: {formatPhoneDisplay(primaryPhone)}
            </a>
          )}
        </div>
      </form>
    </div>
  );
}

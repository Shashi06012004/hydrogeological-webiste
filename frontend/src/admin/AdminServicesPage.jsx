import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit3, Eye, EyeOff, Loader2, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { apiFetch, resolveMediaUrl } from "../services/api";
import { ImageUploadField } from "./ImageUploadField";

const EMPTY_FORM = {
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  whatItInvolves: "",
  whoNeedsItText: "",
  whyUseful: "",
  benefitsText: "",
  image: "",
  imagePublicId: "",
  seoTitle: "",
  seoDescription: "",
  status: "published",
  displayOrder: 0,
};

export function AdminServicesPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errorMsg, setErrorMsg] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-services"],
    queryFn: () => apiFetch("/services/admin/all"),
  });

  const saveMutation = useMutation({
    mutationFn: (payload) => {
      if (form.id) {
        return apiFetch(`/services/${form.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      }
      return apiFetch("/services", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-services"] });
      queryClient.invalidateQueries({ queryKey: ["public-services"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      setModalOpen(false);
    },
    onError: (err) => setErrorMsg(err.message),
  });

  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, status }) =>
      apiFetch(`/services/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-services"] });
      queryClient.invalidateQueries({ queryKey: ["public-services"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/services/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-services"] });
      queryClient.invalidateQueries({ queryKey: ["public-services"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
    },
  });

  const openCreate = () => {
    setErrorMsg("");
    setForm({ ...EMPTY_FORM, displayOrder: (data?.data?.length || 0) + 1 });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setErrorMsg("");
    setForm({
      id: item._id,
      title: item.title,
      slug: item.slug,
      shortDescription: item.shortDescription,
      description: item.description,
      whatItInvolves: item.whatItInvolves || "",
      whoNeedsItText: (item.whoNeedsIt || []).join("\n"),
      whyUseful: item.whyUseful || "",
      benefitsText: (item.benefits || []).join("\n"),
      image: item.image || "",
      imagePublicId: item.imagePublicId || "",
      seoTitle: item.seoTitle || "",
      seoDescription: item.seoDescription || "",
      status: item.status,
      displayOrder: item.displayOrder,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    saveMutation.mutate({
      title: form.title,
      ...(form.slug.trim() ? { slug: form.slug.trim() } : {}),
      shortDescription: form.shortDescription,
      description: form.description,
      whatItInvolves: form.whatItInvolves,
      whoNeedsIt: form.whoNeedsItText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      whyUseful: form.whyUseful,
      benefits: form.benefitsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      image: form.image,
      imagePublicId: form.imagePublicId,
      seoTitle: form.seoTitle,
      seoDescription: form.seoDescription,
      status: form.status,
      displayOrder: Number(form.displayOrder) || 0,
    });
  };

  const services = data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">Service Management</h1>
          <p className="text-sm text-slate-600">
            Create, edit, reorder, and publish groundwater surveying services.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Service
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-slate-500">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading services...
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service._id} className="surface-card flex flex-col overflow-hidden">
              <div className="relative aspect-[16/9] bg-navy-900">
                <img
                  src={resolveMediaUrl(service.image) || "/placeholders/service-water-detection.svg"}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                    service.status === "published"
                      ? "bg-earth-600 text-white"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  {service.status}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Order: {service.displayOrder}</span>
                  <span>/{service.slug}</span>
                </div>
                <h2 className="mt-1.5 font-display text-base font-bold text-navy-900">
                  {service.title}
                </h2>
                <p className="mt-1.5 flex-1 text-xs text-slate-600 line-clamp-2">
                  {service.shortDescription}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      toggleStatusMutation.mutate({
                        id: service._id,
                        status: service.status === "published" ? "draft" : "published",
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-water-600"
                  >
                    {service.status === "published" ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Unpublish
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Publish
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(service)}
                      className="rounded-lg border border-slate-200 p-1.5 text-navy-900 hover:bg-water-50"
                      aria-label={`Edit ${service.title}`}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete service "${service.title}"?`)) {
                          deleteMutation.mutate(service._id);
                        }
                      }}
                      className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      aria-label={`Delete ${service.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-display text-lg font-bold text-navy-900">
                {form.id ? "Edit Service" : "Add New Service"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-700">{errorMsg}</div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Service Title *
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    URL Slug (auto if blank)
                  </label>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Short Description *
                </label>
                <input
                  required
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  className="input-field mt-1"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Full Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field mt-1"
                />
              </div>

              <ImageUploadField
                label="Service Image"
                value={form.image}
                publicId={form.imagePublicId}
                folder="services"
                onChange={(url, publicId) => setForm({ ...form, image: url, imagePublicId: publicId })}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    What the Survey Involves
                  </label>
                  <textarea
                    rows={3}
                    value={form.whatItInvolves}
                    onChange={(e) => setForm({ ...form, whatItInvolves: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Why It Is Useful
                  </label>
                  <textarea
                    rows={3}
                    value={form.whyUseful}
                    onChange={(e) => setForm({ ...form, whyUseful: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Who Needs This (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={form.whoNeedsItText}
                    onChange={(e) => setForm({ ...form, whoNeedsItText: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Benefits (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={form.benefitsText}
                    onChange={(e) => setForm({ ...form, benefitsText: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    SEO Title
                  </label>
                  <input
                    value={form.seoTitle}
                    onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    SEO Meta Description
                  </label>
                  <input
                    value={form.seoDescription}
                    onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="input-field mt-1"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.displayOrder}
                    onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
                    className="input-field mt-1"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary py-2 px-4 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveMutation.isPending}
                  className="btn-primary py-2 px-5 text-xs"
                >
                  {saveMutation.isPending ? "Saving..." : "Save Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

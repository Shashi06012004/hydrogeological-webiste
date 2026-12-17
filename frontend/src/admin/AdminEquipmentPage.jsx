import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit3, Eye, EyeOff, Loader2, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { apiFetch, resolveMediaUrl } from "../services/api";
import { ImageUploadField } from "./ImageUploadField";

const EMPTY_FORM = {
  name: "",
  slug: "",
  subtitle: "",
  description: "",
  roleInAssessment: "",
  image: "",
  imagePublicId: "",
  specifications: [{ label: "", value: "" }],
  capabilitiesText: "",
  status: "published",
  displayOrder: 0,
};

export function AdminEquipmentPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errorMsg, setErrorMsg] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-equipment"],
    queryFn: () => apiFetch("/equipment/admin/all"),
  });

  const saveMutation = useMutation({
    mutationFn: (payload) => {
      if (form.id) {
        return apiFetch(`/equipment/${form.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      }
      return apiFetch("/equipment", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-equipment"] });
      queryClient.invalidateQueries({ queryKey: ["public-equipment"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      setModalOpen(false);
    },
    onError: (err) => setErrorMsg(err.message),
  });

  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, status }) =>
      apiFetch(`/equipment/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-equipment"] });
      queryClient.invalidateQueries({ queryKey: ["public-equipment"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/equipment/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-equipment"] });
      queryClient.invalidateQueries({ queryKey: ["public-equipment"] });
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
      name: item.name,
      slug: item.slug,
      subtitle: item.subtitle || "",
      description: item.description,
      roleInAssessment: item.roleInAssessment || "",
      image: item.image || "",
      imagePublicId: item.imagePublicId || "",
      specifications:
        item.specifications?.length > 0 ? item.specifications : [{ label: "", value: "" }],
      capabilitiesText: (item.capabilities || []).join("\n"),
      status: item.status,
      displayOrder: item.displayOrder,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    saveMutation.mutate({
      name: form.name,
      ...(form.slug.trim() ? { slug: form.slug.trim() } : {}),
      subtitle: form.subtitle,
      description: form.description,
      roleInAssessment: form.roleInAssessment,
      image: form.image,
      imagePublicId: form.imagePublicId,
      specifications: form.specifications.filter((s) => s.label.trim() && s.value.trim()),
      capabilities: form.capabilitiesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      status: form.status,
      displayOrder: Number(form.displayOrder) || 0,
    });
  };

  const items = data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">Equipment Management</h1>
          <p className="text-sm text-slate-600">
            Manage surveying instruments, photographs, and administrator-verified specifications.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Equipment
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-slate-500">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading equipment...
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div key={item._id} className="surface-card flex flex-col sm:flex-row overflow-hidden">
              <div className="sm:w-44 bg-slate-100 shrink-0">
                <img
                  src={resolveMediaUrl(item.image) || "/placeholders/equipment-admt-ax500.svg"}
                  alt={item.name}
                  className="h-44 sm:h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                      item.status === "published"
                        ? "bg-earth-100 text-earth-700"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {item.status}
                  </span>
                  <span className="text-xs text-slate-500">Order: {item.displayOrder}</span>
                </div>
                <h2 className="mt-2 font-display text-lg font-bold text-navy-900">{item.name}</h2>
                <p className="mt-1 flex-1 text-xs text-slate-600 line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      toggleStatusMutation.mutate({
                        id: item._id,
                        status: item.status === "published" ? "draft" : "published",
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-water-600"
                  >
                    {item.status === "published" ? (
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
                      onClick={() => openEdit(item)}
                      className="rounded-lg border border-slate-200 p-1.5 text-navy-900 hover:bg-water-50"
                      aria-label={`Edit ${item.name}`}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete equipment "${item.name}"?`)) {
                          deleteMutation.mutate(item._id);
                        }
                      }}
                      className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      aria-label={`Delete ${item.name}`}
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
                {form.id ? "Edit Equipment" : "Add Equipment"}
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
                    Equipment Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Subtitle / Category
                  </label>
                  <input
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Introduction / Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field mt-1"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Role in Groundwater Assessment
                </label>
                <textarea
                  rows={2}
                  value={form.roleInAssessment}
                  onChange={(e) => setForm({ ...form, roleInAssessment: e.target.value })}
                  className="input-field mt-1"
                />
              </div>

              <ImageUploadField
                label="Equipment Photograph"
                value={form.image}
                publicId={form.imagePublicId}
                folder="equipment"
                onChange={(url, publicId) => setForm({ ...form, image: url, imagePublicId: publicId })}
              />

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Verified Technical Specifications
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        specifications: [...form.specifications, { label: "", value: "" }],
                      })
                    }
                    className="text-xs font-semibold text-water-600 hover:underline"
                  >
                    + Add Spec Row
                  </button>
                </div>
                <div className="mt-2 space-y-2">
                  {form.specifications.map((spec, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        placeholder="Label (e.g., Operating Principle)"
                        value={spec.label}
                        onChange={(e) => {
                          const next = [...form.specifications];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setForm({ ...form, specifications: next });
                        }}
                        className="input-field"
                      />
                      <input
                        placeholder="Verified Value"
                        value={spec.value}
                        onChange={(e) => {
                          const next = [...form.specifications];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setForm({ ...form, specifications: next });
                        }}
                        className="input-field"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            specifications: form.specifications.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded-lg border border-red-200 px-2.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Capabilities (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.capabilitiesText}
                  onChange={(e) => setForm({ ...form, capabilitiesText: e.target.value })}
                  className="input-field mt-1"
                />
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
                  {saveMutation.isPending ? "Saving..." : "Save Equipment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit3, Eye, EyeOff, Loader2, Plus, ShieldCheck, Trash2, X } from "lucide-react";
import { useState } from "react";
import { apiFetch, resolveMediaUrl } from "../services/api";
import { ImageUploadField } from "./ImageUploadField";

const PROJECT_CATEGORIES = [
  "Agricultural Surveys",
  "Residential Surveys",
  "Industrial Surveys",
  "Field Surveys",
  "Completed Projects",
];

const EMPTY_PROJECT = {
  title: "",
  slug: "",
  category: "Field Surveys",
  description: "",
  location: "",
  equipmentUsedText: "",
  imageUrl: "",
  imagePublicId: "",
  imageCaption: "",
  isVerified: false,
  status: "draft",
};

export function AdminProjectsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [errorMsg, setErrorMsg] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: () => apiFetch("/projects/admin/all"),
  });

  const saveMutation = useMutation({
    mutationFn: (payload) => {
      if (form.id) {
        return apiFetch(`/projects/${form.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      }
      return apiFetch("/projects", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      queryClient.invalidateQueries({ queryKey: ["public-projects"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      setModalOpen(false);
    },
    onError: (err) => setErrorMsg(err.message),
  });

  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, status }) =>
      apiFetch(`/projects/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      queryClient.invalidateQueries({ queryKey: ["public-projects"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/projects/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      queryClient.invalidateQueries({ queryKey: ["public-projects"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
    },
  });

  const openCreate = () => {
    setErrorMsg("");
    setForm(EMPTY_PROJECT);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setErrorMsg("");
    setForm({
      id: p._id,
      title: p.title,
      slug: p.slug,
      category: p.category,
      description: p.description,
      location: p.location || "",
      equipmentUsedText: (p.equipmentUsed || []).join(", "),
      imageUrl: p.images?.[0]?.url || "",
      imagePublicId: p.images?.[0]?.publicId || "",
      imageCaption: p.images?.[0]?.caption || "",
      isVerified: p.isVerified,
      status: p.status,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (form.status === "published" && !form.isVerified) {
      setErrorMsg("Please verify project details before publishing publicly.");
      return;
    }

    saveMutation.mutate({
      title: form.title,
      ...(form.slug.trim() ? { slug: form.slug.trim() } : {}),
      category: form.category,
      description: form.description,
      location: form.isVerified ? form.location : "",
      equipmentUsed: form.equipmentUsedText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      images: form.imageUrl.trim()
        ? [
            {
              url: form.imageUrl.trim(),
              publicId: form.imagePublicId,
              caption: form.imageCaption,
            },
          ]
        : [],
      isVerified: form.isVerified,
      status: form.status,
    });
  };

  const projects = data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">Project Management</h1>
          <p className="text-sm text-slate-600">
            Create and manage verified fieldwork projects. Unverified entries remain in draft.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Project
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-slate-500">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading projects...
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p._id} className="surface-card overflow-hidden flex flex-col">
              <div className="relative aspect-[16/9] bg-navy-900">
                <img
                  src={
                    resolveMediaUrl(p.images?.[0]?.url) || "/placeholders/gallery-field-survey.svg"
                  }
                  alt={p.title}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                    p.status === "published"
                      ? "bg-earth-600 text-white"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-water-600 uppercase">{p.category}</span>
                  {p.isVerified && (
                    <span className="inline-flex items-center gap-1 text-earth-700 font-semibold">
                      <ShieldCheck className="h-3.5 w-3.5" /> Verified
                    </span>
                  )}
                </div>
                <h2 className="mt-1.5 font-display text-base font-bold text-navy-900">
                  {p.title}
                </h2>
                <p className="mt-1.5 flex-1 text-xs text-slate-600 line-clamp-2">
                  {p.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (p.status === "draft" && !p.isVerified) {
                        window.alert("Open Edit and mark the project as Verified before publishing.");
                        return;
                      }
                      toggleStatusMutation.mutate({
                        id: p._id,
                        status: p.status === "published" ? "draft" : "published",
                      });
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-water-600"
                  >
                    {p.status === "published" ? (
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
                      onClick={() => openEdit(p)}
                      className="rounded-lg border border-slate-200 p-1.5 text-navy-900 hover:bg-water-50"
                      aria-label={`Edit ${p.title}`}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete project "${p.title}"?`)) {
                          deleteMutation.mutate(p._id);
                        }
                      }}
                      className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      aria-label={`Delete ${p.title}`}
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
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-display text-lg font-bold text-navy-900">
                {form.id ? "Edit Project" : "Add Project"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-700">{errorMsg}</div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Project Title *
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="input-field mt-1"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="input-field mt-1"
                  >
                    {PROJECT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Verified Location
                  </label>
                  <input
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="Only shown when verified"
                    className="input-field mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Description *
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
                  Equipment Used (comma-separated)
                </label>
                <input
                  value={form.equipmentUsedText}
                  onChange={(e) => setForm({ ...form, equipmentUsedText: e.target.value })}
                  placeholder="ADMT AX500, PQWT S500"
                  className="input-field mt-1"
                />
              </div>

              <ImageUploadField
                label="Primary Project Photograph"
                value={form.imageUrl}
                publicId={form.imagePublicId}
                folder="projects"
                onChange={(url, publicId) =>
                  setForm({ ...form, imageUrl: url, imagePublicId: publicId })
                }
              />

              <label className="flex items-center gap-2 text-xs font-medium text-navy-900">
                <input
                  type="checkbox"
                  checked={form.isVerified}
                  onChange={(e) => setForm({ ...form, isVerified: e.target.checked })}
                />
                Confirm project location, images, and fieldwork details are verified
              </label>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Publish Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="input-field mt-1"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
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
                  {saveMutation.isPending ? "Saving..." : "Save Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

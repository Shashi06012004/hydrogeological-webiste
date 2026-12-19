import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit3, Eye, EyeOff, Loader2, Trash2, Upload, X } from "lucide-react";
import { useState } from "react";
import { apiFetch, resolveMediaUrl } from "../services/api";

const CATEGORIES = [
  "Field Survey Activities",
  "Agricultural Land",
  "Survey Instruments",
  "Team / Professionals",
  "Completed Fieldwork",
  "Farm",
  "House",
  "Real Estate",
  "Success Water",
  "Instruments",
  "Equipment",
  "Field Surveys",
  "Agricultural Surveys",
  "Residential Surveys",
  "Industrial Surveys",
  "Completed Projects",
];

const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

export function AdminGalleryPage() {
  const queryClient = useQueryClient();
  const [uploadCategory, setUploadCategory] = useState("Field Survey Activities");
  const [uploadCaption, setUploadCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [editing, setEditing] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-gallery"],
    queryFn: () => apiFetch("/gallery/admin/all"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) =>
      apiFetch(`/gallery/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-gallery"] });
      queryClient.invalidateQueries({ queryKey: ["public-gallery"] });
      queryClient.invalidateQueries({ queryKey: ["public-gallery-preview"] });
      setEditing(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/gallery/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-gallery"] });
      queryClient.invalidateQueries({ queryKey: ["public-gallery"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
    },
  });

  const handleMultiUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploadError("");
    for (const f of files) {
      if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(f.type)) {
        setUploadError("Only JPEG, PNG, and WebP images are permitted.");
        return;
      }
      if (f.size > 5 * 1024 * 1024) {
        setUploadError(`File ${f.name} exceeds 5 MB limit.`);
        return;
      }
    }

    const formData = new FormData();
    files.forEach((f) => formData.append("images", f));
    formData.append("folder", "gallery");

    setUploading(true);
    try {
      const token = localStorage.getItem("gw_admin_token");
      const res = await fetch(`${API_BASE}/upload/multiple`, {
        method: "POST",
        credentials: "include",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.message || "Upload failed");

      const uploadedList = payload.data;
      await Promise.all(
        uploadedList.map((up, index) =>
          apiFetch("/gallery", {
            method: "POST",
            body: JSON.stringify({
              title: files[index]?.name.replace(/\.[^.]+$/, "") || "Field Photograph",
              imageUrl: up.url,
              publicId: up.publicId,
              category: uploadCategory,
              caption: uploadCaption,
              isPlaceholder: false,
              status: "published",
              displayOrder: (data?.data?.length || 0) + index + 1,
            }),
          })
        )
      );

      setUploadCaption("");
      queryClient.invalidateQueries({ queryKey: ["admin-gallery"] });
      queryClient.invalidateQueries({ queryKey: ["public-gallery"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const items = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-navy-900">Gallery Management</h1>
        <p className="text-sm text-slate-600">
          Upload multiple verified fieldwork or equipment images, assign categories, and manage
          captions.
        </p>
      </div>

      <div className="surface-card p-6">
        <h2 className="font-display text-base font-bold text-navy-900">Upload New Images</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              Category
            </label>
            <select
              value={uploadCategory}
              onChange={(e) => setUploadCategory(e.target.value)}
              className="input-field mt-1"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase text-slate-700">
              Default Caption (optional)
            </label>
            <input
              value={uploadCaption}
              onChange={(e) => setUploadCaption(e.target.value)}
              placeholder="e.g., Field survey line inspection"
              className="input-field mt-1"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="btn-primary cursor-pointer">
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Uploading Images...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" /> Select &amp; Upload Multiple Images
              </>
            )}
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={handleMultiUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
          <span className="text-xs text-slate-500">JPEG, PNG, WebP up to 5 MB each.</span>
        </div>

        {uploadError && <p className="mt-3 text-xs text-red-600">{uploadError}</p>}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-slate-500">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading gallery...
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item._id} className="surface-card overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] bg-navy-900">
                <img
                  src={resolveMediaUrl(item.imageUrl)}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                    item.status === "published"
                      ? "bg-earth-600 text-white"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  {item.status}
                </span>
                {item.isPlaceholder && (
                  <span className="absolute left-3 top-3 rounded bg-navy-950/85 px-2 py-0.5 text-[10px] font-bold uppercase text-aqua-300">
                    Placeholder
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold text-water-600 uppercase">
                  <span>{item.category}</span>
                  <span className="text-slate-400">#{item.displayOrder}</span>
                </div>
                <h3 className="mt-1 font-display text-sm font-bold text-navy-900">{item.title}</h3>
                <p className="mt-1 flex-1 text-xs text-slate-600">{item.caption || "No caption"}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      updateMutation.mutate({
                        id: item._id,
                        payload: {
                          status: item.status === "published" ? "draft" : "published",
                        },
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
                      onClick={() => setEditing(item)}
                      className="rounded-lg border border-slate-200 p-1.5 text-navy-900 hover:bg-water-50"
                      aria-label={`Edit ${item.title}`}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete "${item.title}"?`)) {
                          deleteMutation.mutate(item._id);
                        }
                      }}
                      className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      aria-label={`Delete ${item.title}`}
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

      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-lg font-bold text-navy-900">Edit Gallery Item</h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">Title</label>
                <input
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="input-field mt-1"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Category
                </label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="input-field mt-1"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Caption
                </label>
                <textarea
                  rows={2}
                  value={editing.caption}
                  onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
                  className="input-field mt-1"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Display Order
                </label>
                <input
                  type="number"
                  min={0}
                  value={editing.displayOrder}
                  onChange={(e) =>
                    setEditing({ ...editing, displayOrder: Number(e.target.value) })
                  }
                  className="input-field mt-1"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={editing.isPlaceholder}
                  onChange={(e) => setEditing({ ...editing, isPlaceholder: e.target.checked })}
                />
                Mark as temporary placeholder image
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="btn-secondary py-2 px-4 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateMutation.mutate({
                      id: editing._id,
                      payload: {
                        title: editing.title,
                        category: editing.category,
                        caption: editing.caption,
                        displayOrder: editing.displayOrder,
                        isPlaceholder: editing.isPlaceholder,
                      },
                    })
                  }
                  className="btn-primary py-2 px-4 text-xs"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

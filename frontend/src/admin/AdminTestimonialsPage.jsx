import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit3, Eye, EyeOff, Loader2, Plus, ShieldCheck, Trash2, X } from "lucide-react";
import { useState } from "react";
import { apiFetch } from "../services/api";

const EMPTY_FORM = {
  authorName: "",
  location: "",
  propertyType: "Agricultural Land",
  quote: "",
  isVerified: false,
  status: "draft",
  displayOrder: 0,
};

export function AdminTestimonialsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errorMsg, setErrorMsg] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-testimonials"],
    queryFn: () => apiFetch("/testimonials/admin/all"),
  });

  const saveMutation = useMutation({
    mutationFn: (payload) => {
      if (form.id) {
        return apiFetch(`/testimonials/${form.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      }
      return apiFetch("/testimonials", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-testimonials"] });
      queryClient.invalidateQueries({ queryKey: ["public-testimonials"] });
      setModalOpen(false);
    },
    onError: (err) => setErrorMsg(err.message),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, status }) =>
      apiFetch(`/testimonials/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-testimonials"] });
      queryClient.invalidateQueries({ queryKey: ["public-testimonials"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/testimonials/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-testimonials"] });
      queryClient.invalidateQueries({ queryKey: ["public-testimonials"] });
    },
  });

  const items = data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-medium text-[#1F2937]">
            Verified testimonials
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Only testimonials marked as verified and published appear on the public website.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setErrorMsg("");
            setForm({ ...EMPTY_FORM, displayOrder: items.length + 1 });
            setModalOpen(true);
          }}
          className="btn-primary h-9 px-4 text-xs"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} /> Add testimonial
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-slate-500">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading testimonials...
        </div>
      ) : items.length === 0 ? (
        <div className="surface-card p-10 text-center text-sm text-slate-500">
          No testimonials added yet. Click &ldquo;Add testimonial&rdquo; to record verified client
          feedback.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div key={item._id} className="surface-card flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0A6EBD]">{item.propertyType}</span>
                  <div className="flex items-center gap-2">
                    {item.isVerified && (
                      <span className="inline-flex items-center gap-1 text-[#007D4F] font-medium">
                        <ShieldCheck className="h-3.5 w-3.5" /> Verified
                      </span>
                    )}
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700">
                      {item.status}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#1F2937]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="mt-3 text-xs font-medium text-slate-600">
                  {item.authorName}
                  {item.location ? ` • ${item.location}` : ""}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    if (item.status === "draft" && !item.isVerified) {
                      window.alert("Edit and verify this testimonial before publishing.");
                      return;
                    }
                    toggleMutation.mutate({
                      id: item._id,
                      status: item.status === "published" ? "draft" : "published",
                    });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0A6EBD]"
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
                    onClick={() => {
                      setErrorMsg("");
                      setForm({
                        id: item._id,
                        authorName: item.authorName,
                        location: item.location || "",
                        propertyType: item.propertyType || "Property Owner",
                        quote: item.quote,
                        isVerified: item.isVerified,
                        status: item.status,
                        displayOrder: item.displayOrder,
                      });
                      setModalOpen(true);
                    }}
                    className="rounded-lg border border-slate-200 p-1.5 text-[#1F2937] hover:bg-slate-50"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete testimonial from "${item.authorName}"?`)) {
                        deleteMutation.mutate(item._id);
                      }
                    }}
                    className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-lg font-medium text-[#1F2937]">
                {form.id ? "Edit testimonial" : "Add verified testimonial"}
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

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (form.status === "published" && !form.isVerified) {
                  setErrorMsg("Verify client feedback before publishing.");
                  return;
                }
                saveMutation.mutate({
                  authorName: form.authorName,
                  location: form.location,
                  propertyType: form.propertyType,
                  quote: form.quote,
                  isVerified: form.isVerified,
                  status: form.status,
                  displayOrder: Number(form.displayOrder) || 0,
                });
              }}
              className="mt-4 space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">Client Name *</label>
                  <input
                    required
                    value={form.authorName}
                    onChange={(e) => setForm({ ...form, authorName: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">Location</label>
                  <input
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">Property Type</label>
                <input
                  value={form.propertyType}
                  onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                  className="input-field mt-1"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">Feedback Quote *</label>
                <textarea
                  required
                  rows={3}
                  value={form.quote}
                  onChange={(e) => setForm({ ...form, quote: e.target.value })}
                  className="input-field mt-1"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-[#1F2937]">
                <input
                  type="checkbox"
                  checked={form.isVerified}
                  onChange={(e) => setForm({ ...form, isVerified: e.target.checked })}
                />
                Confirm this feedback is from a verified customer
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="input-field mt-1"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">Order</label>
                  <input
                    type="number"
                    min={0}
                    value={form.displayOrder}
                    onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
                    className="input-field mt-1"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary h-9 px-4 text-xs"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saveMutation.isPending} className="btn-primary h-9 px-4 text-xs">
                  {saveMutation.isPending ? "Saving..." : "Save Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

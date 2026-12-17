import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit3, Eye, EyeOff, Loader2, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { apiFetch } from "../services/api";

const EMPTY_FAQ = {
  question: "",
  answer: "",
  category: "General",
  status: "published",
  displayOrder: 0,
};

export function AdminFaqsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FAQ);
  const [errorMsg, setErrorMsg] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-faqs"],
    queryFn: () => apiFetch("/faqs/admin/all"),
  });

  const saveMutation = useMutation({
    mutationFn: (payload) => {
      if (form.id) {
        return apiFetch(`/faqs/${form.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      }
      return apiFetch("/faqs", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-faqs"] });
      queryClient.invalidateQueries({ queryKey: ["public-faqs"] });
      setModalOpen(false);
    },
    onError: (err) => setErrorMsg(err.message),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, status }) =>
      apiFetch(`/faqs/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-faqs"] });
      queryClient.invalidateQueries({ queryKey: ["public-faqs"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/faqs/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-faqs"] });
      queryClient.invalidateQueries({ queryKey: ["public-faqs"] });
    },
  });

  const faqs = data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">FAQ Management</h1>
          <p className="text-sm text-slate-600">
            Add, edit, reorder, and publish customer frequently asked questions.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setErrorMsg("");
            setForm({ ...EMPTY_FAQ, displayOrder: faqs.length + 1 });
            setModalOpen(true);
          }}
          className="btn-primary"
        >
          <Plus className="h-4 w-4" /> Add FAQ
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-slate-500">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading FAQs...
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq._id}
              className="surface-card p-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-slate-400">#{faq.displayOrder}</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-navy-800">
                    {faq.category}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase ${
                      faq.status === "published"
                        ? "bg-earth-100 text-earth-700"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {faq.status}
                  </span>
                </div>
                <h2 className="font-display text-base font-bold text-navy-900">{faq.question}</h2>
                <p className="text-sm text-slate-600">{faq.answer}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    toggleMutation.mutate({
                      id: faq._id,
                      status: faq.status === "published" ? "draft" : "published",
                    })
                  }
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:text-water-600"
                  title={faq.status === "published" ? "Unpublish" : "Publish"}
                >
                  {faq.status === "published" ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg("");
                    setForm({
                      id: faq._id,
                      question: faq.question,
                      answer: faq.answer,
                      category: faq.category,
                      status: faq.status,
                      displayOrder: faq.displayOrder,
                    });
                    setModalOpen(true);
                  }}
                  className="rounded-lg border border-slate-200 p-2 text-navy-900 hover:bg-water-50"
                  aria-label={`Edit ${faq.question}`}
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Delete FAQ "${faq.question}"?`)) {
                      deleteMutation.mutate(faq._id);
                    }
                  }}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                  aria-label={`Delete ${faq.question}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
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
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-lg font-bold text-navy-900">
                {form.id ? "Edit FAQ" : "Add FAQ"}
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
                saveMutation.mutate({
                  question: form.question,
                  answer: form.answer,
                  category: form.category,
                  status: form.status,
                  displayOrder: Number(form.displayOrder) || 0,
                });
              }}
              className="mt-4 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Question *
                </label>
                <input
                  required
                  value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  className="input-field mt-1"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Answer *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.answer}
                  onChange={(e) => setForm({ ...form, answer: e.target.value })}
                  className="input-field mt-1"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700">
                    Category
                  </label>
                  <input
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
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
                    Order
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

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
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
                  className="btn-primary py-2 px-4 text-xs"
                >
                  {saveMutation.isPending ? "Saving..." : "Save FAQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

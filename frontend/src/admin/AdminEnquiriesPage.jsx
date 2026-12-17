import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, Loader2, MessageCircle, Phone, Search, Trash2, X } from "lucide-react";
import { useState } from "react";
import { apiFetch } from "../services/api";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/contact";

const STATUSES = ["New", "Contacted", "Follow-up", "Converted", "Closed"];

const STATUS_BADGE = {
  New: "bg-water-100 text-water-700",
  Contacted: "bg-cyan-100 text-cyan-800",
  "Follow-up": "bg-amber-100 text-amber-800",
  Converted: "bg-earth-100 text-earth-700",
  Closed: "bg-slate-200 text-slate-700",
};

export function AdminEnquiriesPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selected, setSelected] = useState(null);
  const [editStatus, setEditStatus] = useState("New");
  const [editNotes, setEditNotes] = useState("");

  const queryParams = new URLSearchParams();
  if (search.trim()) queryParams.set("search", search.trim());
  if (statusFilter !== "All") queryParams.set("status", statusFilter);
  if (fromDate) queryParams.set("from", fromDate);
  if (toDate) queryParams.set("to", toDate);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-enquiries", search, statusFilter, fromDate, toDate],
    queryFn: () => apiFetch(`/enquiries?${queryParams.toString()}`),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status, adminNotes }) =>
      apiFetch(`/enquiries/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status, adminNotes }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      setSelected(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/enquiries/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      setSelected(null);
    },
  });

  const openModal = (enq) => {
    setSelected(enq);
    setEditStatus(enq.status);
    setEditNotes(enq.adminNotes || "");
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete enquiry from "${name}"? This cannot be undone.`)) {
      deleteMutation.mutate(id);
    }
  };

  const enquiries = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-navy-900">Enquiry Management</h1>
        <p className="text-sm text-slate-600">
          Review, filter, contact, and track customer survey enquiries.
        </p>
      </div>

      <div className="surface-card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, location, service..."
            className="input-field pl-9"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field"
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="input-field"
          aria-label="From date"
        />

        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="input-field"
          aria-label="To date"
        />
      </div>

      <div className="surface-card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-16 text-slate-500">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No enquiries match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Location &amp; Land</th>
                  <th className="px-5 py-3">Requested Service</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enquiries.map((enq) => {
                  const tel = buildTelUrl(enq.phone);
                  const wa = buildWhatsAppUrl(
                    enq.phone,
                    `Hello ${enq.name}, following up on your groundwater survey enquiry for ${enq.location}.`
                  );
                  return (
                    <tr key={enq._id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-navy-900">{enq.name}</p>
                        <p className="text-xs text-slate-500">{enq.phone}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-slate-800">{enq.location}</p>
                        <p className="text-xs text-slate-500">{enq.landType}</p>
                      </td>
                      <td className="px-5 py-3.5 text-slate-700">{enq.service}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
                            STATUS_BADGE[enq.status] || "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {enq.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-slate-500">
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {tel && (
                            <a
                              href={tel}
                              title="Call customer"
                              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:text-water-600"
                            >
                              <Phone className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {wa && (
                            <a
                              href={wa}
                              target="_blank"
                              rel="noreferrer"
                              title="Open WhatsApp"
                              className="rounded-lg border border-slate-200 p-2 text-earth-600 hover:bg-earth-50"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => openModal(enq)}
                            title="View & manage enquiry"
                            className="rounded-lg border border-slate-200 p-2 text-navy-900 hover:bg-water-50"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(enq._id, enq.name)}
                            title="Delete enquiry"
                            className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">{selected.name}</h2>
                <p className="text-xs text-slate-500">
                  Submitted {new Date(selected.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <span className="text-xs font-semibold text-slate-500">Phone:</span>{" "}
                <span className="font-medium text-navy-900">{selected.phone}</span>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Email:</span>{" "}
                <span className="font-medium text-navy-900">{selected.email || "—"}</span>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Location:</span>{" "}
                <span className="font-medium text-navy-900">{selected.location}</span>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Land Type:</span>{" "}
                <span className="font-medium text-navy-900">{selected.landType}</span>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Service:</span>{" "}
                <span className="font-medium text-navy-900">{selected.service}</span>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Preferred Contact:</span>{" "}
                <span className="font-medium text-navy-900">{selected.preferredContact}</span>
              </div>
            </div>

            {selected.message && (
              <div className="mt-4 rounded-lg bg-slate-50 p-3.5 text-sm text-slate-700 border border-slate-200">
                <p className="text-xs font-semibold uppercase text-slate-500">Customer Message</p>
                <p className="mt-1">{selected.message}</p>
              </div>
            )}

            <div className="mt-5 space-y-4 border-t border-slate-100 pt-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Enquiry Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="input-field mt-1.5"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Record site discussion notes, survey date, or follow-up details..."
                  className="input-field mt-1.5"
                />
              </div>

              <div className="flex flex-wrap justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleDelete(selected._id, selected.name)}
                  className="rounded-lg border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  Delete Enquiry
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="btn-secondary py-2 px-4 text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={updateMutation.isPending}
                    onClick={() =>
                      updateMutation.mutate({
                        id: selected._id,
                        status: editStatus,
                        adminNotes: editNotes,
                      })
                    }
                    className="btn-primary py-2 px-4 text-xs"
                  >
                    {updateMutation.isPending ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

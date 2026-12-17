import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { apiFetch } from "../services/api";

export function AdminOverviewPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: () => apiFetch("/admin/dashboard"),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-[#6B7487]">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" strokeWidth={1.5} /> Loading live database
        statistics
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        Unable to load dashboard statistics from the backend API.
      </div>
    );
  }

  const { counts, statusBreakdown, landTypeBreakdown, recentEnquiries } = data.data;
  const maxStatusCount = Math.max(1, ...statusBreakdown.map((s) => s.count));

  const primaryStats = [
    { label: "Total enquiries", value: counts.totalEnquiries },
    { label: "New enquiries", value: counts.newEnquiries, accent: true },
    { label: "Contacted", value: counts.contactedEnquiries },
    { label: "Converted", value: counts.convertedEnquiries },
  ];

  const inventoryStats = [
    { label: "Published services", value: counts.publishedServices },
    { label: "Total equipment", value: counts.totalEquipment },
    { label: "Gallery images", value: counts.totalGallery },
    { label: "Projects", value: counts.totalProjects },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-medium text-[#111827]">Dashboard overview</h1>
          <p className="mt-1 text-sm text-[#4B5565]">
            Live enquiry metrics and content inventory from MongoDB.
          </p>
        </div>
        <Link to="/admin/enquiries" className="btn-primary h-9 px-4 text-xs">
          Manage enquiries
        </Link>
      </div>

      {/* Primary Enquiry Stat Row (Numbers Only per Unslop Tokens) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {primaryStats.map((card) => (
          <div key={card.label} className="surface-card p-5">
            <p className="text-xs font-medium text-[#6B7487]">{card.label}</p>
            <p
              className={`mt-2 font-mono text-[28px] font-medium leading-none tabular-nums ${
                card.accent ? "text-[#0E6BA8]" : "text-[#111827]"
              }`}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Varied 2/3 + 1/3 Chart & Breakdown Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="surface-card p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-medium text-[#111827]">
                Enquiries by status
              </h2>
              <p className="mt-0.5 text-xs text-[#6B7487]">
                Distribution across the enquiry pipeline
              </p>
            </div>
            <span className="font-mono text-xs text-[#6B7487] tabular-nums">
              {counts.totalEnquiries} total
            </span>
          </div>
          <div className="mt-6 space-y-4">
            {statusBreakdown.map((row) => (
              <div key={row.status} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#4B5565]">{row.status}</span>
                  <span className="font-mono tabular-nums text-[#111827]">{row.count}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded bg-[#ECEFF4]">
                  <div
                    className={`h-full rounded transition-[width] duration-300 ${
                      row.status === "New" ? "bg-[#0E6BA8]" : "bg-[#6B7487]"
                    }`}
                    style={{ width: `${Math.round((row.count / maxStatusCount) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-6 lg:col-span-4">
          <h2 className="font-display text-base font-medium text-[#111827]">
            Land types &amp; inventory
          </h2>
          <p className="mt-0.5 text-xs text-[#6B7487]">Requested categories and CMS items</p>

          {landTypeBreakdown.length > 0 ? (
            <div className="mt-4 divide-y divide-slate-900/[0.06]">
              {landTypeBreakdown.map((item) => (
                <div key={item.landType} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="text-[#4B5565]">{item.landType}</span>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#111827]">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-xs text-[#6B7487]">No enquiries recorded yet.</p>
          )}

          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-900/[0.06] pt-4">
            {inventoryStats.map((inv) => (
              <div key={inv.label} className="rounded-lg bg-[#F5F7FA] px-3 py-2">
                <span className="block text-[11px] text-[#6B7487]">{inv.label}</span>
                <span className="mt-0.5 block font-mono text-sm font-medium tabular-nums text-[#111827]">
                  {inv.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Enquiries Table */}
      <div className="surface-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-900/[0.06] px-6 py-4">
          <h2 className="font-display text-base font-medium text-[#111827]">Recent enquiries</h2>
          <Link to="/admin/enquiries" className="text-xs font-medium text-[#0E6BA8] hover:underline">
            View all &rarr;
          </Link>
        </div>
        {recentEnquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#6B7487]">
            No customer enquiries have been submitted yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F5F7FA] text-xs font-medium text-[#6B7487]">
                <tr>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium">Location</th>
                  <th className="px-6 py-3 font-medium">Service</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 text-right font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/[0.06]">
                {recentEnquiries.map((enq) => (
                  <tr key={enq._id} className="transition-colors hover:bg-[#F5F7FA]/70">
                    <td className="px-6 py-3.5 font-medium text-[#111827]">
                      {enq.name}
                      <span className="block font-mono text-xs font-normal tabular-nums text-[#6B7487]">
                        {enq.phone}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-[#4B5565]">{enq.location}</td>
                    <td className="px-6 py-3.5 text-[#4B5565]">{enq.service}</td>
                    <td className="px-6 py-3.5">
                      <span className="font-mono text-xs text-[#0E6BA8]">{enq.status}</span>
                    </td>
                    <td className="px-6 py-3.5 text-right font-mono text-xs tabular-nums text-[#6B7487]">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

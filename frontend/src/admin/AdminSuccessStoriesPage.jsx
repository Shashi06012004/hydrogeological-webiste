import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { apiFetch, resolveMediaUrl } from "../services/api";
import { ImageUploadField } from "./ImageUploadField";

const EMPTY_FORM = {
    title: "",
    titleTe: "",
    village: "",
    mandal: "",
    district: "",
    landType: "Farm",
    farmerName: "",
    permissionGranted: false,
    depthFound: "",
    waterYield: "",
    beforeSurveyNote: "",
    pointMarkedNote: "",
    outcomeNote: "",
    mediaType: "image",
    mediaUrl: "",
    publicId: "",
    year: "2026",
    isVerified: false,
    status: "draft",
};

export function AdminSuccessStoriesPage() {
    const queryClient = useQueryClient();
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [errorMsg, setErrorMsg] = useState("");

    const { data: res, isLoading } = useQuery({
        queryKey: ["admin-success-stories"],
        queryFn: () => apiFetch("/success-stories/admin/all"),
    });

    const stories = res?.data || [];

    const saveMutation = useMutation({
        mutationFn: (payload) =>
            apiFetch(editingId ? `/success-stories/${editingId}` : "/success-stories", {
                method: editingId ? "PUT" : "POST",
                body: JSON.stringify(payload),
            }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-success-stories"] });
            queryClient.invalidateQueries({ queryKey: ["public-success-stories"] });
            setEditingId(null);
            setForm(EMPTY_FORM);
            setErrorMsg("");
        },
        onError: (err) => setErrorMsg(err.message),
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => apiFetch(`/success-stories/${id}`, { method: "DELETE" }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-success-stories"] });
            queryClient.invalidateQueries({ queryKey: ["public-success-stories"] });
        },
    });

    const handleEdit = (item) => {
        setEditingId(item._id);
        setForm({
            title: item.title || "",
            titleTe: item.titleTe || "",
            village: item.village || "",
            mandal: item.mandal || "",
            district: item.district || "",
            landType: item.landType || "Farm",
            farmerName: item.farmerName || "",
            permissionGranted: Boolean(item.permissionGranted),
            depthFound: item.depthFound || "",
            waterYield: item.waterYield || "",
            beforeSurveyNote: item.beforeSurveyNote || "",
            pointMarkedNote: item.pointMarkedNote || "",
            outcomeNote: item.outcomeNote || "",
            mediaType: item.mediaType || "image",
            mediaUrl: item.mediaUrl || "",
            publicId: item.publicId || "",
            year: item.year || "2026",
            isVerified: Boolean(item.isVerified),
            status: item.status || "draft",
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-[#0B5D4E]">Bore Water Success Stories</h1>
                <p className="text-sm text-slate-600">
                    Upload real field photos or MP4 borewater flowing videos with village, mandal, district,
                    depth &amp; yield. Items display publicly only when verified &amp; published.
                </p>
            </div>

            {errorMsg && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {errorMsg}
                </div>
            )}

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    saveMutation.mutate(form);
                }}
                className="surface-card space-y-4 p-6"
            >
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">
                            Story Title (English) *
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
                            Story Title (Telugu)
                        </label>
                        <input
                            value={form.titleTe}
                            onChange={(e) => setForm({ ...form, titleTe: e.target.value })}
                            className="input-field mt-1"
                        />
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-4">
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">Village *</label>
                        <input
                            required
                            value={form.village}
                            onChange={(e) => setForm({ ...form, village: e.target.value })}
                            className="input-field mt-1"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">Mandal</label>
                        <input
                            value={form.mandal}
                            onChange={(e) => setForm({ ...form, mandal: e.target.value })}
                            className="input-field mt-1"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">District *</label>
                        <input
                            required
                            value={form.district}
                            onChange={(e) => setForm({ ...form, district: e.target.value })}
                            className="input-field mt-1"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">Land Type</label>
                        <select
                            value={form.landType}
                            onChange={(e) => setForm({ ...form, landType: e.target.value })}
                            className="input-field mt-1"
                        >
                            <option value="Farm">Farm</option>
                            <option value="House">House</option>
                            <option value="Real Estate">Real Estate</option>
                            <option value="Industry">Industry</option>
                        </select>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">
                            Farmer / Owner Name
                        </label>
                        <input
                            value={form.farmerName}
                            onChange={(e) => setForm({ ...form, farmerName: e.target.value })}
                            className="input-field mt-1"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">Depth Found</label>
                        <input
                            value={form.depthFound}
                            onChange={(e) => setForm({ ...form, depthFound: e.target.value })}
                            placeholder="e.g., 360 ft"
                            className="input-field mt-1"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">Water Yield</label>
                        <input
                            value={form.waterYield}
                            onChange={(e) => setForm({ ...form, waterYield: e.target.value })}
                            placeholder="e.g., 2.5 inches flow"
                            className="input-field mt-1"
                        />
                    </div>
                </div>

                <ImageUploadField
                    label="Bore Water Success Photo or MP4 Video"
                    value={form.mediaUrl}
                    folder="success-stories"
                    acceptVideo
                    onChange={(url, publicId, mediaType) =>
                        setForm({
                            ...form,
                            mediaUrl: url,
                            publicId,
                            mediaType:
                                mediaType || (/\.(mp4|webm|mov)$/i.test(url) ? "video" : form.mediaType || "image"),
                        })
                    }
                />

                <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">Before Survey</label>
                        <textarea
                            rows={2}
                            value={form.beforeSurveyNote}
                            onChange={(e) => setForm({ ...form, beforeSurveyNote: e.target.value })}
                            className="input-field mt-1"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">Point Marked</label>
                        <textarea
                            rows={2}
                            value={form.pointMarkedNote}
                            onChange={(e) => setForm({ ...form, pointMarkedNote: e.target.value })}
                            className="input-field mt-1"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700">Water Outcome</label>
                        <textarea
                            rows={2}
                            value={form.outcomeNote}
                            onChange={(e) => setForm({ ...form, outcomeNote: e.target.value })}
                            className="input-field mt-1"
                        />
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-semibold text-slate-700">
                    <label className="inline-flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={form.permissionGranted}
                            onChange={(e) => setForm({ ...form, permissionGranted: e.target.checked })}
                        />
                        Owner Permission Granted to Show Name
                    </label>
                    <label className="inline-flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={form.isVerified}
                            onChange={(e) => setForm({ ...form, isVerified: e.target.checked })}
                        />
                        Verified Field Outcome
                    </label>
                    <select
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                        className="input-field w-36"
                    >
                        <option value="draft">Draft (Hidden)</option>
                        <option value="published">Published</option>
                    </select>
                </div>

                <div className="flex gap-2">
                    <button type="submit" disabled={saveMutation.isPending} className="btn-primary text-xs">
                        {saveMutation.isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Plus className="h-4 w-4" />
                        )}
                        {editingId ? "Update Success Story" : "Save Success Story"}
                    </button>
                    {editingId && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditingId(null);
                                setForm(EMPTY_FORM);
                            }}
                            className="btn-secondary text-xs"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {isLoading ? (
                    <p className="text-sm text-slate-500">Loading stories...</p>
                ) : (
                    stories.map((item) => (
                        <div key={item._id} className="surface-card space-y-2 p-4">
                            {item.mediaUrl && (
                                <div className="h-36 overflow-hidden rounded-xl bg-slate-100">
                                    {item.mediaType === "video" ? (
                                        <video
                                            src={resolveMediaUrl(item.mediaUrl)}
                                            controls
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <img
                                            src={resolveMediaUrl(item.mediaUrl)}
                                            alt={item.title}
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                </div>
                            )}
                            <div className="flex items-center justify-between text-[11px] font-bold">
                                <span className={item.status === "published" && item.isVerified ? "text-green-700" : "text-amber-700"}>
                                    {item.status.toUpperCase()} {item.isVerified ? "• VERIFIED" : "• UNVERIFIED"}
                                </span>
                                <span>{item.landType}</span>
                            </div>
                            <h3 className="text-sm font-bold text-[#0B5D4E]">{item.title}</h3>
                            <p className="text-xs text-slate-600">
                                {[item.village, item.mandal, item.district].filter(Boolean).join(", ")}
                            </p>
                            <div className="flex gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => handleEdit(item)}
                                    className="btn-secondary flex-1 py-1.5 text-xs"
                                >
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => deleteMutation.mutate(item._id)}
                                    className="inline-flex items-center justify-center rounded-xl border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}


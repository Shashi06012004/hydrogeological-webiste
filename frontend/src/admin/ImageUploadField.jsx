import { Loader2, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { resolveMediaUrl } from "../services/api";

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

export function ImageUploadField({ label, value, folder, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Only JPEG, PNG, and WebP images are permitted.");
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError("Image size must be 5 MB or less.");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);
    formData.append("folder", folder);

    setUploading(true);
    try {
      const token = localStorage.getItem("gw_admin_token");
      const res = await fetch(`${API_BASE}/upload`, {
        method: "POST",
        credentials: "include",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.message || "Upload failed");
      }

      onChange(payload.data.url, payload.data.publicId);
    } catch (err) {
      setError(err.message || "Failed to upload image");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
        {label}
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {value && (
          <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            <img
              src={resolveMediaUrl(value)}
              alt={label}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="flex flex-1 flex-wrap items-center gap-2">
          <label className="btn-secondary cursor-pointer py-2 px-3.5 text-xs">
            {uploading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading...
              </>
            ) : (
              <>
                <Upload className="h-3.5 w-3.5" /> {value ? "Replace Image" : "Upload Image"}
              </>
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
          </label>

          {value && (
            <button
              type="button"
              onClick={() => onChange("", "")}
              className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" /> Remove
            </button>
          )}
        </div>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value, "")}
        placeholder="Or paste image URL / path"
        className="input-field text-xs"
      />

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

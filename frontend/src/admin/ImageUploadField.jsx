import { Loader2, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { resolveMediaUrl } from "../services/api";
import { isVideoUrl } from "../utils/media";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_MEDIA_BYTES = 25 * 1024 * 1024;
const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

export function ImageUploadField({ label, value, folder, onChange, acceptVideo = false }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const allowedTypes = acceptVideo
    ? [...ALLOWED_IMAGE_TYPES, ...ALLOWED_VIDEO_TYPES]
    : ALLOWED_IMAGE_TYPES;
  const maxBytes = acceptVideo ? MAX_MEDIA_BYTES : MAX_IMAGE_BYTES;
  const isVideo = Boolean(acceptVideo && isVideoUrl(value));

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    if (!allowedTypes.includes(file.type)) {
      setError(
        acceptVideo
          ? "Only JPEG, PNG, WebP images and MP4/WebM/MOV videos are permitted."
          : "Only JPEG, PNG, and WebP images are permitted."
      );
      return;
    }
    if (file.size > maxBytes) {
      setError(
        acceptVideo ? "File size must be 25 MB or less." : "Image size must be 5 MB or less."
      );
      return;
    }

    const formData = new FormData();
    formData.append(acceptVideo ? "file" : "image", file);
    formData.append("folder", folder);

    setUploading(true);
    try {
      const token = localStorage.getItem("gw_admin_token");
      const endpoint = acceptVideo ? `${API_BASE}/upload/media` : `${API_BASE}/upload`;
      const res = await fetch(endpoint, {
        method: "POST",
        credentials: "include",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.message || "Upload failed");
      }

      onChange(
        payload.data.url,
        payload.data.publicId,
        payload.data.mediaType || (isVideoUrl(payload.data.url) ? "video" : "image")
      );
    } catch (err) {
      setError(err.message || "Failed to upload media");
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
            {isVideo ? (
              <video
                src={resolveMediaUrl(value)}
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={resolveMediaUrl(value)}
                alt={label}
                className="h-full w-full object-cover"
              />
            )}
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
                <Upload className="h-3.5 w-3.5" />{" "}
                {value
                  ? acceptVideo
                    ? "Replace Photo / Video"
                    : "Replace Image"
                  : acceptVideo
                    ? "Upload Photo / Video"
                    : "Upload Image"}
              </>
            )}
            <input
              type="file"
              accept={
                acceptVideo
                  ? "image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
                  : "image/jpeg,image/png,image/webp"
              }
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
          </label>

          {value && (
            <button
              type="button"
              onClick={() => onChange("", "", "image")}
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
        onChange={(e) =>
          onChange(e.target.value, "", isVideoUrl(e.target.value) ? "video" : "image")
        }
        placeholder={acceptVideo ? "Or paste photo / video URL / path" : "Or paste image URL / path"}
        className="input-field text-xs"
      />

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

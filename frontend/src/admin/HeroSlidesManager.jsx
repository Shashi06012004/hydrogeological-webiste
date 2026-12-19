import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Film,
  Image as ImageIcon,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { useState } from "react";
import { resolveMediaUrl } from "../services/api";
import { DEFAULT_HERO_SLIDES, inferMediaType } from "../utils/media";

const ALLOWED_MEDIA_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "video/mp4",
  "video/webm",
  "video/quicktime",
];
const MAX_MEDIA_BYTES = 25 * 1024 * 1024;
const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

function makeSlideId(prefix = "slide") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function HeroSlidesManager({ slides = [], onChange }) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newType, setNewType] = useState("image");

  const safeSlides = Array.isArray(slides) ? slides : [];

  const updateSlide = (idx, patch) => {
    const next = safeSlides.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    onChange(next);
  };

  const moveSlide = (idx, delta) => {
    const target = idx + delta;
    if (target < 0 || target >= safeSlides.length) return;
    const next = safeSlides.slice();
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    onChange(next.map((s, i) => ({ ...s, displayOrder: i + 1 })));
  };

  const removeSlide = (idx) => {
    const next = safeSlides
      .filter((_, i) => i !== idx)
      .map((s, i) => ({ ...s, displayOrder: i + 1 }));
    onChange(next);
  };

  const handleLoadDefaults = () => {
    const cloned = DEFAULT_HERO_SLIDES.map((s, i) => ({
      ...s,
      displayOrder: i + 1,
    }));
    onChange(cloned);
  };

  const handleAddByUrl = () => {
    const trimmed = newUrl.trim();
    if (!trimmed) return;
    if (!trimmed.startsWith("/") && !/^https?:\/\//i.test(trimmed)) {
      setUploadError("URL must start with /, http://, or https://");
      return;
    }
    setUploadError("");
    const inferred = inferMediaType(trimmed, newType);
    const added = {
      id: makeSlideId(inferred),
      mediaType: inferred,
      url: trimmed,
      posterUrl: "",
      publicId: "",
      label: inferred === "video" ? "Field Survey Video" : "Bore Point Survey Photo",
      labelTe: inferred === "video" ? "ఫీల్డ్ సర్వే వీడియో" : "బోర్ పాయింట్ సర్వే ఫోటో",
      alt: "Underground water bore point survey",
      durationSeconds: inferred === "video" ? 15 : 6,
      displayOrder: safeSlides.length + 1,
      isActive: true,
    };
    onChange([...safeSlides, added]);
    setNewUrl("");
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploadError("");
    for (const file of files) {
      if (!ALLOWED_MEDIA_TYPES.includes(file.type)) {
        setUploadError(
          `Unsupported file "${file.name}". Use JPEG, PNG, WebP photos or MP4, WebM, MOV videos.`
        );
        e.target.value = "";
        return;
      }
      if (file.size > MAX_MEDIA_BYTES) {
        setUploadError(`File "${file.name}" exceeds the 25 MB limit.`);
        e.target.value = "";
        return;
      }
    }

    setUploading(true);
    try {
      const token = localStorage.getItem("gw_admin_token");
      const addedSlides = [];

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", "hero");

        const res = await fetch(`${API_BASE}/upload/media`, {
          method: "POST",
          credentials: "include",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          body: formData,
        });
        const payload = await res.json();
        if (!res.ok) {
          throw new Error(payload.message || `Failed to upload ${file.name}`);
        }

        const isVideo = payload.data.mediaType === "video";
        const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
        addedSlides.push({
          id: makeSlideId(isVideo ? "video" : "photo"),
          mediaType: isVideo ? "video" : "image",
          url: payload.data.url,
          posterUrl: "",
          publicId: payload.data.publicId || "",
          label: baseName || (isVideo ? "Field Survey Video" : "Field Survey Photo"),
          labelTe: isVideo ? "ఫీల్డ్ సర్వే వీడియో" : "ఫీల్డ్ సర్వే ఫోటో",
          alt: baseName || "Bore point survey media",
          durationSeconds: isVideo ? 15 : 6,
          displayOrder: safeSlides.length + addedSlides.length + 1,
          isActive: true,
        });
      }

      onChange([...safeSlides, ...addedSlides]);
    } catch (err) {
      setUploadError(err.message || "Media upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-4 rounded-xl border border-[#0A2128]/10 bg-[#F2F7F6] p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wide text-[#0B6E87]">
            Home Page Slideshow (Photos &amp; Videos)
          </h2>
          <p className="mt-1 text-xs text-[#38535B]">
            Upload photos (JPEG, PNG, WebP) and videos (MP4, WebM, MOV up to 25 MB), or paste media
            URLs. When empty, the 9 default bore point survey photos are shown automatically.
          </p>
        </div>

        {safeSlides.length === 0 && (
          <button
            type="button"
            onClick={handleLoadDefaults}
            className="btn-secondary px-3 py-2 text-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#0B6E87]" /> Load 9 Default Photos
          </button>
        )}
      </div>

      {/* Upload / Add Controls */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#0A2128]/[0.08] bg-white p-3.5 sm:flex-row sm:items-center">
        <label className="btn-primary shrink-0 cursor-pointer px-4 py-2 text-xs">
          {uploading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <Upload className="h-3.5 w-3.5" /> Upload Photos / Videos
            </>
          )}
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
            onChange={handleFileUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>

        <div className="flex flex-1 flex-wrap items-center gap-2">
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value)}
            aria-label="Slide media type"
            className="input-field h-10 min-h-[40px] w-28 py-1 text-xs"
          >
            <option value="image">Photo</option>
            <option value="video">Video</option>
          </select>
          <input
            type="text"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="Or paste photo/video URL (/images/... or https://...)"
            className="input-field h-10 min-h-[40px] flex-1 py-1 text-xs"
          />
          <button
            type="button"
            onClick={handleAddByUrl}
            className="btn-secondary h-10 min-h-[40px] shrink-0 px-3 text-xs"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>

      {uploadError && <p className="text-xs font-medium text-red-600">{uploadError}</p>}

      {safeSlides.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#0A2128]/15 bg-white/70 px-4 py-6 text-center text-xs text-[#587179]">
          Using the <strong>9 built-in bore point survey photos</strong> on the home page right now.
          Upload your own photos/videos above or click <strong>Load 9 Default Photos</strong> to
          customize order and mix in videos.
        </div>
      ) : (
        <div className="space-y-3">
          {safeSlides.map((slide, idx) => {
            const isVideo = inferMediaType(slide.url, slide.mediaType) === "video";
            return (
              <div
                key={slide.id || `${slide.url}-${idx}`}
                className={`flex flex-col gap-3 rounded-xl border bg-white p-3.5 sm:flex-row ${
                  slide.isActive === false
                    ? "border-dashed border-slate-300 opacity-70"
                    : "border-[#0A2128]/[0.08]"
                }`}
              >
                {/* Thumbnail */}
                <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-lg bg-[#06181F] sm:w-36">
                  {isVideo ? (
                    <video
                      src={resolveMediaUrl(slide.url)}
                      poster={slide.posterUrl ? resolveMediaUrl(slide.posterUrl) : undefined}
                      muted
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={resolveMediaUrl(slide.url)}
                      alt={slide.alt || slide.label || "Slide preview"}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-[#06181F]/80 px-2 py-0.5 text-[10px] font-semibold text-[#8AE6EE]">
                    {isVideo ? <Film className="h-3 w-3" /> : <ImageIcon className="h-3 w-3" />}
                    {isVideo ? "Video" : "Photo"}
                  </span>
                </div>

                {/* Editable fields */}
                <div className="grid flex-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-semibold uppercase text-[#587179]">
                      Media URL
                    </label>
                    <input
                      type="text"
                      value={slide.url || ""}
                      onChange={(e) =>
                        updateSlide(idx, {
                          url: e.target.value,
                          publicId: "",
                          mediaType: inferMediaType(e.target.value, slide.mediaType),
                        })
                      }
                      className="input-field mt-0.5 h-9 min-h-[36px] py-1 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase text-[#587179]">
                      Type
                    </label>
                    <select
                      value={isVideo ? "video" : "image"}
                      onChange={(e) => updateSlide(idx, { mediaType: e.target.value })}
                      className="input-field mt-0.5 h-9 min-h-[36px] py-1 text-xs"
                    >
                      <option value="image">Photo</option>
                      <option value="video">Video</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase text-[#587179]">
                      Duration (sec)
                    </label>
                    <input
                      type="number"
                      min={3}
                      max={60}
                      value={slide.durationSeconds ?? (isVideo ? 15 : 6)}
                      onChange={(e) =>
                        updateSlide(idx, {
                          durationSeconds: Math.min(60, Math.max(3, Number(e.target.value || 6))),
                        })
                      }
                      className="input-field mt-0.5 h-9 min-h-[36px] py-1 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase text-[#587179]">
                      Label (English)
                    </label>
                    <input
                      type="text"
                      value={slide.label || ""}
                      onChange={(e) => updateSlide(idx, { label: e.target.value })}
                      placeholder="e.g., Aquifer Survey"
                      className="input-field mt-0.5 h-9 min-h-[36px] py-1 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase text-[#587179]">
                      Label (Telugu)
                    </label>
                    <input
                      type="text"
                      value={slide.labelTe || ""}
                      onChange={(e) => updateSlide(idx, { labelTe: e.target.value })}
                      placeholder="ఉదా: భూగర్భ జల సర్వే"
                      className="input-field mt-0.5 h-9 min-h-[36px] py-1 text-xs"
                    />
                  </div>

                  {isVideo && (
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-semibold uppercase text-[#587179]">
                        Video Poster Image URL (optional)
                      </label>
                      <input
                        type="text"
                        value={slide.posterUrl || ""}
                        onChange={(e) => updateSlide(idx, { posterUrl: e.target.value })}
                        placeholder="/images/hero-borewell-strike.jpg"
                        className="input-field mt-0.5 h-9 min-h-[36px] py-1 text-xs"
                      />
                    </div>
                  )}
                </div>

                {/* Order & Actions */}
                <div className="flex shrink-0 items-center justify-end gap-1 sm:flex-col sm:justify-center">
                  <button
                    type="button"
                    onClick={() => moveSlide(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move slide up"
                    className="rounded-lg border border-[#0A2128]/10 p-1.5 text-[#38535B] hover:bg-[#E4EEEE] disabled:opacity-40"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSlide(idx, 1)}
                    disabled={idx === safeSlides.length - 1}
                    aria-label="Move slide down"
                    className="rounded-lg border border-[#0A2128]/10 p-1.5 text-[#38535B] hover:bg-[#E4EEEE] disabled:opacity-40"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSlide(idx, { isActive: slide.isActive === false })}
                    aria-label={slide.isActive === false ? "Show slide" : "Hide slide"}
                    className="rounded-lg border border-[#0A2128]/10 p-1.5 text-[#0B6E87] hover:bg-[#E4EEEE]"
                  >
                    {slide.isActive === false ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSlide(idx)}
                    aria-label="Remove slide"
                    className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="text-[11px] text-[#587179]">
        Tip: Click <strong>Save Business Settings</strong> below after making slideshow changes.
      </p>
    </div>
  );
}

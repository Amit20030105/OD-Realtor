"use client";
import { MediaUploadInput, MultiMediaUploadButton } from "@/components/ui/MediaUploadInput";
import { appendMediaUrls } from "@/lib/cloudinaryUpload";

import React, { useState, useEffect } from "react";
import { adminFetch } from "@/lib/api";
import { Pagination } from "../Pagination";
import { AdminModal, DarkInput, DarkSelect, DarkTextarea, ModalActions } from "../AdminModal";

const PER_PAGE = 8;

export function GalleryTab({ onAddClick }: { onAddClick?: (open: boolean) => void }) {
  const [photos, setPhotos] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({
    title: "",
    imageUrl: "",
    imageUrlsInput: "",
    linkUrl: "",
    category: "Exterior",
    location: "Patia, Bhubaneswar",
    price: "₹1.85 Cr",
    brand: "realtor",
  });

  const fetchPhotos = async () => {
    try {
      const res = await adminFetch("/api/gallery");
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data?.data && Array.isArray(data.data) ? data.data : []);
      setPhotos(list);
    } catch {
      setPhotos([]);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const paged = photos.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const ch = (e: any) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      title: "",
      imageUrl: "",
      imageUrlsInput: "",
      linkUrl: "",
      category: "Exterior",
      location: "Patia, Bhubaneswar",
      price: "₹1.85 Cr",
      brand: "realtor",
    });
    setIsModalOpen(true);
  };

  const handleEdit = (ph: any) => {
    setEditingId(ph._id);
    const multiUrls = ph.imageUrls && Array.isArray(ph.imageUrls) ? ph.imageUrls.join("\n") : "";
    setForm({
      title: ph.title || "",
      imageUrl: ph.imageUrl || ph.image || "",
      imageUrlsInput: multiUrls,
      linkUrl: ph.linkUrl || "",
      category: ph.category || "Exterior",
      location: ph.location || "Patia, Bhubaneswar",
      price: ph.price || "",
      brand: ph.brand || "realtor",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const urlsArray = form.imageUrlsInput
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        title: form.title,
        image: form.imageUrl,
        imageUrl: form.imageUrl,
        imageUrls: urlsArray.length > 0 ? urlsArray : [form.imageUrl],
        category: form.category,
        linkUrl: form.linkUrl,
        location: form.location,
        price: form.price,
        brand: form.brand,
      };

      const url = editingId ? `/api/gallery/${editingId}` : "/api/gallery";
      const method = editingId ? "PUT" : "POST";

      await adminFetch(url, {
        method,
        body: JSON.stringify(payload),
      });

      fetchPhotos();
      setIsModalOpen(false);
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this gallery photo?")) return;
    try {
      await adminFetch(`/api/gallery/${id}`, { method: "DELETE" });
      fetchPhotos();
    } catch {}
  };

  const catColors: Record<string, { background: string; color: string; border: string }> = {
    Exterior: { background: "#EFF6FF", color: "#2563EB", border: "#BFDBFE" },
    Interior: { background: "#FFFBEB", color: "#D97706", border: "#FDE68A" },
    Amenities: { background: "#F0FDF4", color: "#16A34A", border: "#BBF7D0" },
    Construction: { background: "#FEF2F2", color: "#DC2626", border: "#FECACA" },
    villas: { background: "#FFFBEB", color: "#D97706", border: "#FDE68A" },
    apartments: { background: "#EFF6FF", color: "#2563EB", border: "#BFDBFE" },
    plots: { background: "#F0FDF4", color: "#16A34A", border: "#BBF7D0" },
    commercial: { background: "#FEF2F2", color: "#DC2626", border: "#FECACA" },
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header Bar */}
      <div className="flex items-center justify-between relative mb-4 rounded-2xl px-6 bg-white border border-[#16A34A]/20 shadow-xs h-16">
        <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-wider text-[#0D331A]">
          Manage Gallery &amp; Multi-Photo Slideshows
        </h2>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm transition-all active:scale-[0.97]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Upload Photo / Slideshow
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden flex-1 flex flex-col justify-between bg-white border border-[#16A34A]/20 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F4F9F5] border-b border-gray-200">
                {["Thumbnail", "Photo Title", "Category", "Slides count", "Price", "Action"].map((h, i) => (
                  <th
                    key={i}
                    className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wider text-[#0D331A]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((ph: any, i) => {
                const count = ph.imageUrls?.length || (ph.image ? 1 : 0);
                const cat = catColors[ph.category] || catColors.Exterior;
                return (
                  <tr
                    key={ph._id || i}
                    className="border-b border-gray-100 group hover:bg-emerald-50/40 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="w-16 h-11 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 border border-gray-200 shadow-xs">
                        {(ph.imageUrl || ph.image) && (
                          <img
                            src={ph.imageUrl || ph.image}
                            className="w-full h-full object-cover"
                            alt={ph.title}
                          />
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="text-gray-900 font-bold text-sm">{ph.title}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{ph.location || "Odisha"}</div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className="px-2.5 py-1 rounded-lg text-xs font-bold"
                        style={{ background: cat.background, color: cat.color, border: `1px solid ${cat.border}` }}
                      >
                        {ph.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs font-bold text-[#B58E34]">
                      {count > 1 ? `🖼️ ${count} Photos (Slides)` : `1 Photo`}
                    </td>
                    <td className="px-5 py-4 text-sm font-extrabold text-[#15803D]">
                      {ph.price || "—"}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(ph)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-gray-400 hover:text-[#0D331A] hover:bg-emerald-50"
                          title="Edit Photo Details"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(ph._id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-red-500 hover:bg-red-50"
                          title="Delete Photo"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {photos.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-24 text-center align-middle">
                    <img src="/realtor.png" alt="No data" className="mx-auto mb-4 pointer-events-none" style={{ width: 140, height: 'auto', opacity: 0.6 }} />
                    <p className="text-sm font-bold text-gray-500">No gallery media found. Click &apos;Upload Photo / Slideshow&apos; above.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4">
          <Pagination total={photos.length} page={page} perPage={PER_PAGE} onPageChange={setPage} />
        </div>
      </div>

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingId(null);
        }}
        title={editingId ? "Edit Gallery Photo & Slideshow" : "Upload New Gallery Photo (or Multiple Slides)"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <DarkInput
            label="Property Title"
            name="title"
            value={form.title}
            onChange={ch}
            required
            placeholder="Skyline Duplex Villa"
          />

          <div className="grid grid-cols-2 gap-3">
            <DarkSelect label="Category" name="category" value={form.category} onChange={ch}>
              <option value="Exterior">Exterior</option>
              <option value="Interior">Interior</option>
              <option value="Amenities">Amenities</option>
              <option value="Construction">Construction</option>
              <option value="villas">Villas</option>
              <option value="apartments">Apartments</option>
              <option value="plots">Plots</option>
              <option value="commercial">Commercial</option>
            </DarkSelect>

            <DarkInput
              label="Price (₹)"
              name="price"
              value={form.price}
              onChange={ch}
              placeholder="₹1.85 Cr"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <DarkInput
              label="Location"
              name="location"
              value={form.location}
              onChange={ch}
              placeholder="Patia, Bhubaneswar"
            />

            <div>
              <label className="text-xs uppercase text-gray-700 font-bold block mb-1">Target Brand</label>
              <select
                name="brand"
                value={form.brand}
                onChange={ch}
                className="w-full bg-white border border-gray-300 rounded-xl p-3 text-gray-900 text-sm outline-none focus:border-[#16A34A] focus:ring-1 focus:ring-[#16A34A]"
              >
                <option value="realtor">OD Realtor (Luxury)</option>
                <option value="realtors">OD Realtors (Marketplace)</option>
              </select>
            </div>
          </div>

          <MediaUploadInput
            label="Main / Primary Cover Photo URL"
            name="imageUrl"
            value={form.imageUrl}
            onChange={ch}
            folder="od-realtor/gallery"
            resourceType="image"
            required
            placeholder="https://images.unsplash.com/photo-..."
          />

          <div className="p-4 bg-[#F8FAF9] rounded-xl border border-gray-200 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#0D331A] uppercase tracking-wider block">
                🖼️ Multi-Photo Slideshow Links (One URL per line)
              </label>
              <span className="text-[10px] text-gray-500 font-bold">Auto-Slides on Gallery page</span>
            </div>
            <MultiMediaUploadButton
              folder="od-realtor/gallery"
              resourceType="image"
              onUploaded={(urls) =>
                setForm((f) => ({ ...f, imageUrlsInput: appendMediaUrls(f.imageUrlsInput, urls) }))
              }
              buttonLabel="Upload Slide Photos (Cloudinary)"
            />
            <textarea
              name="imageUrlsInput"
              value={form.imageUrlsInput}
              onChange={ch}
              rows={4}
              placeholder={`https://images.unsplash.com/photo-living-room\nhttps://images.unsplash.com/photo-master-bedroom\nhttps://images.unsplash.com/photo-terrace-garden`}
              className="w-full bg-white border border-gray-300 rounded-xl p-3 text-gray-900 text-xs font-mono outline-none focus:border-[#16A34A] focus:ring-1 focus:ring-[#16A34A]"
            />
            <p className="text-[11px] text-gray-500 mt-1">
              Add multiple photo links here so buyers can slide through exterior, interior &amp; terrace photos directly in the gallery carousel.
            </p>
          </div>

          <ModalActions
            onClose={() => {
              setIsModalOpen(false);
              setEditingId(null);
            }}
            submitLabel={editingId ? "Save Changes" : "Upload to Gallery"}
          />
        </form>
      </AdminModal>
    </div>
  );
}

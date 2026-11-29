"use client";
import { MediaUploadInput } from "@/components/ui/MediaUploadInput";
import { useState, useEffect } from "react";
import { AdminModal, DarkInput, ModalActions } from "../AdminModal";
import { Pagination } from "../Pagination";
import { adminFetch } from "@/lib/api";

const PER_PAGE = 10;

function getInstagramEmbedUrl(url: string): string | null {
  const match = url?.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed` : null;
}

export function ReelsTab() {
  const [reels, setReels] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [previewReel, setPreviewReel] = useState<any>(null);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({
    title: "",
    videoUrl: "",
    thumbnailUrl: "",
    location: "Patia, Bhubaneswar",
    city: "Bhubaneswar",
    price: "₹85 Lakh",
    propertyType: "3BHK",
    bhk: "3 BHK",
    area: "1450 sq.ft",
    reraNumber: "OR-BBS-2025-0012",
    instagramUrl: "",
    facebookUrl: "",
    whatsappNumber: "919437012345",
    brand: "realtor",
    description: "",
  });

  const fetchReels = async () => {
    try {
      const res = await adminFetch("/api/reels?limit=100");
      const json = await res.json();
      setReels(json.data && Array.isArray(json.data) ? json.data : (Array.isArray(json) ? json : []));
    } catch {
      setReels([]);
    }
  };

  useEffect(() => { fetchReels(); }, []);

  const paged = reels.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const ch = (e: any) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      title: "",
      videoUrl: "",
      thumbnailUrl: "",
      location: "Patia, Bhubaneswar",
      city: "Bhubaneswar",
      price: "₹85 Lakh",
      propertyType: "3BHK",
      bhk: "3 BHK",
      area: "1450 sq.ft",
      reraNumber: "",
      instagramUrl: "",
      facebookUrl: "",
      whatsappNumber: "919437012345",
      brand: "realtor",
      description: "",
    });
    setIsModalOpen(true);
  };

  const handleEdit = (r: any) => {
    setEditingId(r._id);
    setForm({
      title: r.title || "",
      videoUrl: r.videoUrl || "",
      thumbnailUrl: r.thumbnailUrl || r.thumbnail || "",
      location: r.location || "Patia, Bhubaneswar",
      city: r.city || "Bhubaneswar",
      price: r.price || "₹85 Lakh",
      propertyType: r.propertyType || "3BHK",
      bhk: r.bhk || "3 BHK",
      area: r.area || "1450 sq.ft",
      reraNumber: r.reraNumber || "",
      instagramUrl: r.instagramUrl || "",
      facebookUrl: r.facebookUrl || "",
      whatsappNumber: r.whatsappNumber || "919437012345",
      brand: r.brand || "realtor",
      description: r.description || "",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/reels/${editingId}` : "/api/reels";
      const method = editingId ? "PUT" : "POST";
      await adminFetch(url, {
        method,
        body: JSON.stringify({
          ...form,
          thumbnail: form.thumbnailUrl
        })
      });
      fetchReels();
      setIsModalOpen(false);
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this property video reel?")) return;
    try {
      await adminFetch(`/api/reels/${id}`, { method: "DELETE" });
      fetchReels();
    } catch {}
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header Bar */}
      <div className="flex items-center justify-between relative mb-4 rounded-2xl px-6 bg-white border border-[#16A34A]/20 shadow-xs h-16">
        <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-wider text-[#0D331A]">
          Manage 4K Video Tours &amp; Walkthroughs
        </h2>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm transition-all active:scale-[0.97]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add Video Tour
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden flex-1 flex flex-col justify-between bg-white border border-[#16A34A]/20 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F4F9F5] border-b border-gray-200">
                {["S.No.", "Thumbnail", "Property Title", "Brand", "Price", "Social Links", "Preview / Link", "Action"].map((h, i) => (
                  <th key={i} className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wider text-[#0D331A]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((r: any, i) => {
                const isRealtor = r.brand !== 'realtors';
                return (
                  <tr key={r._id || i} className="border-b border-gray-100 group hover:bg-emerald-50/40 transition-colors">
                    <td className="px-5 py-4 text-sm font-bold text-gray-500">
                      {(page - 1) * PER_PAGE + i + 1}
                    </td>
                    <td className="px-5 py-4">
                      <div className="rounded-xl overflow-hidden flex-shrink-0 relative bg-gray-100 border border-gray-200 shadow-xs" style={{ width: 64, height: 48 }}>
                        {r.thumbnailUrl || r.thumbnail ? (
                          <img src={r.thumbnailUrl || r.thumbnail} className="w-full h-full object-cover" alt="" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">🎬</div>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="text-gray-900 font-bold text-sm">{r.title}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{r.location || r.city || "Odisha"}</div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className="px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider"
                        style={{
                          background: isRealtor ? "#FEF9C3" : "#F0FDF4",
                          color: isRealtor ? "#854D0E" : "#16A34A",
                          border: isRealtor ? "1px solid #FDE047" : "1px solid #BBF7D0"
                        }}
                      >
                        {isRealtor ? "OD Realtor" : "OD Realtors"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[#15803D] font-extrabold text-sm">
                      {r.price || "On Request"}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm">
                        {r.instagramUrl && <span title="Instagram Reel Connected">📸</span>}
                        {r.facebookUrl && <span title="Facebook Post Connected">📘</span>}
                        {r.whatsappNumber && <span title="WhatsApp Connected">💬</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <button onClick={() => setPreviewReel(r)} className="text-xs font-bold underline mr-3 text-[#B58E34] hover:text-[#9E7714]">Preview</button>
                      <a href={r.videoUrl} target="_blank" rel="noreferrer" className="text-xs font-semibold text-gray-600 hover:text-gray-900">Open ↗</a>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(r)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-gray-400 hover:text-[#0D331A] hover:bg-emerald-50"
                          title="Edit Video Reel & Details"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        </button>
                        <button
                          onClick={() => handleDelete(r._id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-red-500 hover:bg-red-50"
                          title="Delete"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {reels.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-24 text-center align-middle">
                    <img src="/realtor.png" alt="No data" className="mx-auto mb-4 pointer-events-none" style={{ width: 140, height: 'auto', opacity: 0.6 }} />
                    <p className="text-sm font-bold text-gray-500">No video reels found. Click &apos;Add Video Tour&apos; above.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4">
          <Pagination total={reels.length} page={page} perPage={PER_PAGE} onPageChange={setPage} />
        </div>
      </div>

      {/* Add Reel Modal with All Property Specs & Social Links */}
      <AdminModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditingId(null); }} title={editingId ? "Edit Property Video Tour & Details" : "Add Property Video Tour"}>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
          <DarkInput label="Property Title" name="title" value={form.title} onChange={ch} required placeholder="e.g. Skyline 4BHK Duplex Villa" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <MediaUploadInput
              label="Video File / Embed URL"
              name="videoUrl"
              value={form.videoUrl}
              onChange={ch}
              folder="od-realtor/reels"
              resourceType="video"
              required
              placeholder="Direct MP4 or Instagram/YouTube URL"
              helper="Paste a video URL link or upload MP4/MOV to Cloudinary"
            />
            <MediaUploadInput
              label="Thumbnail Image URL"
              name="thumbnailUrl"
              value={form.thumbnailUrl}
              onChange={ch}
              folder="od-realtor/reels"
              resourceType="image"
              placeholder="https://images.unsplash.com/..."
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <DarkInput label="Display Price" name="price" value={form.price} onChange={ch} placeholder="e.g. ₹85 Lakh / ₹2.4 Cr" />
            <DarkInput label="BHK / Type" name="bhk" value={form.bhk} onChange={ch} placeholder="e.g. 3 BHK / Villa / Plot" />
            <DarkInput label="Super Area" name="area" value={form.area} onChange={ch} placeholder="e.g. 1850 sq.ft" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <DarkInput label="Location / Landmark" name="location" value={form.location} onChange={ch} placeholder="e.g. Patia Infocity" />
            <DarkInput label="City" name="city" value={form.city} onChange={ch} placeholder="Bhubaneswar / Cuttack / Puri" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <DarkInput label="RERA Number" name="reraNumber" value={form.reraNumber} onChange={ch} placeholder="e.g. OR-BBS-2025-0012" />
            <div>
              <label className="text-xs uppercase text-gray-700 font-bold block mb-1">Target Brand</label>
              <select
                name="brand"
                value={form.brand}
                onChange={ch}
                className="w-full bg-white border border-gray-300 rounded-xl p-3 text-gray-900 text-sm outline-none focus:border-[#16A34A] focus:ring-1 focus:ring-[#16A34A]"
              >
                <option value="realtor">OD Realtor (Own Stock)</option>
                <option value="realtors">OD Realtors (Marketplace)</option>
              </select>
            </div>
          </div>

          <div className="p-4 bg-[#F8FAF9] rounded-xl border border-gray-200 space-y-3">
            <span className="text-xs text-[#0D331A] font-extrabold uppercase tracking-wider block">Direct Social Links</span>
            <div className="grid grid-cols-3 gap-2">
              <DarkInput label="Instagram Reel Link" name="instagramUrl" value={form.instagramUrl} onChange={ch} placeholder="https://instagram.com/reel/..." />
              <DarkInput label="Facebook Post Link" name="facebookUrl" value={form.facebookUrl} onChange={ch} placeholder="https://facebook.com/..." />
              <DarkInput label="WhatsApp Number" name="whatsappNumber" value={form.whatsappNumber} onChange={ch} placeholder="919437012345" />
            </div>
          </div>

          <ModalActions onClose={() => { setIsModalOpen(false); setEditingId(null); }} submitLabel={editingId ? "Save Changes" : "Publish Video Tour"} />
        </form>
      </AdminModal>

      {/* Preview Modal */}
      {previewReel && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setPreviewReel(null)}>
          <div className="relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => setPreviewReel(null)} className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center z-10 font-bold bg-white text-gray-800 shadow-md">✕</button>
            {previewReel.videoUrl?.includes("instagram.com")
              ? <iframe src={getInstagramEmbedUrl(previewReel.videoUrl) || ""} width={320} height={560} className="rounded-2xl border-none shadow-2xl" allowFullScreen />
              : <video src={previewReel.videoUrl} controls autoPlay className="w-80 rounded-2xl max-h-[560px] shadow-2xl" />}
          </div>
        </div>
      )}
    </div>
  );
}

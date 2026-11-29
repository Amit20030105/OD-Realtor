"use client";
import { MediaUploadInput } from "@/components/ui/MediaUploadInput";

import { useState, useEffect } from "react";
import { AdminModal, DarkInput, DarkTextarea, ModalActions } from "../AdminModal";
import { Pagination } from "../Pagination";
import { adminFetch } from "@/lib/api";

const PER_PAGE = 8;

export function CulturalArtsTab() {
  const [items, setItems] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({
    title: "",
    festivalName: "",
    discountTag: "Flat 10% Off",
    subtitle: "",
    description: "",
    bannerImageUrl: "",
    brand: "all",
    ctaText: "Claim Festival Offer",
    ctaLink: "/properties",
    isActive: true,
  });

  const fetchItems = async () => {
    try {
      const res = await adminFetch("/api/cultural-arts?admin=true");
      const json = await res.json();
      setItems(json.data && Array.isArray(json.data) ? json.data : (Array.isArray(json) ? json : []));
    } catch {
      setItems([]);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const paged = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const ch = (e: any) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [e.target.name]: val }));
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      title: "",
      festivalName: "",
      discountTag: "Flat 10% Off",
      subtitle: "",
      description: "",
      bannerImageUrl: "",
      brand: "all",
      ctaText: "Claim Festival Offer",
      ctaLink: "/properties",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const handleEdit = (item: any) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      festivalName: item.festivalName || "",
      discountTag: item.discountTag || "Flat 10% Off",
      subtitle: item.subtitle || "",
      description: item.description || "",
      bannerImageUrl: item.bannerImageUrl || "",
      brand: item.brand || "all",
      ctaText: item.ctaText || "Claim Festival Offer",
      ctaLink: item.ctaLink || "/properties",
      isActive: item.isActive !== false,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/cultural-arts/${editingId}` : "/api/cultural-arts";
      const method = editingId ? "PUT" : "POST";
      await adminFetch(url, {
        method,
        body: JSON.stringify(form),
      });
      fetchItems();
      setIsModalOpen(false);
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this Cultural Arts / Festival campaign?")) return;
    try {
      await adminFetch(`/api/cultural-arts/${id}`, { method: "DELETE" });
      fetchItems();
    } catch {}
  };

  const handleToggle = async (id: string) => {
    try {
      await adminFetch(`/api/cultural-arts/${id}/toggle`, { method: "PATCH" });
      fetchItems();
    } catch {}
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between relative mb-4 rounded-2xl px-6 bg-white border border-[#16A34A]/20 shadow-xs h-16">
        <div className="flex items-center gap-2">
          <span className="text-xl">🏛️</span>
          <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-wider text-[#0D331A]">
            Cultural Arts &amp; Festival Discount Campaigns
          </h2>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm transition-all active:scale-[0.97]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Festival Offer
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 rounded-2xl overflow-hidden flex flex-col justify-between bg-white border border-[#16A34A]/20 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4F9F5] border-b border-gray-200">
                <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#0D331A] w-12">#</th>
                <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#0D331A]">Festival &amp; Offer</th>
                <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#0D331A]">Discount Tag</th>
                <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#0D331A]">Brand Target</th>
                <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#0D331A]">Status</th>
                <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#0D331A] text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((item: any, i: number) => (
                <tr
                  key={item._id || i}
                  className="border-b border-gray-100 group hover:bg-emerald-50/40 transition-colors"
                >
                  <td className="px-5 py-4 text-xs font-bold text-gray-500">{(page - 1) * PER_PAGE + i + 1}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 border border-gray-200 shadow-xs">
                        {item.bannerImageUrl ? (
                          <img src={item.bannerImageUrl} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs">🛕</div>
                        )}
                      </div>
                      <div>
                        <div className="text-gray-900 font-bold text-sm">{item.title}</div>
                        <div className="text-xs text-[#B58E34] font-semibold">{item.festivalName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#B58E34]/15 text-[#9E7714] border border-[#B58E34]/30">
                      {item.discountTag}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold uppercase bg-gray-100 text-gray-700 border border-gray-200">
                      {item.brand === "all" ? "All Portals" : item.brand === "realtor" ? "OD Realtor" : "OD Realtors"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => handleToggle(item._id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        item.isActive
                          ? "bg-emerald-50 text-[#15803D] border border-emerald-200"
                          : "bg-gray-100 text-gray-500 border border-gray-200"
                      }`}
                    >
                      {item.isActive ? "● Live On Website" : "○ Inactive"}
                    </button>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-gray-400 hover:text-[#0D331A] hover:bg-emerald-50"
                        title="Edit Offer"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-red-500 hover:bg-red-50"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-24 text-center align-middle">
                    <img src="/realtor.png" alt="No data" className="mx-auto mb-4 pointer-events-none" style={{ width: 140, height: 'auto', opacity: 0.6 }} />
                    <p className="text-sm font-bold text-gray-500">No Cultural Arts or Festival offers configured yet.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4">
          <Pagination total={items.length} page={page} perPage={PER_PAGE} onPageChange={setPage} />
        </div>
      </div>

      {/* Modal */}
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingId(null); }}
        title={editingId ? "Edit Festival Discount Banner" : "Add New Festival Offer (Cultural Arts)"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <DarkInput
            label="Campaign Headline"
            name="title"
            value={form.title}
            onChange={ch}
            required
            placeholder="e.g. Mahabir Jayanti Grand Bhoomi Offer"
          />

          <div className="grid grid-cols-2 gap-3">
            <DarkInput
              label="Festival Name"
              name="festivalName"
              value={form.festivalName}
              onChange={ch}
              required
              placeholder="e.g. Rath Yatra / Diwali / Raja Parba"
            />
            <DarkInput
              label="Discount Badge / Offer Tag"
              name="discountTag"
              value={form.discountTag}
              onChange={ch}
              required
              placeholder="e.g. Flat 15% Off / Zero Registry"
            />
          </div>

          <DarkInput
            label="Subtitle / Short Summary"
            name="subtitle"
            value={form.subtitle}
            onChange={ch}
            placeholder="e.g. Special festive registry rebate on all Patia duplexes."
          />

          <DarkTextarea
            label="Detailed Offer Perks / Description"
            name="description"
            value={form.description}
            onChange={ch}
            rows={2}
            placeholder="Describe free interior package, registry fee waiver, or special gold coin vouchers..."
          />

          <MediaUploadInput
            label="Banner Background Image URL"
            name="bannerImageUrl"
            value={form.bannerImageUrl}
            onChange={ch}
            folder="od-realtor/cultural-arts"
            resourceType="image"
            placeholder="https://images.unsplash.com/photo-..."
          />

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs uppercase text-gray-700 font-bold block mb-1">Target Brand</label>
              <select
                name="brand"
                value={form.brand}
                onChange={ch}
                className="w-full bg-white border border-gray-300 rounded-xl p-3 text-gray-900 text-sm outline-none focus:border-[#16A34A] focus:ring-1 focus:ring-[#16A34A]"
              >
                <option value="all">Both Hub Portals</option>
                <option value="realtor">OD Realtor (Luxury)</option>
                <option value="realtors">OD Realtors (Market)</option>
              </select>
            </div>
            <DarkInput
              label="CTA Button Label"
              name="ctaText"
              value={form.ctaText}
              onChange={ch}
              placeholder="Claim Offer"
            />
            <DarkInput
              label="CTA Button Link"
              name="ctaLink"
              value={form.ctaLink}
              onChange={ch}
              placeholder="/properties"
            />
          </div>

          <div className="flex items-center gap-3 p-3 bg-[#F8FAF9] rounded-xl border border-gray-200">
            <input
              type="checkbox"
              id="isActive"
              name="isActive"
              checked={form.isActive}
              onChange={ch}
              className="w-4 h-4 text-[#16A34A] rounded accent-[#16A34A]"
            />
            <label htmlFor="isActive" className="text-sm font-bold text-gray-800 cursor-pointer">
              Set banner as Active on website (Hero banner section)
            </label>
          </div>

          <ModalActions
            onClose={() => { setIsModalOpen(false); setEditingId(null); }}
            submitLabel={editingId ? "Save Changes" : "Publish Festival Banner"}
          />
        </form>
      </AdminModal>
    </div>
  );
}

"use client";
import { MediaUploadInput } from "@/components/ui/MediaUploadInput";
import { useState, useEffect } from "react";
import { AdminModal, DarkInput, ModalActions } from "../AdminModal";
import { Pagination } from "../Pagination";
import { adminFetch } from "@/lib/api";

const PER_PAGE = 10;

export function AdsTab() {
  const [ads, setAds] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({ title: "", subtitle: "", imageUrl: "", linkUrl: "", active: true });

  const fetchAds = async () => {
    try {
      const res = await adminFetch("/api/ads");
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data?.data && Array.isArray(data.data) ? data.data : []);
      setAds(list);
    } catch { setAds([]); }
  };

  useEffect(() => { fetchAds(); }, []);

  const paged = ads.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const ch = (e: any) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [e.target.name]: val }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await adminFetch("/api/ads", {
        method: "POST",
        body: JSON.stringify(form)
      });
      fetchAds(); setIsModalOpen(false);
      setForm({ title: "", subtitle: "", imageUrl: "", linkUrl: "", active: true });
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this hero ad?")) return;
    try { await adminFetch(`/api/ads/${id}`, { method: "DELETE" }); fetchAds(); } catch { }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header Bar */}
      <div className="flex items-center justify-between relative mb-4 rounded-2xl px-6 bg-white border border-[#16A34A]/20 shadow-xs h-16">
        <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-wider text-[#0D331A]">
          Manage Hero Carousel Panels
        </h2>
        <div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm transition-all active:scale-[0.97]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Panel
          </button>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden flex-1 flex flex-col justify-between bg-white border border-[#16A34A]/20 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F4F9F5] border-b border-gray-200">
                {["S.No.", "Banner", "Headline", "Subtitle", "Status", "Action"].map((h, i) => (
                  <th key={i} className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wider text-[#0D331A]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((ad: any, i) => (
                <tr key={ad._id || i} className="border-b border-gray-100 group hover:bg-emerald-50/40 transition-colors">
                  <td className="px-5 py-4 text-sm font-bold text-gray-500">{i + 1}</td>
                  <td className="px-5 py-4">
                    <div className="w-16 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 border border-gray-200 shadow-xs">
                      {ad.imageUrl && <img src={ad.imageUrl} className="w-full h-full object-cover" alt="" />}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-900 font-bold text-sm">{ad.title}</td>
                  <td className="px-5 py-4 text-sm text-gray-600 max-w-[180px] truncate">{ad.subtitle}</td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      ad.active ? "bg-emerald-50 text-[#15803D] border border-emerald-200" : "bg-gray-100 text-gray-500 border border-gray-200"
                    }`}>
                      {ad.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleDelete(ad._id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-red-500 hover:bg-red-50"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {ads.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-24 text-center align-middle">
                    <img src="/realtor.png" alt="No data" className="mx-auto mb-4 pointer-events-none" style={{ width: 140, height: 'auto', opacity: 0.6 }} />
                    <p className="text-sm font-bold text-gray-500">No hero panels found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4">
          <Pagination total={ads.length} page={page} perPage={PER_PAGE} onPageChange={setPage} />
        </div>
      </div>

      <AdminModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Hero Carousel Panel">
        <form onSubmit={handleSubmit} className="space-y-4">
          <DarkInput label="Headline (shown on image)" name="title" value={form.title} onChange={ch} required placeholder="Premium Land & Properties" />
          <DarkInput label="Subtitle / Tagline" name="subtitle" value={form.subtitle} onChange={ch} placeholder="Discover prime agricultural land..." />
          <MediaUploadInput
            label="Banner Image URL"
            name="imageUrl"
            value={form.imageUrl}
            onChange={ch}
            folder="od-realtor/ads"
            resourceType="image"
            required
            placeholder="https://..."
          />
          <DarkInput label="Target Link URL (optional)" name="linkUrl" value={form.linkUrl} onChange={ch} placeholder="https://odrealtor.com/properties" />
          <div className="flex items-center gap-3 p-3 bg-[#F8FAF9] rounded-xl border border-gray-200">
            <input
              type="checkbox"
              id="adActive"
              name="active"
              checked={form.active}
              onChange={ch}
              className="w-4 h-4 text-[#16A34A] rounded accent-[#16A34A]"
            />
            <label htmlFor="adActive" className="text-sm font-bold text-gray-800 cursor-pointer">
              Set as Active (visible in hero rotation)
            </label>
          </div>
          <ModalActions onClose={() => setIsModalOpen(false)} submitLabel="Publish Panel" />
        </form>
      </AdminModal>
    </div>
  );
}

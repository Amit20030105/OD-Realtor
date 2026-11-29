"use client";
import { MediaUploadInput } from "@/components/ui/MediaUploadInput";
import { useState, useEffect } from "react";
import { AdminModal, DarkInput, ModalActions } from "../AdminModal";
import { Pagination } from "../Pagination";
import { adminFetch } from "@/lib/api";

const PER_PAGE = 10;
const AVATAR_COLORS = ["#16A34A", "#B58E34", "#2563EB", "#DC2626", "#7C3AED", "#D97706"];

function initials(name: string) {
  return name?.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2) || "??";
}

export function TeamTab() {
  const [team, setTeam] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({ name: "", role: "", email: "", phone: "", experience: "", imageUrl: "", order: "" });

  const fetchTeam = async () => {
    try {
      const res = await adminFetch("/api/team");
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data?.data && Array.isArray(data.data) ? data.data : []);
      setTeam(list);
    } catch { setTeam([]); }
  };

  useEffect(() => { fetchTeam(); }, []);

  const paged = team.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const ch = (e: any) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await adminFetch("/api/team", {
        method: "POST",
        body: JSON.stringify({ ...form, order: Number(form.order) })
      });
      fetchTeam(); setIsModalOpen(false);
      setForm({ name: "", role: "", email: "", phone: "", experience: "", imageUrl: "", order: "" });
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this team member?")) return;
    try { await adminFetch(`/api/team/${id}`, { method: "DELETE" }); fetchTeam(); } catch { }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header Bar */}
      <div className="flex items-center justify-between relative mb-4 rounded-2xl px-6 bg-white border border-[#16A34A]/20 shadow-xs h-16">
        <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-wider text-[#0D331A]">
          Manage Advisory &amp; Leadership Team
        </h2>
        <div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm transition-all active:scale-[0.97]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Member
          </button>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden flex-1 flex flex-col justify-between bg-white border border-[#16A34A]/20 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F4F9F5] border-b border-gray-200">
                {["S.No.", "Name", "Role", "Contact", "Experience", "Order", "Status", "Action"].map((h, i) => (
                  <th key={i} className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wider text-[#0D331A]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((m: any, i) => (
                <tr key={m._id || i} className="border-b border-gray-100 group hover:bg-emerald-50/40 transition-colors">
                  <td className="px-5 py-4 text-sm font-bold text-gray-500">{(page - 1) * PER_PAGE + i + 1}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex-shrink-0 overflow-hidden bg-gray-100 border border-gray-200 shadow-xs">
                        {m.imageUrl ? (
                          <img src={m.imageUrl} className="w-full h-full object-cover" alt={m.name} />
                        ) : (
                          <span className="w-full h-full flex items-center justify-center text-xs font-bold" style={{ color: AVATAR_COLORS[i % AVATAR_COLORS.length] }}>
                            {initials(m.name)}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-900 font-bold text-sm">{m.name}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-[#15803D]">{m.role}</td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">{m.email}</p>
                    {m.phone && <p className="text-xs text-gray-500 mt-0.5">{m.phone}</p>}
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-gray-700">{m.experience || "—"}</td>
                  <td className="px-5 py-4 text-sm font-extrabold text-[#B58E34]">#{m.order || (i + 1)}</td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#15803D] border border-emerald-200">
                      Active
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleDelete(m._id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-red-500 hover:bg-red-50"
                        title="Remove Member"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {team.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-24 text-center align-middle">
                    <img src="/realtor.png" alt="No data" className="mx-auto mb-4 pointer-events-none" style={{ width: 140, height: 'auto', opacity: 0.6 }} />
                    <p className="text-sm font-bold text-gray-500">No team profiles added yet</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4">
          <Pagination total={team.length} page={page} perPage={PER_PAGE} onPageChange={setPage} />
        </div>
      </div>

      <AdminModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Advisory Team Member">
        <form onSubmit={handleSubmit} className="space-y-4">
          <DarkInput label="Full Name" name="name" value={form.name} onChange={ch} required placeholder="Amit Kumar" />
          <div className="grid grid-cols-2 gap-4">
            <DarkInput label="Role / Designation" name="role" value={form.role} onChange={ch} required placeholder="Senior Real Estate Advisor" />
            <DarkInput label="Display Order" name="order" type="number" value={form.order} onChange={ch} placeholder="#1" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <DarkInput label="Email" name="email" type="email" value={form.email} onChange={ch} required placeholder="advisor@odrealtor.com" />
            <DarkInput label="Phone" name="phone" value={form.phone} onChange={ch} placeholder="+91 9437000000" />
          </div>
          <DarkInput label="Experience" name="experience" value={form.experience} onChange={ch} placeholder="12 years in Bhubaneswar Market" />
          <MediaUploadInput
            label="Profile Photo URL"
            name="imageUrl"
            value={form.imageUrl}
            onChange={ch}
            folder="od-realtor/team"
            resourceType="image"
            placeholder="https://..."
          />
          <ModalActions onClose={() => setIsModalOpen(false)} submitLabel="Save Member" />
        </form>
      </AdminModal>
    </div>
  );
}

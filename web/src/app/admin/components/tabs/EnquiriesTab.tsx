"use client";
import { useState, useEffect } from "react";
import { AdminModal } from "../AdminModal";
import { Pagination } from "../Pagination";
import { adminFetch } from "@/lib/api";

const PER_PAGE = 10;
const AVATAR_COLORS = ["#16A34A", "#B58E34", "#2563EB", "#DC2626", "#7C3AED"];

function initials(name: string) {
  return name?.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2) || "??";
}

const statusConfig: Record<string, { background: string; color: string; border: string }> = {
  New:       { background: "#FEF2F2", color: "#DC2626", border: "#FECACA" },
  Contacted: { background: "#FFFBEB", color: "#D97706", border: "#FDE68A" },
  Closed:    { background: "#F0FDF4", color: "#16A34A", border: "#BBF7D0" },
};

export function EnquiriesTab() {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<any>(null);

  const fetchEnquiries = async () => {
    try {
      const res = await adminFetch("/api/enquiries");
      const data = await res.json();
      setEnquiries(Array.isArray(data) ? data : (data.data || []));
    } catch { setEnquiries([]); }
  };

  useEffect(() => { fetchEnquiries(); }, []);

  const paged = enquiries.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this enquiry?")) return;
    try { await adminFetch(`/api/enquiries/${id}`, { method: "DELETE" }); fetchEnquiries(); } catch { }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header Bar */}
      <div className="flex items-center justify-between relative mb-4 rounded-2xl px-6 bg-white border border-[#16A34A]/20 shadow-xs h-16">
        <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-wider text-[#0D331A]">
          Manage General Enquiries
        </h2>
      </div>

      <div className="rounded-2xl overflow-hidden flex-1 flex flex-col justify-between bg-white border border-[#16A34A]/20 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F4F9F5] border-b border-gray-200">
                {["S.No.", "Name", "Phone", "Property Interest", "Message", "Status", "Action"].map((h, i) => (
                  <th key={i} className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wider text-[#0D331A]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((enq: any, i) => (
                <tr
                  key={enq._id || i}
                  className="border-b border-gray-100 group hover:bg-emerald-50/40 transition-colors cursor-pointer"
                  onClick={() => setSelected(enq)}
                >
                  <td className="px-5 py-4 text-sm font-bold text-gray-500">{(page - 1) * PER_PAGE + i + 1}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden bg-gray-100 border border-gray-200 shadow-xs">
                        <span className="text-xs font-bold" style={{ color: AVATAR_COLORS[i % AVATAR_COLORS.length] }}>
                          {initials(enq.name)}
                        </span>
                      </div>
                      <div>
                        <p className="text-gray-900 font-bold text-sm">{enq.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{enq.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-[#B58E34]">{enq.phone || "—"}</td>
                  <td className="px-5 py-4 text-sm font-medium text-gray-800 max-w-[140px] truncate">{enq.property || enq.subject || "General"}</td>
                  <td className="px-5 py-4 text-sm text-gray-600 max-w-[180px] truncate">{enq.message}</td>
                  <td className="px-5 py-4">
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block"
                      style={{
                        background: (statusConfig[enq.status] || statusConfig.New).background,
                        color: (statusConfig[enq.status] || statusConfig.New).color,
                        border: `1px solid ${(statusConfig[enq.status] || statusConfig.New).border}`
                      }}
                    >
                      {enq.status || "New"}
                    </span>
                  </td>
                  <td className="px-5 py-4" onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => handleDelete(enq._id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 text-xs px-2.5 py-1 rounded-lg border border-red-200 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {enquiries.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-24 text-center align-middle">
                    <img src="/realtor.png" alt="No data" className="mx-auto mb-4 pointer-events-none" style={{ width: 140, height: 'auto', opacity: 0.6 }} />
                    <p className="text-sm font-bold text-gray-500">No enquiries found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4">
          <Pagination total={enquiries.length} page={page} perPage={PER_PAGE} onPageChange={setPage} />
        </div>
      </div>

      {/* View Enquiry Detail Modal */}
      <AdminModal isOpen={!!selected} onClose={() => setSelected(null)} title="Enquiry Details">
        {selected && (
          <div className="space-y-4 text-gray-800">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#F8FAF9] border border-gray-200">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-base font-bold flex-shrink-0 bg-emerald-50 text-[#15803D] border border-emerald-200">
                {initials(selected.name)}
              </div>
              <div>
                <p className="text-gray-900 font-bold text-base">{selected.name}</p>
                <p className="text-sm text-gray-500">{selected.email}</p>
              </div>
            </div>
            {[
              { l: "Phone", v: selected.phone },
              { l: "Property Interest", v: selected.property || selected.subject },
              { l: "Status", v: selected.status || "New" },
            ].map(({ l, v }) => v && (
              <div key={l}>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">{l}</p>
                <p className="text-gray-900 text-sm font-semibold">{v}</p>
              </div>
            ))}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Message</p>
              <p className="text-sm p-4 rounded-xl leading-relaxed bg-[#F8FAF9] border border-gray-200 text-gray-800 font-medium">
                {selected.message}
              </p>
            </div>
            <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
              {selected.email && (
                <a
                  href={`mailto:${selected.email}`}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-50 text-[#15803D] border border-emerald-200 hover:bg-emerald-100 transition-all"
                >
                  Reply via Email
                </a>
              )}
              {selected.phone && (
                <a
                  href={`tel:${selected.phone}`}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-xs transition-all"
                >
                  Call Now
                </a>
              )}
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}

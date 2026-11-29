"use client";

import { useState, useEffect } from "react";
import { AdminModal } from "../AdminModal";
import { Pagination } from "../Pagination";
import { adminFetch } from "@/lib/api";
import { Trash2 } from "lucide-react";

const PER_PAGE = 10;

const statusConfig: Record<string, { bg: string; text: string; border: string }> = {
  New:       { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
  Contacted: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  Scheduled: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  Closed:    { bg: "bg-green-50", text: "text-green-800", border: "border-green-200" },
};

export function BuyerInterestTab() {
  const [items, setItems] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [adminNote, setAdminNote] = useState<string>("");

  const fetchItems = async () => {
    try {
      const res = await adminFetch("/api/buyer-interest");
      const json = await res.json();
      setItems(json.data && Array.isArray(json.data) ? json.data : []);
    } catch {
      setItems([]);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      await adminFetch(`/api/buyer-interest/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: newStatus, adminNote }),
      });
      fetchItems();
      if (selected && selected._id === id) {
        setSelected({ ...selected, status: newStatus, adminNote });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (e: any, id: string) => {
    e.stopPropagation();
    if (!window.confirm("Delete this buyer interest lead?")) return;
    try {
      await adminFetch(`/api/buyer-interest/${id}`, { method: "DELETE" });
      fetchItems();
      setSelected(null);
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = filterStatus === "All" ? items : items.filter((it) => it.status === filterStatus);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="space-y-4">
      {/* Table Container (Meta Fab Standard) */}
      <div className="bg-white border border-[#dce5ee] rounded-2xl overflow-hidden shadow-xs">
        {/* Table Top Header Action Bar with Filters */}
        <div className="p-3.5 sm:px-5 sm:py-3 border-b border-[#dce5ee] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm sm:text-[15px] font-semibold text-[#0b2342]">
              Buyer Interest Inquiries
            </h2>
            <span className="text-xs text-[#627287]">({filtered.length} leads)</span>
          </div>

          <div className="flex items-center gap-1.5">
            {["All", "New", "Contacted", "Scheduled", "Closed"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setFilterStatus(st);
                  setPage(1);
                }}
                className={`h-7 px-2.5 rounded-md text-[11.5px] font-semibold cursor-pointer transition-colors ${
                  filterStatus === st
                    ? "bg-[#15803D] text-white border border-[#15803D]"
                    : "bg-white border border-[#dce5ee] text-[#0b2342] hover:bg-[#eaf3fb]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr className="bg-[#f4f8fc] border-b border-[#dce5ee] text-[10.5px] uppercase tracking-wider text-[#627287]">
                <th className="py-2.5 px-3.5 font-bold w-12">#</th>
                <th className="py-2.5 px-3.5 font-bold">Buyer Name</th>
                <th className="py-2.5 px-3.5 font-bold">Contact Phone</th>
                <th className="py-2.5 px-3.5 font-bold">Property Eyeing</th>
                <th className="py-2.5 px-3.5 font-bold">Visit Date</th>
                <th className="py-2.5 px-3.5 font-bold">Status</th>
                <th className="py-2.5 px-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((item: any, i) => {
                const badge = statusConfig[item.status] || statusConfig.New;
                return (
                  <tr
                    key={item._id || i}
                    className="border-b border-[#dce5ee]/60 hover:bg-[#f8fbfe] transition-colors cursor-pointer"
                    onClick={() => {
                      setSelected(item);
                      setAdminNote(item.adminNote || "");
                    }}
                  >
                    <td className="py-2.5 px-3.5 text-[#627287] font-mono text-[11.5px]">
                      {(page - 1) * PER_PAGE + i + 1}
                    </td>
                    <td className="py-2.5 px-3.5">
                      <div className="font-semibold text-[#0b2342] text-[13px]">{item.fullName}</div>
                      {item.email && <div className="text-[11px] text-[#627287] mt-0.5">{item.email}</div>}
                    </td>
                    <td className="py-2.5 px-3.5">
                      <a
                        href={`tel:${item.phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[#145da0] font-semibold hover:underline"
                      >
                        {item.phone}
                      </a>
                    </td>
                    <td className="py-2.5 px-3.5">
                      <div className="font-medium text-[#17283d]">{item.propertyTitle}</div>
                      {item.propertyPrice && (
                        <div className="text-[11px] font-bold text-[#15803D]">{item.propertyPrice}</div>
                      )}
                    </td>
                    <td className="py-2.5 px-3.5 text-[#627287]">
                      {item.visitDate ? new Date(item.visitDate).toLocaleDateString() : "Flexible"}
                    </td>
                    <td className="py-2.5 px-3.5">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${badge.bg} ${badge.text} ${badge.border}`}
                      >
                        {item.status || "New"}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center gap-1.5">
                        <select
                          value={item.status || "New"}
                          onChange={(e) => handleStatusUpdate(item._id, e.target.value)}
                          className="h-7 border border-[#dce5ee] rounded-md px-2 text-[11.5px] bg-white text-[#0b2342] font-medium outline-none"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Scheduled">Scheduled</option>
                          <option value="Closed">Closed</option>
                        </select>
                        <button
                          type="button"
                          onClick={(e) => handleDelete(e, item._id)}
                          className="p-1 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-600 cursor-pointer transition-colors"
                          title="Delete Lead"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {paged.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#627287]">
                    No buyer inquiries found in this view.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination total={filtered.length} perPage={PER_PAGE} page={page} onPageChange={setPage} />
      </div>

      {/* Row Detail Modal (Meta Fab Standard) */}
      {selected && (
        <AdminModal
          isOpen={Boolean(selected)}
          onClose={() => setSelected(null)}
          title="Buyer Lead Details"
          subtitle={`Submitted for ${selected.propertyTitle || "Property Walkthrough"}`}
        >
          <div className="space-y-3.5 text-[13px]">
            <div className="grid grid-cols-2 gap-3 bg-[#f8fbfe] p-3.5 rounded-xl border border-[#dce5ee]">
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Buyer Full Name</span>
                <span className="font-semibold text-[#0b2342] text-sm">{selected.fullName}</span>
              </div>
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Phone Number</span>
                <a href={`tel:${selected.phone}`} className="font-semibold text-[#145da0] text-sm hover:underline">
                  {selected.phone}
                </a>
              </div>
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Email</span>
                <span className="text-[#17283d]">{selected.email || "Not specified"}</span>
              </div>
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Preferred Visit Date</span>
                <span className="text-[#15803D] font-semibold">
                  {selected.visitDate ? new Date(selected.visitDate).toLocaleDateString() : "Flexible / To Discuss"}
                </span>
              </div>
            </div>

            <div className="bg-[#f8fbfe] p-3.5 rounded-xl border border-[#dce5ee]">
              <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Target Property</span>
              <div className="font-semibold text-[#0b2342] text-sm mt-0.5">{selected.propertyTitle}</div>
              {selected.propertyPrice && (
                <div className="text-xs font-bold text-[#15803D] mt-0.5">Budget / Price: {selected.propertyPrice}</div>
              )}
            </div>

            {selected.message && (
              <div className="bg-[#f8fbfe] p-3.5 rounded-xl border border-[#dce5ee]">
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Buyer Message</span>
                <p className="mt-1 text-[#17283d]">{selected.message}</p>
              </div>
            )}

            <div>
              <span className="text-[11px] font-bold text-[#40536a] uppercase tracking-wider block mb-1">
                Admin Follow-up Note
              </span>
              <textarea
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
                rows={2}
                placeholder="Called buyer on 28 Nov, confirmed site visit for Saturday..."
                className="w-full border border-[#d7e1eb] rounded-lg p-2.5 text-[13px] bg-white text-[#17283d] outline-none transition-all focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D]/20 resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#dce5ee]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#627287]">Status:</span>
                <select
                  value={selected.status || "New"}
                  onChange={(e) => handleStatusUpdate(selected._id, e.target.value)}
                  className="h-8 border border-[#dce5ee] rounded-md px-2 text-xs bg-white text-[#0b2342] font-medium outline-none"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStatusUpdate(selected._id, selected.status || "New")}
                  className="px-3.5 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#0f5b2b] text-white text-xs font-semibold shadow-xs cursor-pointer transition-colors"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </AdminModal>
      )}
    </div>
  );
}

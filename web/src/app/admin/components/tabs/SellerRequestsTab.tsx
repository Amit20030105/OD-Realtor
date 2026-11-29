"use client";

import { useState, useEffect } from "react";
import { AdminModal } from "../AdminModal";
import { Pagination } from "../Pagination";
import { adminFetch } from "@/lib/api";
import { Trash2, CheckCircle2, XCircle } from "lucide-react";

const PER_PAGE = 10;

const statusConfig: Record<string, { bg: string; text: string; border: string }> = {
  Pending:  { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  Approved: { bg: "bg-green-50", text: "text-green-800", border: "border-green-200" },
  Rejected: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
};

export function SellerRequestsTab() {
  const [items, setItems] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [adminNote, setAdminNote] = useState<string>("");

  const fetchItems = async () => {
    try {
      const res = await adminFetch("/api/seller-requests");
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
      await adminFetch(`/api/seller-requests/${id}/status`, {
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
    if (!window.confirm("Delete this seller listing request?")) return;
    try {
      await adminFetch(`/api/seller-requests/${id}`, { method: "DELETE" });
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
      <div className="bg-white border border-[#dce5ee] rounded-2xl overflow-hidden shadow-xs">
        <div className="p-3.5 sm:px-5 sm:py-3 border-b border-[#dce5ee] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm sm:text-[15px] font-semibold text-[#0b2342]">
              Seller Listing Requests (Review &amp; Approval)
            </h2>
            <span className="text-xs text-[#627287]">({filtered.length} submissions)</span>
          </div>

          <div className="flex items-center gap-1.5">
            {["All", "Pending", "Approved", "Rejected"].map((st) => (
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
                <th className="py-2.5 px-3.5 font-bold">Seller Name</th>
                <th className="py-2.5 px-3.5 font-bold">Contact Phone</th>
                <th className="py-2.5 px-3.5 font-bold">Property Type</th>
                <th className="py-2.5 px-3.5 font-bold">Location</th>
                <th className="py-2.5 px-3.5 font-bold">Asking Price</th>
                <th className="py-2.5 px-3.5 font-bold">Status</th>
                <th className="py-2.5 px-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((item: any, i) => {
                const badge = statusConfig[item.status] || statusConfig.Pending;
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
                      <span className="font-medium text-[#17283d]">{item.propertyType}</span>
                      {item.bhk && <span className="ml-1 text-[11px] text-[#627287]">({item.bhk})</span>}
                    </td>
                    <td className="py-2.5 px-3.5 text-[#627287]">
                      {item.location}, {item.city || "Bhubaneswar"}
                    </td>
                    <td className="py-2.5 px-3.5 font-bold text-[#15803D]">
                      {item.askingPriceDisplay || `₹${item.askingPrice?.toLocaleString("en-IN")}`}
                    </td>
                    <td className="py-2.5 px-3.5">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${badge.bg} ${badge.text} ${badge.border}`}
                      >
                        {item.status || "Pending"}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center gap-1.5">
                        {item.status !== "Approved" && (
                          <button
                            type="button"
                            onClick={() => handleStatusUpdate(item._id, "Approved")}
                            title="Approve & Publish to Marketplace"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#15803D] hover:bg-[#0f5b2b] text-white text-[11px] font-semibold cursor-pointer transition-colors"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            Approve
                          </button>
                        )}
                        {item.status !== "Rejected" && (
                          <button
                            type="button"
                            onClick={() => handleStatusUpdate(item._id, "Rejected")}
                            title="Reject Submission"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-[11px] font-semibold cursor-pointer transition-colors"
                          >
                            <XCircle className="w-3 h-3" />
                            Reject
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={(e) => handleDelete(e, item._id)}
                          className="p-1 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-600 cursor-pointer transition-colors"
                          title="Delete Request"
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
                  <td colSpan={8} className="py-12 text-center text-[#627287]">
                    No seller listing requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination total={filtered.length} perPage={PER_PAGE} page={page} onPageChange={setPage} />
      </div>

      {selected && (
        <AdminModal
          isOpen={Boolean(selected)}
          onClose={() => setSelected(null)}
          title="Seller Listing Review"
          subtitle={`Owner submission for ${selected.propertyType} in ${selected.location}`}
        >
          <div className="space-y-3.5 text-[13px]">
            <div className="grid grid-cols-2 gap-3 bg-[#f8fbfe] p-3.5 rounded-xl border border-[#dce5ee]">
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Owner / Seller</span>
                <span className="font-semibold text-[#0b2342] text-sm">{selected.fullName}</span>
              </div>
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Contact Phone</span>
                <a href={`tel:${selected.phone}`} className="font-semibold text-[#145da0] text-sm hover:underline">
                  {selected.phone}
                </a>
              </div>
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Email</span>
                <span className="text-[#17283d]">{selected.email || "None"}</span>
              </div>
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Submission Date</span>
                <span className="text-[#627287]">{selected.createdAt ? new Date(selected.createdAt).toLocaleDateString() : "-"}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 bg-[#f8fbfe] p-3.5 rounded-xl border border-[#dce5ee]">
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Property Type</span>
                <span className="font-semibold text-[#0b2342]">{selected.propertyType}</span>
              </div>
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Asking Price</span>
                <span className="font-bold text-[#15803D] text-sm">
                  {selected.askingPriceDisplay || `₹${selected.askingPrice?.toLocaleString("en-IN")}`}
                </span>
              </div>
              <div>
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Area</span>
                <span className="text-[#17283d]">{selected.area ? `${selected.area} sq.ft` : "Not specified"}</span>
              </div>
              <div className="col-span-3 pt-1 border-t border-[#dce5ee]">
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Full Address</span>
                <span className="font-medium text-[#0b2342]">{selected.location}, {selected.city}</span>
              </div>
            </div>

            {selected.description && (
              <div className="bg-[#f8fbfe] p-3.5 rounded-xl border border-[#dce5ee]">
                <span className="text-[10.5px] text-[#627287] uppercase font-bold block">Description</span>
                <p className="mt-1 text-[#17283d]">{selected.description}</p>
              </div>
            )}

            <div>
              <span className="text-[11px] font-bold text-[#40536a] uppercase tracking-wider block mb-1">
                Admin Verification Notes
              </span>
              <textarea
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
                rows={2}
                placeholder="Verified BDA approval, clean title, called owner..."
                className="w-full border border-[#d7e1eb] rounded-lg p-2.5 text-[13px] bg-white text-[#17283d] outline-none transition-all focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D]/20 resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#dce5ee]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#627287]">Current:</span>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${(statusConfig[selected.status] || statusConfig.Pending).bg} ${(statusConfig[selected.status] || statusConfig.Pending).text} ${(statusConfig[selected.status] || statusConfig.Pending).border}`}
                >
                  {selected.status}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStatusUpdate(selected._id, "Approved")}
                  className="px-3.5 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#0f5b2b] text-white text-xs font-semibold shadow-xs cursor-pointer transition-colors"
                >
                  Approve &amp; Publish
                </button>
                <button
                  type="button"
                  onClick={() => handleStatusUpdate(selected._id, "Rejected")}
                  className="px-3.5 py-1.5 rounded-lg border border-[#dce5ee] text-[#627287] hover:bg-gray-50 text-xs font-semibold cursor-pointer transition-colors"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </AdminModal>
      )}
    </div>
  );
}

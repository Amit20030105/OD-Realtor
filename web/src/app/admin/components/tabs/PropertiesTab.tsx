"use client";
import { MediaUploadInput } from "@/components/ui/MediaUploadInput";

import { useState, useEffect } from "react";
import { AdminModal, DarkInput, DarkTextarea, DarkSelect, ModalActions } from "../AdminModal";
import { Pagination } from "../Pagination";
import { adminFetch } from "@/lib/api";
import { Plus, Pencil, Trash2, Building2 } from "lucide-react";

const PER_PAGE = 10;

export function PropertiesTab() {
  const [properties, setProperties] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [brandFilter, setBrandFilter] = useState<"all" | "realtor" | "realtors">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "Available" | "Sold Out">("all");

  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "Residential",
    price: "",
    location: "",
    area: "",
    phone: "",
    brand: "realtor",
    status: "Available",
    imageUrl: "",
  });

  const fetchProperties = async () => {
    try {
      const res = await adminFetch("/api/properties?status=all");
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data?.data && Array.isArray(data.data) ? data.data : []);
      setProperties(list);
    } catch {
      setProperties([]);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const filtered = properties.filter((p) => {
    if (brandFilter !== "all" && p.brand !== brandFilter) return false;
    if (statusFilter === "Sold Out" && !(p.status === "Sold" || p.status === "Sold Out")) return false;
    if (statusFilter === "Available" && (p.status === "Sold" || p.status === "Sold Out")) return false;
    return true;
  });

  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleToggleSold = async (e: any, p: any) => {
    e.stopPropagation();
    const isCurrentlySold = p.status === "Sold" || p.status === "Sold Out";
    const nextStatus = isCurrentlySold ? "Available" : "Sold Out";
    try {
      await adminFetch(`/api/properties/${p._id}`, {
        method: "PUT",
        body: JSON.stringify({ ...p, status: nextStatus }),
      });
      fetchProperties();
    } catch {}
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      type: "Residential",
      price: "",
      location: "",
      area: "",
      phone: "",
      brand: brandFilter !== "all" ? brandFilter : "realtor",
      status: "Available",
      imageUrl: "",
    });
    setIsModalOpen(true);
  };

  const handleEdit = (e: any, p: any) => {
    e.stopPropagation();
    setEditingId(p._id);
    setForm({
      title: p.title || "",
      description: p.description || "",
      type: p.type || "Residential",
      price: String(p.price || ""),
      location: p.location || "",
      area: p.area || "",
      phone: p.phone || p.sellerContact?.phone || "",
      brand: p.brand || "realtor",
      status: p.status || "Available",
      imageUrl: p.imageUrl || (p.imageUrls && p.imageUrls[0]) || "",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/properties/${editingId}` : "/api/properties";
      const method = editingId ? "PUT" : "POST";
      await adminFetch(url, {
        method,
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          city: form.location ? form.location.split(",").pop()?.trim() || "Bhubaneswar" : "Bhubaneswar",
          brand: form.brand || "realtor",
        }),
      });
      fetchProperties();
      setIsModalOpen(false);
      setEditingId(null);
      setForm({
        title: "",
        description: "",
        type: "Residential",
        price: "",
        location: "",
        area: "",
        phone: "",
        brand: "realtor",
        status: "Available",
        imageUrl: "",
      });
    } catch {}
  };

  const handleDelete = async (e: any, id: string) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this property?")) return;
    try {
      await adminFetch(`/api/properties/${id}`, { method: "DELETE" });
      fetchProperties();
    } catch {}
  };

  const ch = (e: any) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="space-y-4">
      {/* ── Table Card (Standard Enterprise Design) ── */}
      <div className="bg-white border border-[#dce5ee] rounded-2xl overflow-hidden shadow-xs">
        {/* Table Top Header Action Bar with Dual Brand Tabs & Sold Filter */}
        <div className="p-3.5 sm:px-5 sm:py-3.5 border-b border-[#dce5ee] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Brand Filter Tabs */}
            <div className="flex items-center gap-1 bg-[#f4f8fc] p-1 rounded-xl border border-[#dce5ee]">
              <button
                type="button"
                onClick={() => { setBrandFilter("all"); setPage(1); }}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  brandFilter === "all"
                    ? "bg-white text-[#0b2342] shadow-xs border border-[#dce5ee]"
                    : "text-[#627287] hover:text-[#0b2342]"
                }`}
              >
                All Properties
              </button>
              <button
                type="button"
                onClick={() => { setBrandFilter("realtor"); setPage(1); }}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                  brandFilter === "realtor"
                    ? "bg-[#FCF9EE] text-[#B58E34] shadow-xs border border-[#C9A84C]/40"
                    : "text-[#627287] hover:text-[#B58E34]"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#B58E34]" />
                OD Realtor (Developer)
              </button>
              <button
                type="button"
                onClick={() => { setBrandFilter("realtors"); setPage(1); }}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                  brandFilter === "realtors"
                    ? "bg-[#F0FDF4] text-[#16A34A] shadow-xs border border-[#16A34A]/40"
                    : "text-[#627287] hover:text-[#16A34A]"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                OD Realtors (Marketplace)
              </button>
            </div>

            {/* Status Filter Tabs */}
            <div className="flex items-center gap-1 bg-[#f4f8fc] p-1 rounded-xl border border-[#dce5ee]">
              <button
                type="button"
                onClick={() => { setStatusFilter("all"); setPage(1); }}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${
                  statusFilter === "all"
                    ? "bg-white text-[#0b2342] shadow-xs"
                    : "text-[#627287]"
                }`}
              >
                All Status
              </button>
              <button
                type="button"
                onClick={() => { setStatusFilter("Available"); setPage(1); }}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${
                  statusFilter === "Available"
                    ? "bg-emerald-50 text-emerald-700 shadow-xs border border-emerald-200"
                    : "text-[#627287]"
                }`}
              >
                Available
              </button>
              <button
                type="button"
                onClick={() => { setStatusFilter("Sold Out"); setPage(1); }}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${
                  statusFilter === "Sold Out"
                    ? "bg-red-50 text-red-600 shadow-xs border border-red-200"
                    : "text-[#627287]"
                }`}
              >
                Sold Out
              </button>
            </div>

            <span className="text-xs text-[#627287] font-medium ml-1">
              ({filtered.length} units)
            </span>
          </div>

          <div>
            <button
              type="button"
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#0f5b2b] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Property
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr className="bg-[#f4f8fc] border-b border-[#dce5ee] text-[10.5px] uppercase tracking-wider text-[#627287]">
                <th className="py-2.5 px-3.5 font-bold w-12">#</th>
                <th className="py-2.5 px-3.5 font-bold w-14">Image</th>
                <th className="py-2.5 px-3.5 font-bold">Portal / Brand</th>
                <th className="py-2.5 px-3.5 font-bold">Property Details</th>
                <th className="py-2.5 px-3.5 font-bold">Category</th>
                <th className="py-2.5 px-3.5 font-bold">Location</th>
                <th className="py-2.5 px-3.5 font-bold">Price</th>
                <th className="py-2.5 px-3.5 font-bold">Sale Status</th>
                <th className="py-2.5 px-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((p: any, i) => (
                <tr
                  key={p._id || i}
                  className="border-b border-[#dce5ee]/60 hover:bg-[#f8fbfe] transition-colors cursor-pointer"
                  onClick={(e) => handleEdit(e, p)}
                >
                  <td className="py-2.5 px-3.5 font-mono text-[#627287] text-[11.5px]">
                    {(page - 1) * PER_PAGE + i + 1}
                  </td>
                  <td className="py-2.5 px-3.5">
                    <div className="w-10 h-8 rounded-lg overflow-hidden bg-[#eaf3fb] border border-[#dce5ee] flex items-center justify-center">
                      {p.imageUrl ? (
                        <img src={p.imageUrl} className="w-full h-full object-cover" alt="" />
                      ) : (
                        <Building2 className="w-4 h-4 text-[#15803D]" />
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 px-3.5">
                    {p.brand === "realtors" ? (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F0FDF4] text-[#16A34A] border border-[#16A34A]/30">
                        OD Realtors
                      </span>
                    ) : (
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#FCF9EE] text-[#B58E34] border border-[#C9A84C]/40">
                        OD Realtor
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3.5">
                    <div className="font-semibold text-[#0b2342] text-[13px]">{p.title}</div>
                    <div className="text-[11.5px] text-[#627287] mt-0.5 max-w-[220px] truncate">
                      {p.description || "Verified residential property"}
                    </div>
                  </td>
                  <td className="py-2.5 px-3.5">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#eaf3fb] text-[#145da0] border border-[#dce5ee]">
                      {p.type || "Residential"}
                    </span>
                  </td>
                  <td className="py-2.5 px-3.5 text-[#17283d] font-medium">{p.location}</td>
                  <td className="py-2.5 px-3.5 font-bold text-[#15803D]">
                    ₹{p.price?.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3.5">
                    {/* 1-Click Sold Toggle Button for both Realtor and Realtors */}
                    <button
                      type="button"
                      onClick={(e) => handleToggleSold(e, p)}
                      title={p.status === "Sold" || p.status === "Sold Out" ? "Click to Mark Available" : "Click to Mark as Sold Out"}
                      className={`text-[10.5px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full cursor-pointer transition-all border ${
                        p.status === "Sold" || p.status === "Sold Out"
                          ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                      }`}
                    >
                      {p.status === "Sold" || p.status === "Sold Out" ? "• Sold Out" : "• Available"}
                    </button>
                  </td>
                  <td className="py-2.5 px-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => handleEdit(e, p)}
                        className="p-1 rounded-lg border border-[#dce5ee] bg-white hover:bg-[#eaf3fb] text-[#145da0] cursor-pointer transition-colors"
                        title="Edit Property"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleDelete(e, p._id)}
                        className="p-1 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-600 cursor-pointer transition-colors"
                        title="Delete Property"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-[#627287]">
                    No properties match your filter selection.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Attached Pagination Footer */}
        <Pagination
          total={filtered.length}
          perPage={PER_PAGE}
          page={page}
          onPageChange={setPage}
        />
      </div>

      {/* ── Add / Edit Property Modal ── */}
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingId(null);
        }}
        title={editingId ? "Edit Property Listing" : "Add New Property"}
        subtitle="Configure inventory specs for OD Realtor (Developer) or OD Realtors (Marketplace)."
      >
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Brand Selection Dropdown */}
          <DarkSelect label="Portal / Brand Assignment" name="brand" value={form.brand} onChange={ch}>
            <option value="realtor">OD REALTOR (Developer Luxury — Flats, Villas, Duplexes, Land)</option>
            <option value="realtors">OD REALTORS (Open Marketplace — Resale Flats, Plots, Buildings, Duplexes)</option>
          </DarkSelect>

          <DarkInput label="Property Title" name="title" value={form.title} onChange={ch} required placeholder="e.g. Skyline Luxury Villa" />

          <div className="grid grid-cols-2 gap-3">
            <DarkSelect label="Property Type" name="type" value={form.type} onChange={ch}>
              <option value="Residential">Residential</option>
              <option value="Apartment">Apartment / Flat</option>
              <option value="Villa">Villa</option>
              <option value="Land">Land / Plot</option>
              <option value="Commercial">Commercial</option>
            </DarkSelect>
            <DarkSelect label="Sale Status" name="status" value={form.status} onChange={ch}>
              <option value="Available">Available (Active Listing)</option>
              <option value="Sold Out">Sold Out (Marked Sold)</option>
              <option value="Pending">Pending Verification</option>
              <option value="Archived">Archived</option>
            </DarkSelect>
          </div>

          <DarkInput label="Price (₹)" name="price" type="number" value={form.price} onChange={ch} required placeholder="5000000" />
          <DarkInput label="Location" name="location" value={form.location} onChange={ch} required placeholder="Patia, Bhubaneswar" />

          <div className="grid grid-cols-2 gap-3">
            <DarkInput label="Area (sqft / acres)" name="area" value={form.area} onChange={ch} placeholder="2400 sqft" />
            <DarkInput label="Contact Phone" name="phone" value={form.phone} onChange={ch} placeholder="+91 9437000000" />
          </div>

          <MediaUploadInput
            label="Cover Image URL"
            name="imageUrl"
            value={form.imageUrl}
            onChange={ch}
            folder="od-realtor/properties"
            resourceType="image"
            placeholder="https://..."
          />
          <DarkTextarea label="Description" name="description" value={form.description} onChange={ch} rows={3} placeholder="Brief summary of amenities, approvals and specs..." />

          <ModalActions
            onClose={() => {
              setIsModalOpen(false);
              setEditingId(null);
            }}
            submitLabel={editingId ? "Save Changes" : "Save Property"}
          />
        </form>
      </AdminModal>
    </div>
  );
}

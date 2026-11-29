"use client";
import { MediaUploadInput } from "@/components/ui/MediaUploadInput";
import { useState, useEffect } from "react";
import { AdminModal, DarkInput, DarkTextarea, ModalActions } from "../AdminModal";
import { Pagination } from "../Pagination";
import { adminFetch } from "@/lib/api";

const PER_PAGE = 10;

export function BlogsTab() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({ title: "", content: "", author: "", tag: "", imageUrl: "", status: "Published" });

  const fetchBlogs = async () => {
    try {
      const res = await adminFetch("/api/blogs");
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data?.data && Array.isArray(data.data) ? data.data : []);
      setBlogs(list);
    } catch { setBlogs([]); }
  };

  useEffect(() => { fetchBlogs(); }, []);

  const paged = blogs.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const ch = (e: any) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await adminFetch("/api/blogs", {
        method: "POST",
        body: JSON.stringify(form)
      });
      fetchBlogs(); setIsModalOpen(false);
      setForm({ title: "", content: "", author: "", tag: "", imageUrl: "", status: "Published" });
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this blog article?")) return;
    try { await adminFetch(`/api/blogs/${id}`, { method: "DELETE" }); fetchBlogs(); } catch { }
  };

  const avatarBg = ["#16A34A", "#B58E34", "#2563EB", "#DC2626"];

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header Bar */}
      <div className="flex items-center justify-between relative mb-4 rounded-2xl px-6 bg-white border border-[#16A34A]/20 shadow-xs h-16">
        <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-wider text-[#0D331A]">
          Manage Market Insights &amp; Blogs
        </h2>
        <div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm transition-all active:scale-[0.97]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Blog
          </button>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden flex-1 flex flex-col justify-between bg-white border border-[#16A34A]/20 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F4F9F5] border-b border-gray-200">
                {["S.No.", "Title", "Tag", "Author", "Status", "Action"].map((h, i) => (
                  <th key={i} className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wider text-[#0D331A]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((b: any, i) => (
                <tr key={b._id || i} className="border-b border-gray-100 group hover:bg-emerald-50/40 transition-colors">
                  <td className="px-5 py-4 text-sm font-bold text-gray-500">{(page - 1) * PER_PAGE + i + 1}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex-shrink-0 overflow-hidden bg-gray-100 border border-gray-200 shadow-xs">
                        {b.imageUrl ? (
                          <img src={b.imageUrl} className="w-full h-full object-cover" alt="" />
                        ) : (
                          <span className="w-full h-full flex items-center justify-center text-xs font-bold text-gray-600">
                            {b.title?.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-900 font-bold text-sm max-w-[240px] truncate">{b.title}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 text-gray-700 border border-gray-200">
                      {b.tag || "General"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-gray-700">{b.author}</td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      b.status === "Published" ? "bg-emerald-50 text-[#15803D] border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}>
                      {b.status || "Published"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleDelete(b._id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-red-500 hover:bg-red-50"
                        title="Delete Article"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {blogs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-24 text-center align-middle">
                    <img src="/realtor.png" alt="No data" className="mx-auto mb-4 pointer-events-none" style={{ width: 140, height: 'auto', opacity: 0.6 }} />
                    <p className="text-sm font-bold text-gray-500">No blog articles found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4">
          <Pagination total={blogs.length} page={page} perPage={PER_PAGE} onPageChange={setPage} />
        </div>
      </div>

      <AdminModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Publish New Blog Article">
        <form onSubmit={handleSubmit} className="space-y-4">
          <DarkInput label="Blog Title" name="title" value={form.title} onChange={ch} required placeholder="How to choose the right property in Bhubaneswar..." />
          <div className="grid grid-cols-2 gap-4">
            <DarkInput label="Author Name" name="author" value={form.author} onChange={ch} required placeholder="Amit Kumar" />
            <DarkInput label="Tag / Category" name="tag" value={form.tag} onChange={ch} placeholder="Buying guide, Market Trends..." />
          </div>
          <MediaUploadInput
            label="Cover Image URL"
            name="imageUrl"
            value={form.imageUrl}
            onChange={ch}
            folder="od-realtor/blogs"
            resourceType="image"
            placeholder="https://..."
          />
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-1.5">Status</label>
            <div className="flex gap-3">
              {["Published", "Draft"].map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, status: s }))}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    form.status === s
                      ? "bg-[#16A34A] text-white shadow-xs"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <DarkTextarea label="Blog Content" name="content" value={form.content} onChange={ch} rows={5} required placeholder="Write your blog content here..." />
          <ModalActions onClose={() => setIsModalOpen(false)} submitLabel="Publish Blog" />
        </form>
      </AdminModal>
    </div>
  );
}

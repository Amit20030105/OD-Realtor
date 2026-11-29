"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  total: number;
  page: number;
  perPage: number;
  onPageChange: (p: number) => void;
}

export function Pagination({ total, page, perPage, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const start = total === 0 ? 0 : (page - 1) * perPage + 1;
  const end = Math.min(total, page * perPage);

  return (
    <div className="px-4 py-2.5 border-t border-[#dce5ee] bg-[#f8fbfe] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#627287]">
      <div className="flex items-center gap-2">
        <span>
          Showing <strong className="text-[#0b2342] font-semibold">{start}</strong>–<strong className="text-[#0b2342] font-semibold">{end}</strong> of{" "}
          <strong className="text-[#0b2342] font-semibold">{total}</strong> records
        </span>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="h-7 px-2 rounded-md border border-[#dce5ee] bg-white text-[#0b2342] hover:bg-[#eaf3fb] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed inline-flex items-center transition-colors"
          title="Previous Page"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .slice(Math.max(0, page - 3), Math.min(totalPages, page + 2))
          .map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`h-7 min-w-[28px] px-2 rounded-md text-[11.5px] font-semibold cursor-pointer transition-colors ${
                p === page
                  ? "bg-[#15803D] text-white border border-[#15803D]"
                  : "bg-white border border-[#dce5ee] text-[#0b2342] hover:bg-[#eaf3fb]"
              }`}
            >
              {p}
            </button>
          ))}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="h-7 px-2 rounded-md border border-[#dce5ee] bg-white text-[#0b2342] hover:bg-[#eaf3fb] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed inline-flex items-center transition-colors"
          title="Next Page"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

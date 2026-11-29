"use client";

import { AnimatePresence, motion } from "framer-motion";
import React, { ReactNode, useState, useRef, useEffect } from "react";
import { X } from "lucide-react";

export function AdminModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "max-w-xl",
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  maxWidth?: string;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0b2342]/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full ${maxWidth} bg-white border border-[#dce5ee] rounded-2xl shadow-2xl overflow-hidden my-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#dce5ee] bg-[#f8fbfe] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-[16px] font-semibold text-[#0b2342]">{title}</h3>
                {subtitle && <p className="text-[11.5px] text-[#627287] mt-0.5">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-1.5 rounded-lg border border-[#dce5ee] bg-white text-[#627287] hover:text-[#0b2342] hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 max-h-[82vh] overflow-y-auto text-[13px]">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// Meta Fab standard input styles
export const inputCls =
  "w-full h-[36px] border border-[#d7e1eb] rounded-lg px-3 text-[13px] bg-white text-[#17283d] outline-none transition-all focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D]/20";
export const labelCls = "text-[11px] font-bold text-[#40536a] uppercase tracking-wider mb-1 block";

export function DarkInput({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      <input {...props} className={inputCls} />
    </div>
  );
}

export function DarkTextarea({
  label,
  rows = 3,
  ...props
}: { label: string; rows?: number } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      <textarea
        rows={rows}
        {...props}
        className="w-full border border-[#d7e1eb] rounded-lg p-2.5 text-[13px] bg-white text-[#17283d] outline-none transition-all focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D]/20 resize-none"
      />
    </div>
  );
}

export function DarkSelect({ label, children, value, onChange, ...props }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const options: { value: string; label: string }[] = [];
  React.Children.forEach(children, (child) => {
    if (React.isValidElement<any>(child) && child.type === "option") {
      options.push({
        value: child.props.value !== undefined ? child.props.value : child.props.children,
        label: child.props.children,
      });
    }
  });

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      <label className={labelCls}>{label}</label>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={inputCls + " flex justify-between items-center cursor-pointer select-none"}
      >
        <span className="truncate">{selectedOption?.label || "Select..."}</span>
        <svg
          className={`w-3.5 h-3.5 text-[#627287] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 mt-1.5 rounded-lg overflow-hidden z-50 bg-white border border-[#dce5ee] shadow-lg max-h-56 overflow-y-auto"
          >
            {options.map((opt, i) => (
              <div
                key={i}
                onClick={() => {
                  if (onChange) onChange({ target: { value: opt.value } });
                  setIsOpen(false);
                }}
                className={`px-3 py-2 cursor-pointer transition-colors text-[12.5px] font-medium ${
                  value === opt.value
                    ? "bg-[#eaf3fb] text-[#145da0] font-semibold"
                    : "text-[#17283d] hover:bg-[#f8fbfe]"
                }`}
              >
                {opt.label}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ModalActions({
  onClose,
  submitLabel = "Save Changes",
}: {
  onClose: () => void;
  submitLabel?: string;
}) {
  return (
    <div className="flex justify-end gap-2 pt-3 border-t border-[#dce5ee]">
      <button
        type="button"
        onClick={onClose}
        className="px-3.5 py-1.5 rounded-lg border border-[#dce5ee] text-[#627287] hover:bg-gray-50 text-xs font-semibold cursor-pointer transition-colors"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="px-4 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#0f5b2b] text-white text-xs font-semibold shadow-xs cursor-pointer transition-colors"
      >
        {submitLabel}
      </button>
    </div>
  );
}

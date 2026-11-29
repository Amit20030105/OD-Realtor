'use client';

import React, { useId, useRef, useState } from 'react';
import { Upload, Loader2, CheckCircle2, AlertCircle, Image as ImageIcon, Video } from 'lucide-react';
import {
  uploadToCloudinary,
  resolveResourceType,
  CloudinaryResourceType,
} from '@/lib/cloudinaryUpload';

interface MediaUploadInputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: { target: { name: string; value: string; type?: string } }) => void;
  folder: string;
  resourceType?: CloudinaryResourceType;
  required?: boolean;
  placeholder?: string;
  helper?: string;
  isPublic?: boolean;
}

const labelStyle =
  'block text-[11px] font-semibold uppercase tracking-wider text-[#627287] mb-1';
const inputStyle =
  'w-full px-3 py-2 rounded-lg bg-white border border-[#dce5ee] text-[#0b2342] text-sm placeholder-[#8c9cb0] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#15803D]/15 transition-all';

function isDirectVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(url) || url.includes('/video/upload/');
}

function isPreviewableImageUrl(url: string): boolean {
  return /^https?:\/\//i.test(url) && !isDirectVideoUrl(url);
}

/**
 * URL input paired with one-click signed Cloudinary media upload and progress feedback.
 */
export function MediaUploadInput({
  label,
  name,
  value,
  onChange,
  folder,
  resourceType = 'image',
  required = false,
  placeholder,
  helper,
  isPublic = false,
}: MediaUploadInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [justUploaded, setJustUploaded] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);

  const accept = resourceType === 'video' ? 'video/*' : 'image/*';
  const Icon = resourceType === 'video' ? Video : ImageIcon;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploading(true);
    setProgress(0);
    setError('');
    setJustUploaded(false);
    setPreviewFailed(false);

    try {
      const result = await uploadToCloudinary({
        file,
        folder,
        resourceType,
        isPublic,
        onProgress: setProgress,
      });
      onChange({ target: { name, value: result.url, type: 'text' } });
      setJustUploaded(true);
    } catch (err: any) {
      setError(err?.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-1">
        <label htmlFor={inputId} className={`${labelStyle} mb-0`}>
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#eaf7ef] text-[#15803D] border border-[#16A34A]/30 hover:bg-[#dbf2e4] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {uploading ? (
            <>
              <Loader2 className="w-3 h-3 animate-spin" />
              Uploading {progress}%
            </>
          ) : (
            <>
              <Upload className="w-3 h-3" />
              Upload {resourceType === 'video' ? 'Video' : 'Photo'}
            </>
          )}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id={inputId}
          type="text"
          name={name}
          value={value}
          onChange={(e) => {
            setError('');
            setJustUploaded(false);
            setPreviewFailed(false);
            onChange({ target: { name, value: e.target.value, type: 'text' } });
          }}
          required={required}
          placeholder={
            placeholder ||
            (resourceType === 'video'
              ? 'Paste Video URL or upload from device'
              : 'Paste image URL or upload to Cloudinary')
          }
          className={inputStyle}
        />

        {resourceType === 'image' && isPreviewableImageUrl(value) && !previewFailed && (
          <div className="w-10 h-9 rounded-lg overflow-hidden border border-[#dce5ee] bg-gray-50 flex-shrink-0">
            <img
              src={value}
              alt="Preview"
              className="w-full h-full object-cover"
              onError={() => setPreviewFailed(true)}
            />
          </div>
        )}
        {resourceType === 'video' && isDirectVideoUrl(value) && (
          <div className="px-2 py-1.5 rounded-lg border border-[#16A34A]/30 bg-[#eaf7ef] text-[#15803D] flex-shrink-0">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      {uploading && (
        <div className="mt-1.5 h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
          <div
            className="h-full bg-[#16A34A] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {justUploaded && !uploading && (
        <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-[#15803D]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Uploaded to Cloudinary
        </p>
      )}

      {error && (
        <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-red-600">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
        </p>
      )}

      {helper && !error && (
        <p className="mt-1 text-[11px] text-[#627287]">{helper}</p>
      )}
    </div>
  );
}

interface MultiMediaUploadButtonProps {
  folder: string;
  resourceType?: CloudinaryResourceType | 'auto';
  isPublic?: boolean;
  onUploaded: (urls: string[]) => void;
  buttonLabel?: string;
}

/**
 * Multi-file Cloudinary upload trigger that returns uploaded secure URLs to a list or textarea.
 */
export function MultiMediaUploadButton({
  folder,
  resourceType = 'image',
  isPublic = false,
  onUploaded,
  buttonLabel = 'Upload Photos from Device',
}: MultiMediaUploadButtonProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [statusText, setStatusText] = useState('');
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  const accept =
    resourceType === 'auto'
      ? 'image/*,video/*'
      : resourceType === 'video'
      ? 'video/*'
      : 'image/*';

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    setUploading(true);
    setError('');
    const uploadedUrls: string[] = [];

    try {
      for (let i = 0; i < files.length; i += 1) {
        const file = files[i];
        const targetType = resolveResourceType(file, resourceType);
        const result = await uploadToCloudinary({
          file,
          folder,
          resourceType: targetType,
          isPublic,
          onProgress: (pct) => {
            setStatusText(`Uploading ${i + 1}/${files.length} (${pct}%)`);
          },
        });
        uploadedUrls.push(result.url);
      }

      if (uploadedUrls.length > 0) {
        onUploaded(uploadedUrls);
        setStatusText(`Uploaded ${uploadedUrls.length} file${uploadedUrls.length > 1 ? 's' : ''} to Cloudinary`);
      }
    } catch (err: any) {
      if (uploadedUrls.length > 0) {
        onUploaded(uploadedUrls);
      }
      setError(err?.message || 'Some files could not be uploaded.');
      setStatusText('');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#eaf7ef] text-[#15803D] border border-[#16A34A]/30 hover:bg-[#dbf2e4] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {uploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              {statusText || 'Uploading...'}
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5" />
              {buttonLabel}
            </>
          )}
        </button>

        {!uploading && statusText && !error && (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#15803D]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {statusText}
          </span>
        )}
      </div>

      {error && (
        <p className="flex items-center gap-1 text-[11px] font-semibold text-red-600">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
        </p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={accept}
        onChange={handleFilesSelected}
        className="hidden"
      />
    </div>
  );
}

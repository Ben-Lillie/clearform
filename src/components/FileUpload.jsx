"use client";

import { useState, useRef, useCallback } from "react";
import { Upload, Camera, FileText, X } from "lucide-react";

function formatBytes(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileUpload({ onFile, preview, file, onClear, disabled }) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleFile = useCallback(
    (file) => {
      if (!file) return;
      const validTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif",
        "application/pdf",
      ];
      if (!validTypes.includes(file.type)) {
        alert("Please upload an image (JPEG, PNG, WebP) or PDF file.");
        return;
      }
      if (file.size > 20 * 1024 * 1024) {
        alert("File is too large. Please upload a file under 20MB.");
        return;
      }
      onFile(file);
    },
    [onFile]
  );

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      if (e.dataTransfer.files?.[0]) {
        handleFile(e.dataTransfer.files[0]);
      }
    },
    [handleFile]
  );

  if (preview) {
    return (
      <div className="relative animate-fade-in">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="relative">
            <img
              src={preview}
              alt="Uploaded form"
              className="w-full max-h-64 object-contain bg-gray-50"
            />
            {!disabled && (
              <button
                onClick={onClear}
                className="absolute top-2 right-2 bg-white/90 hover:bg-white text-gray-600 hover:text-gray-900 rounded-full p-1.5 shadow-sm transition-colors cursor-pointer"
                aria-label="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (file?.type === "application/pdf") {
    return (
      <div className="relative animate-fade-in">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-4">
          <div className="bg-red-50 text-red-600 p-3 rounded-lg flex-shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate" title={file.name}>
              {file.name || "PDF document"}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              PDF · {formatBytes(file.size)}
            </p>
          </div>
          {!disabled && (
            <button
              onClick={onClear}
              className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1.5 transition-colors cursor-pointer flex-shrink-0"
              aria-label="Remove PDF"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-all duration-200 ease-in-out
          ${
            dragActive
              ? "border-primary-500 bg-primary-50"
              : "border-gray-300 bg-white hover:border-primary-400 hover:bg-gray-50"
          }
          ${disabled ? "opacity-50 pointer-events-none" : ""}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,application/pdf"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="hidden"
          disabled={disabled}
        />

        <div className="flex flex-col items-center gap-3">
          <div
            className={`p-3 rounded-full transition-colors ${
              dragActive ? "bg-primary-100" : "bg-gray-100"
            }`}
          >
            <Upload
              className={`w-6 h-6 ${
                dragActive ? "text-primary-600" : "text-gray-400"
              }`}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700">
              Drop your form here, or{" "}
              <span className="text-primary-600">browse files</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              JPEG, PNG, WebP, or PDF — up to 20MB
            </p>
          </div>
        </div>
      </div>

      {/* Camera button (mobile) */}
      <button
        onClick={() => cameraInputRef.current?.click()}
        disabled={disabled}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors disabled:opacity-50 cursor-pointer"
      >
        <Camera className="w-4 h-4" />
        Take a photo of the form
      </button>
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => handleFile(e.target.files?.[0])}
        className="hidden"
        disabled={disabled}
      />
    </div>
  );
}

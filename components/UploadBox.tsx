"use client";

import { ChangeEvent, DragEvent, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FileImage, ImageUp, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];

export type EvidenceImage = {
  dataUrl: string;
  type: string;
  size: number;
  name: string;
};

type UploadBoxProps = {
  image: EvidenceImage | null;
  onImageChange: (image: EvidenceImage | null) => void;
  disabled?: boolean;
};

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Unable to read file."));
    reader.readAsDataURL(file);
  });
}

export function UploadBox({ image, onImageChange, disabled }: UploadBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  async function handleFile(file?: File) {
    setError("");

    if (!file) {
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Use PNG, JPEG, or WebP evidence.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Evidence file must be 8MB or smaller.");
      return;
    }

    const dataUrl = await readFileAsDataUrl(file);
    onImageChange({
      dataUrl,
      type: file.type,
      size: file.size,
      name: file.name
    });
  }

  function onInputChange(event: ChangeEvent<HTMLInputElement>) {
    void handleFile(event.target.files?.[0]);
    event.target.value = "";
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    void handleFile(event.dataTransfer.files?.[0]);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass relative overflow-hidden rounded-lg p-5"
    >
      <div className="red-string left-10 top-10 w-52 rotate-[18deg]" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-red-200/75">
            Visual Evidence
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-100">
            Upload image or screenshot
          </h2>
        </div>
        <div className="rounded-md border border-amber-200/20 bg-amber-200/10 p-2 text-amber-100">
          <FileImage className="h-5 w-5" />
        </div>
      </div>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={cn(
          "relative mt-5 flex min-h-[240px] flex-col items-center justify-center rounded-lg border border-dashed border-stone-500/40 bg-black/25 p-5 text-center transition",
          isDragging && "border-red-300 bg-red-950/25",
          disabled && "opacity-60"
        )}
      >
        {image ? (
          <div className="w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.dataUrl}
              alt="Uploaded evidence preview"
              className="mx-auto max-h-56 rounded-md border border-white/10 object-contain shadow-noir"
            />
            <div className="mt-4 flex flex-col items-center justify-between gap-3 text-sm text-stone-300 sm:flex-row">
              <span className="max-w-full truncate font-mono">{image.name}</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onImageChange(null)}
                disabled={disabled}
              >
                <Trash2 className="h-4 w-4" />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-md border border-red-900/50 bg-red-950/35 text-red-100">
              <ImageUp className="h-7 w-7" />
            </div>
            <p className="text-base font-medium text-stone-100">
              Drop a screenshot, image, or visual clue
            </p>
            <p className="mt-2 max-w-sm text-sm text-stone-400">
              PNG, JPEG, or WebP. Files are held only in temporary client state.
            </p>
            <Button
              type="button"
              className="mt-5"
              onClick={() => inputRef.current?.click()}
              disabled={disabled}
            >
              <ImageUp className="h-4 w-4" />
              Select Evidence
            </Button>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={ALLOWED_TYPES.join(",")}
          className="hidden"
          onChange={onInputChange}
          disabled={disabled}
        />
      </div>

      {error ? <p className="mt-3 text-sm text-red-200">{error}</p> : null}
    </motion.section>
  );
}

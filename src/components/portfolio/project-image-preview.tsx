"use client";

import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

type ProjectImagePreviewProps = {
  title: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  websiteUrl?: string;
};

const DEFAULT_IMAGE_WIDTH = 1600;
const DEFAULT_IMAGE_HEIGHT = 900;

export function ProjectImagePreview({
  title,
  imageSrc,
  imageAlt,
  imageWidth = DEFAULT_IMAGE_WIDTH,
  imageHeight = DEFAULT_IMAGE_HEIGHT,
  websiteUrl,
}: ProjectImagePreviewProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const scrollLockRef = useRef<{
    bodyOverflow: string;
    documentOverflow: string;
    bodyPaddingRight: string;
    scrollY: number;
  } | null>(null);
  const [dimensions, setDimensions] = useState({ width: imageWidth, height: imageHeight });

  const lockBackgroundScroll = () => {
    if (scrollLockRef.current) return;
    scrollLockRef.current = {
      bodyOverflow: document.body.style.overflow,
      documentOverflow: document.documentElement.style.overflow,
      bodyPaddingRight: document.body.style.paddingRight,
      scrollY: window.scrollY,
    };
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `calc(${scrollLockRef.current.bodyPaddingRight || "0px"} + ${scrollbarWidth}px)`;
    }
  };

  const unlockBackgroundScroll = () => {
    const previous = scrollLockRef.current;
    if (!previous) return;
    document.body.style.overflow = previous.bodyOverflow;
    document.documentElement.style.overflow = previous.documentOverflow;
    document.body.style.paddingRight = previous.bodyPaddingRight;
    scrollLockRef.current = null;
    window.scrollTo(0, previous.scrollY);
  };

  useEffect(() => () => unlockBackgroundScroll(), []);

  const openPreview = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    lockBackgroundScroll();
    try {
      dialog.showModal();
    } catch (error) {
      unlockBackgroundScroll();
      throw error;
    }
  };

  const closePreview = () => dialogRef.current?.close();

  const closeDialog = () => {
    unlockBackgroundScroll();
    triggerRef.current?.focus();
  };

  const handleImageLoad = (image: HTMLImageElement) => {
    if (image.naturalWidth && image.naturalHeight) {
      setDimensions({ width: image.naturalWidth, height: image.naturalHeight });
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openPreview}
        className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#175cff] transition-colors hover:text-[#073fd4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#175cff]"
        aria-haspopup="dialog"
        aria-label={`View details for ${title}`}
      >
        View details <ArrowUpRight size={16} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={closeDialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePreview();
        }}
        className="m-auto max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[1120px] overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white p-0 text-[#102a43] shadow-2xl backdrop:bg-slate-950/75 sm:w-[min(96vw,1120px)] sm:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-3 py-2.5 sm:px-4">
          <h2 id={titleId} className="min-w-0 flex-1 text-sm font-extrabold leading-snug sm:text-base">
            {title}
          </h2>
          <button
            type="button"
            onClick={closePreview}
            aria-label="Close project preview"
            className="grid size-10 shrink-0 place-items-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#175cff]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="flex w-full items-center justify-center bg-slate-50 p-1.5 sm:p-2">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={dimensions.width}
            height={dimensions.height}
            unoptimized={imageSrc.endsWith(".webp")}
            sizes="(max-width: 639px) calc(100vw - 36px), 96vw"
            onLoad={(event) => handleImageLoad(event.currentTarget)}
            className="h-auto max-h-[min(62dvh,720px)] w-full object-contain sm:max-h-[min(72dvh,820px)]"
            priority
          />
        </div>
        {websiteUrl && (
          <div className="flex justify-end border-t border-slate-200 px-3 py-2.5 sm:px-4">
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#175cff] px-4 text-sm font-bold text-white transition-colors hover:bg-[#073fd4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#175cff] sm:w-auto"
            >
              Visit live website <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        )}
      </dialog>
    </>
  );
}

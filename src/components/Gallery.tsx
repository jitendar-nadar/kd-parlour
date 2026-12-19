"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gallery } from "@/lib/content";

export function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = openIndex === null ? null : gallery[openIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex !== null && !dialog.open) dialog.showModal();
    if (openIndex === null && dialog.open) dialog.close();
  }, [openIndex]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (openIndex === null) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setOpenIndex((index) => (index === null ? index : (index + 1) % gallery.length));
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setOpenIndex((index) =>
          index === null ? index : (index - 1 + gallery.length) % gallery.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  return (
    <>
      <div className="mosaic">
        {gallery.map((item, index) => (
          <button
            key={item.caption}
            type="button"
            className="tile reveal"
            style={{ aspectRatio: item.ratio, animationDelay: `${(index % 4) * 80}ms` }}
            onClick={() => setOpenIndex(index)}
          >
            <Image src={item.src} alt={item.alt} fill sizes="(max-width: 640px) 100vw, 33vw" />
            <span className="tile-caption">{item.caption}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photograph"
        onClose={() => setOpenIndex(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpenIndex(null);
        }}
      >
        {current && openIndex !== null ? (
          <div className="lightbox-panel">
            <div className="lightbox-frame" style={{ aspectRatio: current.ratio }}>
              <Image src={current.src} alt={current.alt} fill sizes="90vw" />
            </div>
            <div className="lightbox-bar">
              <p>
                <strong>{current.caption}</strong>
                <span>
                  {openIndex + 1} / {gallery.length}
                </span>
              </p>
              <div className="lightbox-actions">
                <button type="button" onClick={() => setOpenIndex((openIndex - 1 + gallery.length) % gallery.length)}>
                  Previous
                </button>
                <button type="button" onClick={() => setOpenIndex((openIndex + 1) % gallery.length)}>
                  Next
                </button>
                <button type="button" onClick={() => setOpenIndex(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

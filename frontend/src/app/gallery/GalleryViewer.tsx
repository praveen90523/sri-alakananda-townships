"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
type Photo = { src: string; name: string; place: string; path: string };
export default function GalleryViewer({ items }: { items: Photo[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, select] = useState(0);
  const [project, filter] = useState("");
  const visible = items.filter((item) => !project || item.name === project);
  const current = visible[index];
  const x = useRef(0);
  function move(step: number) {
    select((index + step + visible.length) % visible.length);
  }
  return (
    <>
      <label className="flex flex-wrap items-center gap-4 mb-9 text-sm">
        Development
        <select
          value={project}
          onChange={(e) => {
            select(0);
            filter(e.target.value);
          }}
          className="max-w-full border border-brand-border p-3 bg-white"
        >
          <option value="">All projects</option>
          {Array.from(new Set(items.map((i) => i.name))).map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ src, name, path, place }, i) => (
          <article key={path + src}>
            <button
              className="group block w-full overflow-hidden bg-brand-canvas"
              aria-label={"View " + name + " image " + (i + 1)}
              onClick={() => {
                select(i);
                viewer.current?.showModal();
              }}
            >
              <Image
                src={src}
                width={800}
                height={540}
                sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
                className="aspect-[3/2] w-full object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"
                alt={name + " project view"}
              />
            </button>
            <h2 className="mt-4 text-2xl">
              <Link href={path}>{name} &#8599;</Link>
            </h2>
            <p className="text-sm text-brand-muted">{place}</p>
          </article>
        ))}
      </div>
      {current && (
        <dialog
          ref={viewer}
          aria-label="Project image viewer"
          className="m-auto w-[95vw] max-w-6xl bg-brand-navy text-white backdrop:bg-black/90"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}
        >
          <div className="flex items-center justify-between gap-3 p-4">
            <Link href={current.path}>{current.name} &#8599;</Link>
            <button className="p-3" onClick={() => viewer.current?.close()}>
              Close &times;
            </button>
          </div>
          <div
            className="relative h-[60svh]"
            onTouchStart={(e) => (x.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const delta = e.changedTouches[0].clientX - x.current;
              if (Math.abs(delta) > 50) move(delta > 0 ? -1 : 1);
            }}
          >
            <Image
              src={current.src}
              alt={current.name}
              fill
              sizes="95vw"
              className="object-contain"
            />
          </div>
          <div className="flex justify-between items-center p-3 text-sm">
            <button className="p-3" onClick={() => move(-1)}>
              Previous
            </button>
            <span aria-live="polite">
              {index + 1} / {visible.length}
            </span>
            <button className="p-3" onClick={() => move(1)}>
              Next
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}

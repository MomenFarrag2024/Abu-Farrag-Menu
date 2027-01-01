"use client";
import { useRef } from "react";
import { restaurant } from "@/data/menu";

export default function FloatingCall() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button onClick={() => ref.current?.showModal()} aria-label="اتصل بالمطعم" aria-haspopup="dialog"
        className="pulse fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 z-30 grid size-14 place-items-center rounded-full bg-brand text-gold">
        <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
      </button>
      <dialog ref={ref} aria-label="أرقام المطعم" onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="m-auto w-[min(90vw,22rem)] rounded-3xl p-0 backdrop:bg-black/50">
        <div className="space-y-3 p-5">
          <h2 className="text-xl font-extrabold text-brand">كلّم المطعم</h2>
          {restaurant.phones.map((p) => (
            <a key={p} href={`tel:${p}`} dir="ltr" className="block rounded-xl border border-gold py-3 text-center text-xl font-bold">{p}</a>
          ))}
          <button onClick={() => ref.current?.close()} className="w-full py-2 font-bold">إغلاق</button>
        </div>
      </dialog>
    </>
  );
}

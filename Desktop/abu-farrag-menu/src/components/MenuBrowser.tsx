"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { menu, sizeNames } from "@/data/menu";
import { normalize } from "@/lib/arabic-search";

export default function MenuBrowser({ images }: { images: Record<string, string> }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(menu[0].id);
  const q = normalize(query);
  const shown = menu
    .map((c) => ({ ...c, items: normalize(c.name).includes(q) ? c.items : c.items.filter((i) => normalize(i.name).includes(q)) }))
    .filter((c) => c.items.length);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    document.querySelectorAll("section[data-cat]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [query]);

  useEffect(() => {
    document.getElementById(`tab-${active}`)?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [active]);

  return (
    <div id="menu">
      <div className="sticky top-0 z-20 border-b border-gold/40 bg-paper/95 backdrop-blur">
        <div className="mx-auto max-w-3xl px-4 pt-3">
          <div className="flex gap-2">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="دوّر على صنف" aria-label="بحث في المنيو"
              className="w-full rounded-full border border-brand/20 bg-white px-4 py-2" />
            {query && <button onClick={() => setQuery("")} className="px-3 font-bold text-brand">مسح</button>}
          </div>
          <nav aria-label="أقسام المنيو" className="flex gap-2 overflow-x-auto py-3">
            {shown.map((c) => (
              <a key={c.id} id={`tab-${c.id}`} href={`#${c.id}`} aria-current={active === c.id}
                className="shrink-0 rounded-full border border-brand/20 px-4 py-2 font-bold text-brand aria-[current=true]:bg-brand aria-[current=true]:text-white">
                {c.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4">
        {!shown.length && <p className="py-16 text-center">مفيش صنف بالاسم ده. جرّب كلمة تانية أو امسح البحث.</p>}
        {shown.map((c) => (
          <section key={c.id} id={c.id} data-cat className="scroll-mt-32 pt-10">
            <div className="relative h-32 overflow-hidden rounded-t-3xl" style={{ background: c.accent }}>
              {images[c.id] && <Image src={images[c.id]} alt={`صورة قسم ${c.name}`} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />}
              <h2 className="absolute inset-x-0 bottom-0 bg-black/35 px-5 py-2 text-2xl font-extrabold text-white">{c.name}</h2>
            </div>
            <div className="rounded-b-3xl bg-white px-5">
              {c.items.map((item) => (
                <article key={item.name} className="border-b border-dashed border-gold/50 py-4 last:border-0">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <ul className="mt-2 flex flex-wrap gap-2" aria-label="الأسعار حسب الحجم">
                    {item.prices.map((p, i) => (
                      <li key={p} className="rounded-lg border border-gold bg-gold/10 px-3 py-1 font-extrabold text-brand">{sizeNames[item.prices.length]?.[i]} {p} ج.م</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

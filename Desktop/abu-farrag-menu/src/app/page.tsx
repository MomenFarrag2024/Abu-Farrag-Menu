import { existsSync } from "node:fs";
import { join } from "node:path";
import FloatingCall from "@/components/FloatingCall";
import MenuBrowser from "@/components/MenuBrowser";
import { menu, restaurant } from "@/data/menu";

export default function Page() {
  const images = Object.fromEntries(
    menu.filter((c) => existsSync(join(process.cwd(), "public/images/menu", `${c.id}.jpg`)))
      .map((c) => [c.id, `/images/menu/${c.id}.jpg`]),
  );
  const schema = {
    "@context": "https://schema.org", "@type": "Restaurant", name: restaurant.name, url: restaurant.url,
    telephone: restaurant.phones, currenciesAccepted: "EGP", areaServed: restaurant.area,
    hasMenu: { "@type": "Menu", inLanguage: "ar", hasMenuSection: menu.map((c) => ({
      "@type": "MenuSection", name: c.name,
      hasMenuItem: c.items.map((i) => ({ "@type": "MenuItem", name: i.name,
        offers: i.prices.map((price) => ({ "@type": "Offer", price, priceCurrency: "EGP" })) })),
    })) },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="border-b-4 border-gold bg-brand px-5 py-12 text-center text-white">
        <h1 className="text-5xl font-black">أبو فراج</h1>
        <p className="mt-1 text-2xl font-bold text-gold">كشري وحلواني</p>
        <p className="mx-auto mt-4 max-w-md">أهلاً بيكم. كل الأصناف والأسعار قدامكم، ولطلب التوصيل في بلبيس كلمونا.</p>
        <a href="#menu" className="mt-6 inline-block rounded-full bg-gold px-7 py-3 font-extrabold text-brand">شوف المنيو</a>
      </header>
      <main><MenuBrowser images={images} /></main>
      <footer className="mt-14 bg-brand px-5 pt-8 pb-24 text-center text-white">
        <h2 className="text-xl font-extrabold">{restaurant.name}</h2>
        <p>بلبيس، مصر</p>
        <ul className="mt-3">
          {restaurant.phones.map((p) => <li key={p}><a href={`tel:${p}`} dir="ltr" className="inline-block py-2 text-lg font-bold text-gold">{p}</a></li>)}
        </ul>
      </footer>
      <FloatingCall />
    </>
  );
}

import Link from "next/link";
import { fetchProducts } from "../../lib/data";
import ProductCard from "../../components/ui/ProductCard";

export default async function DealsPage() {
    const all = (await fetchProducts()).map((p) => ({ ...p, title: p.title || p.name, image: p.image || p.image_url, originalPrice: p.originalPrice || p.original_price }));
    const deals = all.filter((p) => p.originalPrice && p.originalPrice > p.price).sort((a, b) => (b.originalPrice - b.price) / b.originalPrice - (a.originalPrice - a.price) / a.originalPrice);
    const codes = [["KAIRO10", "10% off", "Your first order"], ["AUDIO15", "15% off", "Any audio gear"], ["SHIP99", "Free shipping", "Orders over $99"]];
    return (
        <main className="text-[var(--kc-ink)]">
            <section className="bg-[#C2571B] text-[#FFFDF7] border-b-2 border-[#1B1710]">
                <div className="max-w-7xl mx-auto px-5 py-16 md:py-24">
                    <p className="k-eyebrow !text-[#1B1710] mb-4">Limited / while stock lasts</p>
                    <h1 className="font-['Space_Grotesk'] font-bold tracking-[-0.055em] leading-[0.85]" style={{ fontSize: "clamp(4rem,14vw,12rem)" }}>Deals<span className="text-[#1B1710]">.</span></h1>
                    <p className="mt-6 max-w-md text-lg">{deals.length} products marked down right now. Biggest discounts first.</p>
                </div>
            </section>
            <section className="max-w-7xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-5">
                {codes.map(([c, t, d]) => (
                    <div key={c} className="border-2 border-dashed border-[var(--kc-ink)] p-6 flex items-center justify-between gap-4">
                        <div><p className="font-['Space_Grotesk'] text-2xl font-bold">{t}</p><p className="text-sm text-[#665A45] dark:text-[#B3A488]">{d}</p></div>
                        <span className="k-mono font-bold bg-[var(--kc-ink)] text-[var(--kc-bg-inv)] px-3 py-2 text-sm tracking-widest">{c}</span>
                    </div>
                ))}
            </section>
            <section className="max-w-7xl mx-auto px-5 pb-20">
                <div className="border-b-2 border-[var(--kc-ink)] pb-4 mb-8"><h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.04em]">Marked down</h2></div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{deals.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div>
            </section>
        </main>
    );
}

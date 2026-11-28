import Link from "next/link";
import { fetchProducts } from "../../lib/data";
import ProductCard from "../../components/ui/ProductCard";

export default async function NewArrivals() {
    const all = (await fetchProducts()).map((p) => ({ ...p, title: p.title || p.name, image: p.image || p.image_url, originalPrice: p.originalPrice || p.original_price }));
    const items = [...all].sort((a, b) => b.id - a.id).slice(0, 8);
    return (
        <main className="max-w-7xl mx-auto px-5 py-10 text-[var(--kc-ink)]">
            <div className="grid lg:grid-cols-12 gap-6 border-b-2 border-[var(--kc-ink)] pb-8 mb-10 items-end">
                <h1 className="lg:col-span-8 font-['Space_Grotesk'] font-bold tracking-[-0.05em] leading-[0.88]" style={{ fontSize: "clamp(3.5rem,10vw,8.5rem)" }}>Just<br />landed<span className="text-[#C2571B]">.</span></h1>
                <p className="lg:col-span-4 text-[#463D2E] dark:text-[#DACFB6] max-w-xs leading-relaxed">The newest additions to the shop, tested by us before they got a page. Updated whenever stock lands.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div>
            <div className="mt-14 text-center"><Link href="/Home/deals" className="k-btn k-btn-ghost">See current deals</Link></div>
        </main>
    );
}

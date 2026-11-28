import { fetchProductById, fetchProducts } from "../../lib/data";
import { ArrowLeft, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import Link from "next/link";
import ProductActions from "./ProductActions";
import ProductCard from "../../components/ui/ProductCard";

const norm = (p) => ({ ...p, title: p.title || p.name || "Product", image: p.image || p.image_url, originalPrice: p.originalPrice || p.original_price, description: p.description || "" });

export default async function ProductDetail({ params }) {
    const { id } = await params;
    const raw = await fetchProductById(id);
    if (!raw) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center text-[var(--kc-ink)]">
                <p className="k-eyebrow mb-3">404</p>
                <h1 className="font-['Space_Grotesk'] text-5xl font-bold tracking-[-0.04em] mb-6">Product not found</h1>
                <Link href="/Home" className="k-btn"><ArrowLeft size={16} /> Back to shop</Link>
            </div>
        );
    }
    const p = norm(raw);
    const related = (await fetchProducts()).map(norm).filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4);
    const off = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    const specs = [["Brand", p.brand], ["Category", p.category], ["RAM", p.ram], ["Storage", p.storage], ["Stock", p.stock != null ? `${p.stock} units` : null], ["Rating", p.rating ? `${p.rating} / 5 (${p.reviews || 0})` : null]].filter(([, v]) => v);
    return (
        <main className="text-[var(--kc-ink)]">
            <div className="max-w-7xl mx-auto px-5 pt-6 text-xs uppercase tracking-[0.16em] text-[#8A7B60]">
                <Link href="/Home" className="no-underline hover:text-[#C2571B] text-inherit">Home</Link> / <Link href={`/Home/${String(p.category).toLowerCase()}`} className="no-underline hover:text-[#C2571B] text-inherit">{p.category}</Link> / <span className="text-[var(--kc-ink)]">{p.title}</span>
            </div>
            <section className="max-w-7xl mx-auto px-5 py-8 grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7 relative border-2 border-[var(--kc-ink)] bg-[#EAE1CF] dark:bg-[#2A2118] aspect-[4/3] overflow-hidden shadow-[10px_10px_0_var(--kc-accent-hard)]">
                    <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover" />
                    {off > 0 && <span className="absolute top-4 left-4 bg-[#C2571B] text-[#FFFDF7] font-bold text-sm tracking-widest px-3 py-1.5">-{off}%</span>}
                </div>
                <div className="lg:col-span-5 flex flex-col">
                    <p className="k-eyebrow mb-3">{p.brand || p.category}</p>
                    <h1 className="font-['Space_Grotesk'] font-bold leading-[0.98] tracking-[-0.04em]" style={{ fontSize: "clamp(2.2rem,4.5vw,3.6rem)" }}>{p.title}</h1>
                    <div className="k-mono mt-6 flex items-baseline gap-4">
                        <span className="text-4xl font-bold">${Number(p.price).toFixed(2)}</span>
                        {p.originalPrice && <span className="text-lg line-through text-[#8A7B60]">${Number(p.originalPrice).toFixed(2)}</span>}
                    </div>
                    <p className="mt-6 leading-relaxed text-[#463D2E] dark:text-[#DACFB6]">{p.description}</p>
                    <ProductActions product={p} />
                    <dl className="mt-10 border-t-2 border-[var(--kc-ink)]">
                        {specs.map(([k, v]) => (<div key={k} className="flex justify-between py-3 border-b border-[var(--kc-ink)]/25 text-sm"><dt className="uppercase tracking-widest text-[#8A7B60] text-xs">{k}</dt><dd className="k-mono font-semibold">{v}</dd></div>))}
                    </dl>
                    <div className="mt-6 grid grid-cols-3 gap-3 text-xs">
                        {[[Truck, "Free over $99"], [RefreshCw, "30-day returns"], [ShieldCheck, "2-year warranty"]].map(([I, t]) => (<div key={t} className="border-2 border-[var(--kc-ink)] p-3 flex flex-col gap-2"><I size={18} className="text-[#C2571B]" />{t}</div>))}
                    </div>
                </div>
            </section>
            {related.length > 0 && (
                <section className="max-w-7xl mx-auto px-5 py-14">
                    <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.04em] border-b-2 border-[var(--kc-ink)] pb-4 mb-8">More in {p.category}</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{related.map((r, i) => <ProductCard key={r.id} product={r} index={i} />)}</div>
                </section>
            )}
        </main>
    );
}

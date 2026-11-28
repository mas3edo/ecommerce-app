import Link from "next/link";
import { ArrowUpRight, Truck, ShieldCheck, RefreshCcw, Headset } from "lucide-react";
import { fetchProducts, fetchCategories } from "../../lib/data";
import ProductCard from "../../components/ui/ProductCard";

const norm = (p) => ({ ...p, title: p.title || p.name, image: p.image || p.image_url, originalPrice: p.originalPrice || p.original_price });

export default async function Home() {
    const [raw, cats] = await Promise.all([fetchProducts(), fetchCategories()]);
    const products = (raw || []).map(norm);
    const featured = products.slice(0, 4);
    const hero = products.find((p) => p.category === "Laptops") || products[0];
    const deal = products.find((p) => p.originalPrice) || products[1];
    const picks = products.slice(4, 12);
    const marquee = ["Laptops", "Audio", "Phones", "Gaming", "Accessories", "Free shipping over $99", "30-day returns"];

    return (
        <main className="text-[var(--kc-ink)]">
            {/* HERO: split editorial */}
            <section className="max-w-7xl mx-auto px-5 pt-10 pb-14 grid lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 min-w-0 flex flex-col justify-between k-reveal">
                    <div>
                        <p className="k-eyebrow mb-6">Issue 01 / Autumn catalog</p>
                        <h1 className="font-['Space_Grotesk'] font-bold leading-[0.9] tracking-[-0.045em]" style={{ fontSize: "clamp(2.9rem, 9vw, 8rem)" }}>
                            Tech that<br />earns its<br /><span className="text-[#C2571B] italic font-medium">keep.</span>
                        </h1>
                    </div>
                    <div className="mt-10 flex flex-col sm:flex-row sm:items-end gap-8 justify-between">
                        <p className="max-w-sm text-[#463D2E] dark:text-[#DACFB6] leading-relaxed">Laptops, audio and accessories picked for people who actually use them. No filler, no hype. Just gear that holds up.</p>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/Home/laptops" className="k-btn">Shop laptops <ArrowUpRight size={16} /></Link>
                            <Link href="/Home/deals" className="k-btn k-btn-ghost">Deals</Link>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-5 grid grid-cols-2 grid-rows-[1fr_auto] gap-4 k-reveal k-d2">
                    {hero && (
                        <Link href={`/product/${hero.id}`} className="k-card col-span-2 relative overflow-hidden min-h-[340px] no-underline group">
                            <img src={hero.image} alt={hero.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-x-0 bottom-0 bg-[#1B1710] text-[#F5EFE3] p-4 flex justify-between items-end">
                                <div><p className="k-eyebrow !text-[#D9A441]">Editor's pick</p><p className="font-['Space_Grotesk'] text-lg font-semibold">{hero.title}</p></div>
                                <span className="k-mono text-xl font-bold">${Number(hero.price).toFixed(0)}</span>
                            </div>
                        </Link>
                    )}
                    <div className="border-2 border-[var(--kc-ink)] p-4"><p className="k-mono text-4xl font-bold">40h</p><p className="text-xs uppercase tracking-widest text-[#665A45] dark:text-[#B3A488] mt-1">Battery, our audio line</p></div>
                    <div className="bg-[#C2571B] text-[#FFFDF7] p-4"><p className="k-mono text-4xl font-bold">{products.length}</p><p className="text-xs uppercase tracking-widest mt-1">Products, all tested</p></div>
                </div>
            </section>

            {/* MARQUEE */}
            <div className="bg-[#1B1710] text-[#F5EFE3] overflow-hidden py-4 border-y-2 border-[#1B1710]">
                <div className="k-marquee font-['Space_Grotesk'] text-2xl font-semibold tracking-tight">
                    {[...marquee, ...marquee, ...marquee, ...marquee].map((m, i) => (<span key={i} className="mx-8 whitespace-nowrap">{m} <span className="text-[#C2571B]">✦</span></span>))}
                </div>
            </div>

            {/* CATEGORY INDEX: typographic list, not cards */}
            <section className="max-w-7xl mx-auto px-5 py-20 grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-4"><p className="k-eyebrow mb-3">Index</p><h2 className="font-['Space_Grotesk'] text-5xl font-bold tracking-[-0.04em] leading-none">Shop by<br />category</h2></div>
                <ul className="lg:col-span-8 border-t-2 border-[var(--kc-ink)]">
                    {(cats || []).map((c, i) => (
                        <li key={c.id}>
                            <Link href={`/Home/${(c.name || c.title).toLowerCase().replace(/\s+/g, "-")}`} className="group flex items-baseline gap-6 py-5 border-b border-[var(--kc-ink)]/30 no-underline text-[var(--kc-ink)] hover:pl-4 hover:text-[#C2571B] transition-all">
                                <span className="k-mono text-sm text-[#8A7B60] w-8">{String(i + 1).padStart(2, "0")}</span>
                                <span className="font-['Space_Grotesk'] text-3xl md:text-4xl font-semibold tracking-tight flex-1">{c.name || c.title}</span>
                                <span className="hidden md:block text-sm text-[#8A7B60]">{c.description}</span>
                                <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            {/* FEATURED */}
            <section className="max-w-7xl mx-auto px-5 pb-20">
                <div className="flex items-end justify-between mb-8 border-b-2 border-[var(--kc-ink)] pb-4">
                    <h2 className="font-['Space_Grotesk'] text-4xl font-bold tracking-[-0.04em]">This week</h2>
                    <Link href="/Home/new-arrivals" className="k-eyebrow no-underline hover:underline">All new arrivals →</Link>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div>
            </section>

            {/* DEAL BANNER */}
            {deal && (
                <section className="bg-[#C2571B] text-[#FFFDF7]">
                    <div className="max-w-7xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-10 items-center">
                        <div>
                            <p className="k-eyebrow !text-[#1B1710]">Deal of the week</p>
                            <h2 className="font-['Space_Grotesk'] font-bold leading-[0.95] tracking-[-0.04em] my-5" style={{ fontSize: "clamp(2.4rem,5vw,4.5rem)" }}>{deal.title}</h2>
                            <p className="k-mono text-3xl mb-8"><span className="font-bold">${Number(deal.price).toFixed(0)}</span> <span className="line-through opacity-60 text-xl">${Number(deal.originalPrice || deal.price).toFixed(0)}</span></p>
                            <Link href={`/product/${deal.id}`} className="k-btn !bg-[#1B1710] !border-[#1B1710] !text-[#F5EFE3]">Get the deal <ArrowUpRight size={16} /></Link>
                        </div>
                        <div className="border-2 border-[#1B1710] aspect-[4/3] overflow-hidden shadow-[10px_10px_0_#1B1710]"><img src={deal.image} alt={deal.title} className="w-full h-full object-cover" /></div>
                    </div>
                </section>
            )}

            {/* MORE PICKS */}
            {picks.length > 0 && (
                <section className="max-w-7xl mx-auto px-5 py-20">
                    <div className="flex items-end justify-between mb-8 border-b-2 border-[var(--kc-ink)] pb-4"><h2 className="font-['Space_Grotesk'] text-4xl font-bold tracking-[-0.04em]">Also worth it</h2></div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{picks.map((p, i) => <ProductCard key={p.id} product={p} index={i + 4} />)}</div>
                </section>
            )}

            {/* PROMISES */}
            <section className="border-y-2 border-[var(--kc-ink)]">
                <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x-2 divide-[var(--kc-ink)]">
                    {[[Truck, "Free shipping", "On orders over $99"], [RefreshCcw, "30-day returns", "No questions asked"], [ShieldCheck, "2-year warranty", "On every product"], [Headset, "Real support", "Humans, 7 days a week"]].map(([I, t, d]) => (
                        <div key={t} className="p-6 md:p-8"><I size={22} className="text-[#C2571B] mb-4" /><p className="font-['Space_Grotesk'] font-semibold text-lg">{t}</p><p className="text-sm text-[#665A45] dark:text-[#B3A488]">{d}</p></div>
                    ))}
                </div>
            </section>

            {/* NEWSLETTER */}
            <section className="max-w-4xl mx-auto px-5 py-24 text-center">
                <p className="k-eyebrow mb-4">The kairo. letter</p>
                <h2 className="font-['Space_Grotesk'] text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-none mb-8">One email a month.<br />Only the good stuff.</h2>
                <form className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto border-2 border-[var(--kc-ink)]">
                    <input type="email" placeholder="you@email.com" className="flex-1 px-5 py-4 bg-transparent outline-none text-[var(--kc-ink)] placeholder:text-[#8A7B60]" />
                    <button type="button" className="k-btn !border-0">Subscribe</button>
                </form>
            </section>
        </main>
    );
}

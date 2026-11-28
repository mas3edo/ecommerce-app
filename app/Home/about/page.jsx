import Link from "next/link";

export default function About() {
    const vals = [["01", "Tested first", "Nothing gets a page until someone here has used it for a week."], ["02", "Fewer, better", "We stock what we would buy. The rest is noise."], ["03", "Honest pricing", "Real discounts, no fake anchors, free shipping over $99."]];
    return (
        <main className="text-[var(--kc-ink)]">
            <section className="max-w-7xl mx-auto px-5 pt-14 pb-16 border-b-2 border-[var(--kc-ink)]">
                <p className="k-eyebrow mb-5">Our story</p>
                <h1 className="font-['Space_Grotesk'] font-bold tracking-[-0.05em] leading-[0.92] max-w-5xl" style={{ fontSize: "clamp(2.8rem,8vw,7rem)" }}>We sell tech we would <span className="text-[#C2571B] italic font-medium">actually</span> keep.</h1>
            </section>
            <section className="max-w-7xl mx-auto px-5 py-16 grid lg:grid-cols-12 gap-10">
                <p className="lg:col-span-5 text-xl leading-relaxed">kairo. started in 2026 with one rule: if we would not use it ourselves, it does not go in the shop. No filler catalogs, no hype cycles.</p>
                <div className="lg:col-span-7 grid sm:grid-cols-3 gap-5">
                    {vals.map(([n, t, d]) => (<div key={n} className="k-card p-5"><p className="k-mono text-[#C2571B] font-bold mb-6">{n}</p><p className="font-['Space_Grotesk'] text-xl font-semibold mb-2">{t}</p><p className="text-sm text-[#665A45] dark:text-[#B3A488]">{d}</p></div>))}
                </div>
            </section>
            <section className="bg-[#1B1710] text-[#F5EFE3] text-center py-16"><Link href="/Home" className="k-btn !bg-[#C2571B] !border-[#C2571B] !text-[#FFFDF7]">Start shopping</Link></section>
        </main>
    );
}

import Link from "next/link";

export default function Footer() {
    const col = (title, links) => (
        <div>
            <p className="k-eyebrow !text-[#D9A441] mb-4">{title}</p>
            <ul className="space-y-2">{links.map(([l, h]) => <li key={l}><Link href={h} className="text-[#DACFB6] hover:text-[#FFFDF7] no-underline text-sm">{l}</Link></li>)}</ul>
        </div>
    );
    return (
        <footer className="bg-[#1B1710] text-[#F5EFE3] overflow-hidden">
            <div className="max-w-7xl mx-auto px-5 pt-16 grid md:grid-cols-4 gap-10">
                <p className="md:col-span-1 text-[#B3A488] text-sm leading-relaxed max-w-xs">Tech that earns its keep. Laptops, audio and accessories, picked and tested.</p>
                {col("Shop", [["Laptops", "/Home/laptops"], ["Audio", "/Home/audio"], ["Phones", "/Home/phones"], ["Gaming", "/Home/gaming"]])}
                {col("Store", [["New arrivals", "/Home/new-arrivals"], ["Deals", "/Home/deals"], ["Favorites", "/favorite"], ["Cart", "/cart"]])}
                {col("Company", [["Our story", "/Home/about"], ["Help", "/Home/support"], ["support@kairo.store", "/Home/support"]])}
            </div>
            <div className="font-['Space_Grotesk'] font-bold tracking-[-0.07em] leading-[0.8] text-[#F5EFE3] select-none mt-10 -mb-[0.12em] whitespace-nowrap" style={{ fontSize: "clamp(7rem, 25vw, 22rem)", marginLeft: "-0.03em" }}>kairo<span className="text-[#C2571B]">.</span></div>
            <div className="border-t border-[#F5EFE3]/20 relative z-10 bg-[#1B1710]"><div className="max-w-7xl mx-auto px-5 py-5 text-xs text-[#8A7B60] flex justify-between"><span>&copy; {new Date().getFullYear()} kairo. All rights reserved.</span><span>Demo store</span></div></div>
        </footer>
    );
}

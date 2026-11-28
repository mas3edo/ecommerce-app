"use client";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { useStore } from "../../store/store";

export default function ProductCard({ product, index }) {
    const addToCart = useStore((s) => s.addToCart);
    const toggleFavorite = useStore((s) => s.toggleFavorite);
    const fav = useStore((s) => (s.favorites || []).some((f) => f.id === product.id));
    const off = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    return (
        <Link href={`/product/${product.id}`} className="k-card group flex flex-col no-underline">
            <div className="relative aspect-[4/5] bg-[#EAE1CF] dark:bg-[#2A2118] border-b-2 border-[var(--kc-ink)] overflow-hidden">
                <img src={product.image} alt={product.title} className="absolute inset-0 w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal transition-transform duration-700 group-hover:scale-105" />
                {index != null && <span className="absolute top-3 left-3 k-mono text-[11px] font-bold bg-[#FFFDF7] dark:bg-[#14100A] text-[var(--kc-ink)] px-2 py-1">{String(index + 1).padStart(2, "0")}</span>}
                {off > 0 && <span className="absolute bottom-3 left-3 bg-[#C2571B] text-[#FFFDF7] text-[11px] font-bold tracking-widest px-2 py-1">-{off}%</span>}
                <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(product); }} aria-label="Favorite" style={{ borderRadius: 0 }}
                    className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-[#FFFDF7] dark:bg-[#14100A] ${fav ? "text-[#C2571B]" : "text-[var(--kc-ink)]"}`}>
                    <Heart size={15} fill={fav ? "currentColor" : "none"} />
                </button>
            </div>
            <div className="p-4 flex flex-col gap-1 flex-1">
                <span className="k-eyebrow">{product.category || product.brand}</span>
                <h3 className="font-['Space_Grotesk'] text-[17px] font-semibold leading-snug text-[var(--kc-ink)]">{product.title}</h3>
                <div className="flex items-end justify-between mt-auto pt-4">
                    <div className="k-mono">
                        <span className="text-lg font-bold text-[var(--kc-ink)]">${Number(product.price).toFixed(0)}</span>
                        {product.originalPrice && <span className="ml-2 text-xs line-through text-[#8A7B60]">${Number(product.originalPrice).toFixed(0)}</span>}
                    </div>
                    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }} aria-label="Add to cart" style={{ borderRadius: 0 }}
                        className="w-9 h-9 flex items-center justify-center bg-[var(--kc-ink)] text-[var(--kc-bg-inv)] hover:bg-[#C2571B] transition-colors"><Plus size={18} /></button>
                </div>
            </div>
        </Link>
    );
}

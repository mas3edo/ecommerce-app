"use client";
import { useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useStore } from "../../store/store";

export default function ProductActions({ product }) {
    const cart = useStore((s) => s.cart || []);
    const favorites = useStore((s) => s.favorites || []);
    const addToCart = useStore((s) => s.addToCart);
    const toggleFavorite = useStore((s) => s.toggleFavorite);
    const [qty, setQty] = useState(1);
    const inCart = cart.some((i) => i.id === product.id);
    const fav = favorites.some((i) => i.id === product.id);
    const add = () => { for (let i = 0; i < qty; i++) addToCart(product); };
    return (
        <div className="mt-8 space-y-3">
            <div className="flex gap-3">
                <div className="flex items-center border-2 border-[var(--kc-ink)]">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ borderRadius: 0 }} className="w-11 h-12 flex items-center justify-center text-[var(--kc-ink)] hover:bg-[var(--kc-ink)] hover:text-[var(--kc-bg-inv)]"><Minus size={16} /></button>
                    <span className="k-mono w-8 text-center font-bold text-[var(--kc-ink)]">{qty}</span>
                    <button onClick={() => setQty(qty + 1)} style={{ borderRadius: 0 }} className="w-11 h-12 flex items-center justify-center text-[var(--kc-ink)] hover:bg-[var(--kc-ink)] hover:text-[var(--kc-bg-inv)]"><Plus size={16} /></button>
                </div>
                <button onClick={add} className="k-btn flex-1 justify-center !py-0 h-[52px]">Add to cart</button>
                <button onClick={() => toggleFavorite(product)} aria-label="Favorite" style={{ borderRadius: 0 }} className={`w-[52px] h-[52px] border-2 border-[var(--kc-ink)] flex items-center justify-center ${fav ? "bg-[#C2571B] text-[#FFFDF7] border-[#C2571B]" : "text-[var(--kc-ink)]"}`}><Heart size={20} fill={fav ? "currentColor" : "none"} /></button>
            </div>
            {inCart && <Link href="/cart" className="block text-center text-sm font-semibold uppercase tracking-widest text-[#C2571B] no-underline hover:underline">In your cart. View cart →</Link>}
        </div>
    );
}

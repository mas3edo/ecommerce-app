"use client";
import { useEffect, useState } from "react";
import { useStore } from "../store/store";
import Link from "next/link";
import ProductCard from "../components/ui/ProductCard";

export default function FavoritesPage() {
    const [mounted, setMounted] = useState(false);
    const favorites = useStore((s) => s.favorites || []);
    useEffect(() => setMounted(true), []);
    if (!mounted) return <div className="min-h-[60vh]" />;
    return (
        <main className="max-w-7xl mx-auto px-5 py-12 text-[var(--kc-ink)]">
            <div className="border-b-2 border-[var(--kc-ink)] pb-6 mb-10">
                <p className="k-eyebrow mb-3">Saved / {favorites.length}</p>
                <h1 className="font-['Space_Grotesk'] font-bold tracking-[-0.05em] leading-[0.9]" style={{ fontSize: "clamp(3rem,8vw,6.5rem)" }}>Favorites<span className="text-[#C2571B]">.</span></h1>
            </div>
            {favorites.length === 0 ? (
                <div className="border-2 border-dashed border-[var(--kc-ink)]/40 p-16 text-center">
                    <p className="font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.04em] mb-6">Nothing saved yet.</p>
                    <Link href="/Home" className="k-btn">Find something</Link>
                </div>
            ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{favorites.map((p, i) => <ProductCard key={p.id} product={{ ...p, image: p.image || p.image_url, title: p.title || p.name }} index={i} />)}</div>
            )}
        </main>
    );
}

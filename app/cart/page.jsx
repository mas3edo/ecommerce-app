"use client";
import { useEffect, useState } from "react";
import { useStore } from "../store/store";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
    const [mounted, setMounted] = useState(false);
    const cart = useStore((s) => s.cart || []);
    const removeFromCart = useStore((s) => s.removeFromCart);
    const updateQuantity = useStore((s) => s.updateQuantity);
    const clearCart = useStore((s) => s.clearCart);
    useEffect(() => setMounted(true), []);
    if (!mounted) return <div className="min-h-[60vh]" />;

    const subtotal = cart.reduce((a, i) => a + (i.price || 0) * (i.quantity || 1), 0);
    const shipping = subtotal > 0 ? 15 : 0;
    const tax = subtotal * 0.05;
    const total = subtotal + shipping + tax;
    const money = (n) => `$${n.toFixed(2)}`;

    return (
        <main className="max-w-7xl mx-auto px-5 py-12 text-[var(--kc-ink)]">
            <div className="flex items-end justify-between border-b-2 border-[var(--kc-ink)] pb-4 mb-10">
                <h1 className="font-['Space_Grotesk'] text-5xl md:text-6xl font-bold tracking-[-0.045em] leading-none">Your cart <span className="k-mono text-2xl text-[#C2571B] align-top">({cart.length})</span></h1>
                {cart.length > 0 && <button onClick={clearCart} style={{ borderRadius: 0 }} className="k-eyebrow hover:underline">Clear all</button>}
            </div>
            {cart.length === 0 ? (
                <div className="border-2 border-dashed border-[var(--kc-ink)]/40 p-16 text-center">
                    <p className="font-['Space_Grotesk'] text-4xl font-bold tracking-[-0.04em] mb-3">Nothing here yet.</p>
                    <p className="text-[#665A45] dark:text-[#B3A488] mb-8">Your cart is empty. Start with this week's picks.</p>
                    <Link href="/Home" className="k-btn">Browse the shop <ArrowRight size={16} /></Link>
                </div>
            ) : (
                <div className="grid lg:grid-cols-12 gap-10">
                    <ul className="lg:col-span-8 border-t border-[var(--kc-ink)]/30">
                        {cart.map((item, idx) => (
                            <li key={item.id} className="grid grid-cols-[auto_96px_1fr_auto] gap-5 items-center py-6 border-b border-[var(--kc-ink)]/30">
                                <span className="k-mono text-sm text-[#8A7B60] hidden sm:block">{String(idx + 1).padStart(2, "0")}</span>
                                <Link href={`/product/${item.id}`} className="block w-24 h-24 border-2 border-[var(--kc-ink)] overflow-hidden"><img src={item.image} alt="" className="w-full h-full object-cover" /></Link>
                                <div className="min-w-0">
                                    <p className="k-eyebrow">{item.category}</p>
                                    <Link href={`/product/${item.id}`} className="block font-['Space_Grotesk'] text-xl font-semibold no-underline text-[var(--kc-ink)] hover:text-[#C2571B]">{item.title}</Link>
                                    <div className="mt-3 inline-flex items-center border-2 border-[var(--kc-ink)]">
                                        <button onClick={() => item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)} style={{ borderRadius: 0 }} className="w-8 h-8 flex items-center justify-center hover:bg-[var(--kc-ink)] hover:text-[var(--kc-bg-inv)]"><Minus size={14} /></button>
                                        <span className="k-mono w-8 text-center text-sm font-bold">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ borderRadius: 0 }} className="w-8 h-8 flex items-center justify-center hover:bg-[var(--kc-ink)] hover:text-[var(--kc-bg-inv)]"><Plus size={14} /></button>
                                    </div>
                                </div>
                                <div className="text-right"><p className="k-mono text-xl font-bold">{money(item.price * item.quantity)}</p><button onClick={() => removeFromCart(item.id)} style={{ borderRadius: 0 }} className="mt-3 text-[#8A7B60] hover:text-[#C2571B]" aria-label="Remove"><Trash2 size={17} /></button></div>
                            </li>
                        ))}
                    </ul>
                    <aside className="lg:col-span-4 self-start bg-[#1B1710] text-[#F5EFE3] p-7 shadow-[8px_8px_0_#C2571B]">
                        <p className="k-eyebrow !text-[#D9A441] mb-5">Order summary</p>
                        <dl className="k-mono text-sm space-y-3">
                            <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
                            <div className="flex justify-between"><dt>Shipping</dt><dd>{money(shipping)}</dd></div>
                            <div className="flex justify-between"><dt>Tax (5%)</dt><dd>{money(tax)}</dd></div>
                            <div className="flex justify-between border-t border-[#F5EFE3]/30 pt-4 text-xl font-bold"><dt>Total</dt><dd>{money(total)}</dd></div>
                        </dl>
                        <Link href="/checkout" className="k-btn !bg-[#C2571B] !border-[#C2571B] !text-[#FFFDF7] w-full justify-center mt-7">Checkout <ArrowRight size={16} /></Link>
                        <Link href="/Home" className="block text-center mt-4 text-xs uppercase tracking-widest text-[#B3A488] no-underline hover:text-[#F5EFE3]">Keep shopping</Link>
                    </aside>
                </div>
            )}
        </main>
    );
}

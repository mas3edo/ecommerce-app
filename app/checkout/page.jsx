"use client";
import { useState, useEffect } from "react";
import { useStore } from "../store/store";
import { supabase } from "../lib/data";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const field = "w-full bg-transparent border-b-2 border-[var(--kc-ink)] py-3 outline-none text-[var(--kc-ink)] placeholder:text-[#8A7B60] focus:border-[#C2571B] transition-colors";
const uuid = () => "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => { const r = (Math.random() * 16) | 0; return (c === "x" ? r : (r & 3) | 8).toString(16); });

export default function CheckoutPage() {
  const cart = useStore((s) => s.cart || []);
  const clearCart = useStore((s) => s.clearCart);
  const addOrder = useStore((s) => s.addOrder);
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", phone: "" });
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });

  useEffect(() => {
    setMounted(true);
    supabase.auth.getUser().then(({ data }) => { if (data?.user) setUser(data.user); }).catch(() => {});
  }, []);
  if (!mounted) return <div className="min-h-[60vh]" />;

  const subtotal = cart.reduce((a, i) => a + (i.price || 0) * (i.quantity || 1), 0);
  const shipping = subtotal > 0 ? 15 : 0;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;
  const money = (n) => `$${n.toFixed(2)}`;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const fmtCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const fmtExp = (v) => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length >= 3 ? d.slice(0, 2) + "/" + d.slice(2) : d; };

  const place = async (e) => {
    e.preventDefault();
    setLoading(true);
    const items = cart.map((i) => ({ id: i.id, title: i.title || i.name, price: i.price, quantity: i.quantity || 1, image: i.image || i.image_url }));
    const payload = { user_id: user?.id || null, items, subtotal: +subtotal.toFixed(2), shipping, tax: +tax.toFixed(2), total: +total.toFixed(2), status: "confirmed", shipping_name: form.name, shipping_address: form.address, shipping_city: form.city, shipping_phone: form.phone };
    let id = uuid();
    try {
      if (user) { const { data, error } = await supabase.from("orders").insert(payload).select("id").single(); if (!error && data) id = data.id; }
    } catch {}
    addOrder({ id, ...payload, created_at: new Date().toISOString() });
    setOrderId(id); clearCart(); setLoading(false);
  };

  if (orderId) {
    return (
      <main className="max-w-3xl mx-auto px-5 py-24 text-[var(--kc-ink)]">
        <div className="w-14 h-14 bg-[#C2571B] text-[#FFFDF7] flex items-center justify-center mb-8"><Check size={30} /></div>
        <p className="k-eyebrow mb-3">Order confirmed</p>
        <h1 className="font-['Space_Grotesk'] font-bold tracking-[-0.05em] leading-[0.92] mb-6" style={{ fontSize: "clamp(3rem,8vw,6rem)" }}>Thank you<span className="text-[#C2571B]">.</span></h1>
        <p className="k-mono text-sm text-[#665A45] dark:text-[#B3A488] mb-10">Order # {orderId.slice(0, 8).toUpperCase()}</p>
        <div className="flex gap-3"><Link href="/Home" className="k-btn">Keep shopping</Link><Link href="/profile" className="k-btn k-btn-ghost">My orders</Link></div>
      </main>
    );
  }
  if (cart.length === 0) {
    return (<main className="max-w-3xl mx-auto px-5 py-24 text-center text-[var(--kc-ink)]"><h1 className="font-['Space_Grotesk'] text-5xl font-bold tracking-[-0.045em] mb-6">Your cart is empty.</h1><Link href="/Home" className="k-btn">Browse the shop</Link></main>);
  }
  return (
    <main className="max-w-7xl mx-auto px-5 py-12 text-[var(--kc-ink)]">
      <h1 className="font-['Space_Grotesk'] text-5xl md:text-6xl font-bold tracking-[-0.045em] leading-none border-b-2 border-[var(--kc-ink)] pb-4 mb-10">Checkout<span className="text-[#C2571B]">.</span></h1>
      <form onSubmit={place} className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-12">
          <section><p className="k-eyebrow mb-5">01 / Contact & shipping</p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              <input className={field} required placeholder="Full name" value={form.name} onChange={set("name")} />
              <input className={field} type="email" required placeholder="Email" value={form.email} onChange={set("email")} />
              <input className={`${field} sm:col-span-2`} required placeholder="Street address" value={form.address} onChange={set("address")} />
              <input className={field} required placeholder="City" value={form.city} onChange={set("city")} />
              <input className={field} required placeholder="Phone" value={form.phone} onChange={set("phone")} />
            </div></section>
          <section><p className="k-eyebrow mb-5">02 / Payment (demo, nothing is charged)</p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              <input className={`${field} sm:col-span-2 k-mono`} required placeholder="Card number" inputMode="numeric" value={card.number} onChange={(e) => setCard({ ...card, number: fmtCard(e.target.value) })} />
              <input className={`${field} k-mono`} required placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: fmtExp(e.target.value) })} />
              <input className={`${field} k-mono`} required placeholder="CVV" maxLength={4} value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "") })} />
            </div></section>
        </div>
        <aside className="lg:col-span-5 self-start bg-[#1B1710] text-[#F5EFE3] p-7 shadow-[8px_8px_0_#C2571B]">
          <p className="k-eyebrow !text-[#D9A441] mb-5">Your order</p>
          <ul className="space-y-4 mb-6">{cart.map((i) => (<li key={i.id} className="flex gap-3 items-center"><img src={i.image || i.image_url} alt="" className="w-14 h-14 object-cover border border-[#F5EFE3]/30" /><span className="flex-1 text-sm">{i.title || i.name} <span className="text-[#8A7B60]">x{i.quantity}</span></span><span className="k-mono text-sm">{money(i.price * i.quantity)}</span></li>))}</ul>
          <dl className="k-mono text-sm space-y-2 border-t border-[#F5EFE3]/30 pt-4">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{money(shipping)}</dd></div>
            <div className="flex justify-between"><dt>Tax</dt><dd>{money(tax)}</dd></div>
            <div className="flex justify-between text-xl font-bold pt-3"><dt>Total</dt><dd>{money(total)}</dd></div>
          </dl>
          <button type="submit" disabled={loading} className="k-btn !bg-[#C2571B] !border-[#C2571B] !text-[#FFFDF7] w-full justify-center mt-7">{loading ? "Placing..." : "Place order"} <ArrowRight size={16} /></button>
        </aside>
      </form>
    </main>
  );
}

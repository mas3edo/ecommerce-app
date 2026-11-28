import { Phone, Mail, MessageSquare, Clock } from "lucide-react";

export default function SupportPage() {
    const faqs = [["Where is my order?", "Orders ship within 24 hours. You get a tracking link by email as soon as it leaves."], ["How do returns work?", "30 days, any reason. Start a return from your profile and print the label."], ["Is there a warranty?", "Every product has a 2-year warranty through kairo."], ["Which payments do you take?", "All major cards. This demo store does not charge real money."]];
    return (
        <main className="text-[var(--kc-ink)] max-w-7xl mx-auto px-5 py-12">
            <div className="grid lg:grid-cols-12 gap-10 border-b-2 border-[var(--kc-ink)] pb-12 mb-12">
                <h1 className="lg:col-span-7 font-['Space_Grotesk'] font-bold tracking-[-0.05em] leading-[0.9]" style={{ fontSize: "clamp(3rem,8vw,7rem)" }}>Help,<br />from humans<span className="text-[#C2571B]">.</span></h1>
                <div className="lg:col-span-5 space-y-3 self-end">
                    {[[Mail, "support@kairo.store", "Reply within a day"], [Phone, "+1 (800) 123-4567", "Mon to Sun, 9 to 9"], [MessageSquare, "Live chat", "Average wait 2 minutes"]].map(([I, t, d]) => (
                        <div key={t} className="flex items-center gap-4 border-2 border-[var(--kc-ink)] p-4"><I className="text-[#C2571B]" size={22} /><div><p className="font-semibold">{t}</p><p className="text-xs text-[#8A7B60] flex items-center gap-1"><Clock size={11} />{d}</p></div></div>
                    ))}
                </div>
            </div>
            <div className="grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-5"><p className="k-eyebrow mb-3">FAQ</p><h2 className="font-['Space_Grotesk'] text-4xl font-bold tracking-[-0.04em]">Quick answers</h2></div>
                <div className="lg:col-span-7 border-t-2 border-[var(--kc-ink)]">
                    {faqs.map(([q, a]) => (<details key={q} className="group border-b border-[var(--kc-ink)]/30 py-5"><summary className="cursor-pointer font-['Space_Grotesk'] text-xl font-semibold list-none flex justify-between">{q}<span className="text-[#C2571B] group-open:rotate-45 transition-transform text-2xl leading-none">+</span></summary><p className="mt-3 text-[#665A45] dark:text-[#B3A488] max-w-xl">{a}</p></details>))}
                </div>
            </div>
        </main>
    );
}

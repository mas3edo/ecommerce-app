"use client";

import { ArrowRight, Laptop, Smartphone, Headphones, Gamepad2, Blocks } from "lucide-react";
import Link from "next/link";

const ICON_MAP = { Laptop, Smartphone, Headphones, Gamepad2, Blocks };

export default function CategoryGrid({ categories }) {
    return (
        <>
            {/* Header */}
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                    <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.03em] text-[#1B1710] dark:text-[#F5EFE3] mb-1.5">
                        Shop by Category
                    </h2>
                    <p className="text-[#665A45] dark:text-[#B3A488] text-[0.9375rem]">Discover the best in modern tech.</p>
                </div>
                <Link href="/Home/category" className="flex items-center gap-1.5 text-[#C2571B] dark:text-[#DF9C6C] font-semibold text-sm no-underline hover:text-[#8F3E0F] dark:hover:text-[#D9A441] transition-colors">
                    View All <ArrowRight size={16} />
                </Link>
            </div>

            {/* Grid */}
            <div className="grid gap-5" style={{gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))'}}>
                {categories.map((category) => {
                    const Icon = ICON_MAP[category.iconName] || Blocks;
                    return (
                        <Link key={category.id} href={category.href}
                            className="group flex flex-col items-start bg-[#FFFDF7] dark:bg-[#1B1710] border border-[rgba(194,87,27,0.16)] dark:border-[rgba(194,87,27,0.25)] rounded-[20px] p-6 no-underline transition-all duration-300 hover:border-[rgba(194,87,27,0.45)] hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(27,23,16,0.12)] dark:hover:shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_30px_rgba(194,87,27,0.15)]"
                        >
                            <div className="w-[52px] h-[52px] rounded-[14px] bg-[rgba(194,87,27,0.09)] dark:bg-[rgba(194,87,27,0.14)] border border-[rgba(194,87,27,0.22)] flex items-center justify-center mb-14 text-[#C2571B] dark:text-[#DF9C6C]">
                                <Icon size={22} />
                            </div>
                            <h3 className="font-['Space_Grotesk'] text-[#1B1710] dark:text-[#F5EFE3] text-[1.0625rem] font-bold mb-1">
                                {category.title}
                            </h3>
                            <p className="text-[#8A7B60] text-[0.875rem]">{category.description}</p>
                        </Link>
                    );
                })}
            </div>
        </>
    );
}

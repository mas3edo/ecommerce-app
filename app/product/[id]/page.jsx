import { fetchProductById } from "../../lib/data";
import { Star, ArrowLeft, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import Link from "next/link";
import ProductActions from "./ProductActions";

const StarRating = ({ rating, count }) => {
    const filledStars = Math.floor(rating || 5);
    return (
        <div className="flex items-center gap-1.5">
            <div className="flex text-[#facc15]">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        size={16}
                        fill={i < filledStars ? "currentColor" : "none"}
                        className={i < filledStars ? "text-[#facc15]" : "text-gray-300"}
                    />
                ))}
            </div>
            <span className="text-sm text-[#8A7B60] font-medium ml-1">({count || '0'} reviews)</span>
        </div>
    );
};

export default async function ProductDetail({ params }) {
    // Await params for Next.js 15+ 
    const { id } = await params;

    // Fetch product (Supabase with bundled-catalog fallback)
    const dbProduct = await fetchProductById(id);
    const error = dbProduct ? null : new Error("not found");

    if (error || !dbProduct) {
        return (
            <div className="min-h-screen bg-white dark:bg-[#221C12] flex flex-col items-center justify-center p-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h1>
                    <p className="text-gray-500 dark:text-[#8A7B60] mb-8">We couldn't find the product you're looking for. It may have been removed or the ID is invalid.</p>
                    <Link href="/Home" className="px-6 py-3 bg-emerald-500 text-gray-900 dark:text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors inline-flex items-center gap-2">
                        <ArrowLeft size={18} /> Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    // Normalize product data
    const product = {
        ...dbProduct,
        title: dbProduct.title || dbProduct.name || "Unknown Product",
        description: dbProduct.description || "No description available.",
        price: dbProduct.price ?? 0,
        originalPrice: dbProduct.original_price || dbProduct.originalPrice,
        image: dbProduct.image || dbProduct.image_url || dbProduct.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
        rating: dbProduct.rating ?? 5,
        reviews: dbProduct.reviews || dbProduct.review_count || Math.floor(Math.random() * 500)
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#1B1710] font-['Inter',sans-serif]">
            {/* Breadcrumb / Back Navigation */}
            <div className="bg-white dark:bg-[#221C12] border-b border-gray-200 dark:border-white/5 py-4">
                <div className="max-w-7xl mx-auto px-6">
                    <Link href="/Home" className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-[#8A7B60] hover:text-emerald-400 font-medium transition-colors border border-transparent hover:border-emerald-200 px-3 py-1.5 rounded-lg -ml-3">
                        <ArrowLeft size={16} />
                        Back to Shop
                    </Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">

                    {/* Image Section */}
                    <div className="w-full md:w-1/2 lg:w-[500px] shrink-0  top-24">
                        <div className="aspect-square bg-white dark:bg-[#221C12] rounded-3xl border border-gray-200 dark:border-white/5 flex items-center justify-center p-8 relative overflow-hidden mix-blend-multiply shadow-sm">
                            {(product.isHotDeal || product.originalPrice) && (
                                <div className="absolute top-6 left-6 z-10 bg-[#f97316] text-gray-900 dark:text-white text-xs font-bold px-3 py-1.5 rounded-md shadow-sm tracking-wide">
                                    HOT DEAL
                                </div>
                            )}
                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-full object-contain mix-blend-darken filter drop-shadow-md hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="flex-1 w-full pt-4 md:pt-0">
                        {product.brand && (
                            <div className="text-emerald-400 font-bold text-sm tracking-wider uppercase mb-3 px-2 py-0.5 bg-emerald-50 inline-block rounded-md">
                                {product.brand}
                            </div>
                        )}
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#2A2118] leading-[1.15] tracking-tight mb-5">
                            {product.title}
                        </h1>

                        <div className="mb-6 flex items-center gap-4">
                            <StarRating rating={product.rating} count={product.reviews} />
                            {product.rating >= 4.5 && (
                                <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-md">
                                    Top Rated
                                </span>
                            )}
                        </div>

                        <div className="mb-8 flex items-end gap-3">
                            <span className="text-4xl font-black text-[#C2571B] font-['inter',sans-serif]">
                                ${Number(product.price).toFixed(2)}
                            </span>
                            {product.originalPrice && (
                                <span className="text-lg text-[#94a3b8] font-semibold line-through pb-1">
                                    ${Number(product.originalPrice).toFixed(2)}
                                </span>
                            )}
                        </div>

                        <p className="text-[#665A45] text-base leading-relaxed mb-8">
                            {product.description}
                        </p>

                        {/* Specs (if available) */}
                        {(product.ram || product.storage || product.color) && (
                            <div className="mb-8 p-5 bg-white dark:bg-[#221C12] rounded-2xl border border-gray-200 dark:border-white/5 grid grid-cols-2 gap-4">
                                {product.ram && (
                                    <div>
                                        <div className="text-xs text-slate-500 font-medium mb-1">RAM Memory</div>
                                        <div className="text-sm font-bold text-gray-900 dark:text-white">{product.ram} GB</div>
                                    </div>
                                )}
                                {product.storage && (
                                    <div>
                                        <div className="text-xs text-slate-500 font-medium mb-1">Internal Storage</div>
                                        <div className="text-sm font-bold text-gray-900 dark:text-white">{product.storage} GB</div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Actions (Client Component) */}
                        <div className="pt-2 border-t border-gray-200 dark:border-white/5">
                            <ProductActions product={product} />
                        </div>

                        {/* Trust Badges */}
                        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center shrink-0">
                                    <Truck size={20} />
                                </div>
                                <span className="text-sm font-semibold text-gray-700 dark:text-[#EDE5D3] leading-tight">Free USA<br />Shipping</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-green-50 text-green-500 rounded-full flex items-center justify-center shrink-0">
                                    <ShieldCheck size={20} />
                                </div>
                                <span className="text-sm font-semibold text-gray-700 dark:text-[#EDE5D3] leading-tight">1 Year<br />Warranty</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-full flex items-center justify-center shrink-0">
                                    <RefreshCw size={20} />
                                </div>
                                <span className="text-sm font-semibold text-gray-700 dark:text-[#EDE5D3] leading-tight">30-Day<br />Returns</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

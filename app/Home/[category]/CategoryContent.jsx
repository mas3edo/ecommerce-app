"use client";
import { useState, useMemo } from "react";
import { Heart, ShoppingCart, Star, SlidersHorizontal } from "lucide-react";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import { useStore } from "../../store/store";
import ProductCard from "../../components/ui/ProductCard";

// Helper component for star ratings
const StarRating = ({ rating, count }) => {
    const filledStars = Math.floor(rating || 5);
    return (
        <div className="flex items-center gap-1.5 mb-2">
            <div className="flex text-[#facc15]">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        size={14}
                        fill={i < filledStars ? "currentColor" : "none"}
                        className={i < filledStars ? "text-[#facc15]" : "text-gray-300"}
                    />
                ))}
            </div>
            <span className="text-xs text-[#8A7B60] font-medium">({count || '0'} reviews)</span>
        </div>
    );
};

export default function CategoryContent({ initialProducts, displayCategory }) {
    // Zustand Global Store hooks
    const addToCart = useStore(state => state.addToCart);
    const cart = useStore(state => state.cart);
    const toggleFavorite = useStore(state => state.toggleFavorite);
    const favorites = useStore(state => state.favorites);

    // Determine dynamic filter options based on the passed products
    const availableBrands = useMemo(() => {
        const brands = new Set(initialProducts.map(p => p.brand).filter(Boolean));
        return Array.from(brands).sort();
    }, [initialProducts]);

    const maxProductPrice = useMemo(() => {
        if (initialProducts.length === 0) return 2500;
        return Math.max(...initialProducts.map(p => Number(p.price) || 0));
    }, [initialProducts]);

    const availableRams = useMemo(() => {
        const rams = new Set(initialProducts.map(p => p.ram).filter(Boolean));
        return Array.from(rams).sort((a, b) => parseInt(a) - parseInt(b));
    }, [initialProducts]);

    const availableStorages = useMemo(() => {
        const strg = new Set(initialProducts.map(p => p.storage).filter(Boolean));
        return Array.from(strg).sort((a, b) => parseInt(a) - parseInt(b));
    }, [initialProducts]);

    // Filter states
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [priceRange, setPriceRange] = useState(maxProductPrice);
    const [selectedRam, setSelectedRam] = useState(null);
    const [selectedStorage, setSelectedStorage] = useState(null);
    const [minRating, setMinRating] = useState(0);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Compute filtered products
    const filteredProducts = useMemo(() => {
        return initialProducts.filter(p => {
            if (p.price > priceRange) return false;
            if (selectedBrands.length > 0 && (!p.brand || !selectedBrands.includes(p.brand))) return false;
            if (selectedRam && p.ram !== selectedRam) return false;
            if (selectedStorage && p.storage !== selectedStorage) return false;
            if (minRating > 0 && (p.rating || 5) < minRating) return false;
            return true;
        });
    }, [initialProducts, selectedBrands, priceRange, selectedRam, selectedStorage, minRating]);

    return (
        <div className="max-w-7xl mx-auto px-5 py-10 text-[var(--kc-ink)]">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 border-b-2 border-[var(--kc-ink)] pb-6">
                <div>
                    <p className="k-eyebrow mb-3">Collection / {filteredProducts.length} items</p>
                    <h1 className="font-['Space_Grotesk'] font-bold tracking-[-0.05em] leading-[0.9]" style={{fontSize:'clamp(3rem,8vw,6.5rem)'}}>{displayCategory}<span className="text-[#C2571B]">.</span></h1>
                </div>
                <div className="lg:hidden"><button onClick={() => setIsFilterOpen(true)} className="k-btn k-btn-ghost"><SlidersHorizontal size={16} /> Filter ({filteredProducts.length})</button></div>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 items-start">
                <FilterSidebar
                    availableBrands={availableBrands}
                    availableRams={availableRams}
                    availableStorages={availableStorages}
                    maxPossiblePrice={maxProductPrice}
                    selectedBrands={selectedBrands}
                    setSelectedBrands={setSelectedBrands}
                    priceRange={priceRange}
                    setPriceRange={setPriceRange}
                    selectedRam={selectedRam}
                    setSelectedRam={setSelectedRam}
                    selectedStorage={selectedStorage}
                    setSelectedStorage={setSelectedStorage}
                    minRating={minRating}
                    setMinRating={setMinRating}
                    isOpen={isFilterOpen}
                    onClose={() => setIsFilterOpen(false)}
                />

                <div className="flex-1 w-full">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-2 xl:grid-cols-3 gap-5">
                            {filteredProducts.map((product, i) => <ProductCard key={product.id} product={product} index={i} />)}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-48 border-2 border-dashed border-[var(--kc-ink)]/40"><p className="text-[#8A7B60]">No products match the selected filters.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

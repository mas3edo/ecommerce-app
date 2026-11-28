import { fetchCategories, fetchProducts } from "../../lib/data";
import CategoryContent from "./CategoryContent";

export default async function CategoryPage({ params }) {
    const { category } = await params;

    const categories = await fetchCategories();

    const normalizedParam = category.toLowerCase().replace(/-/g, '');
    const currentCategory = categories.find(cat =>
        (cat.name || cat.title || '').toLowerCase().replace(/\s+/g, '') === normalizedParam
    );

    // Products for this category: match by category_id when the real
    // backend provides it, otherwise by category name (bundled catalog).
    const allProducts = await fetchProducts();
    const wanted = (currentCategory?.name || currentCategory?.title || category || "")
        .toLowerCase().replace(/\s+/g, '');
    let rawData = allProducts.filter((p) => {
        if (currentCategory?.id != null && p.category_id === currentCategory.id) return true;
        const pc = String(p.category || "").toLowerCase().replace(/\s+/g, '');
        return pc && pc === wanted;
    });

    const data = rawData.map(p => ({
        ...p,
        title: p.title || p.name || "Unknown Product",
        description: p.description || "No description available.",
        price: p.price ?? 0,
        originalPrice: p.original_price || p.originalPrice,
        image: p.image || p.image_url || p.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
        rating: p.rating ?? 5,
        reviews: p.reviews || p.review_count || Math.floor(Math.random() * 500)
    }));

    if (!currentCategory) {
        return (
            <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5 text-[var(--kc-ink)]">
                <p className="k-eyebrow mb-3">404</p>
                <h1 className="font-['Space_Grotesk'] text-5xl font-bold tracking-[-0.045em] mb-6">Nothing here.</h1>
                <a href="/Home" className="k-btn">Back to the shop</a>
            </main>
        );
    }
    const displayCategory = currentCategory?.name || currentCategory?.title || category.charAt(0).toUpperCase() + category.slice(1);

    return <CategoryContent initialProducts={data} displayCategory={displayCategory} />;
}

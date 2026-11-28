import { createClient } from "@supabase/supabase-js";
import { SEED_PRODUCTS, SEED_CATEGORIES } from "./seed";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create the client only when configured. A missing/invalid env no
// longer crashes every page that imports this module.
let _client = null;
export function getSupabase() {
    if (!supabaseUrl || !supabaseKey) return null;
    if (!_client) {
        try {
            _client = createClient(supabaseUrl, supabaseKey);
        } catch {
            _client = null;
        }
    }
    return _client;
}

// Kept for existing imports (auth pages, admin, checkout, profile).
// May be null when env is missing - callers already handle errors.
export const supabase = getSupabase();

export function isBackendConfigured() {
    return Boolean(supabase);
}

// Race a promise against a timeout so a dead/paused project fails
// fast instead of hanging the page forever.
function withTimeout(promise, ms = 8000) {
    return Promise.race([
        promise,
        new Promise((_, reject) =>
            setTimeout(() => reject(new Error("backend timeout")), ms)
        ),
    ]);
}

async function safeQuery(buildQuery, fallback) {
    const client = getSupabase();
    if (!client) return fallback;
    try {
        const { data, error } = await withTimeout(buildQuery(client));
        if (error || !data || (Array.isArray(data) && data.length === 0)) {
            return fallback;
        }
        return data;
    } catch (err) {
        console.warn("Supabase unreachable, using bundled catalog:", err?.message);
        return fallback;
    }
}

export async function fetchProducts() {
    return safeQuery(
        (c) => c.from("products").select("*"),
        SEED_PRODUCTS
    );
}

export async function fetchProductById(id) {
    const numId = Number(id);
    const fallback =
        SEED_PRODUCTS.find((p) => p.id === numId || String(p.id) === String(id)) ||
        null;
    return safeQuery(
        (c) => c.from("products").select("*").eq("id", id).single(),
        fallback
    );
}

export async function fetchCategories() {
    return safeQuery(
        (c) => c.from("categories").select("*"),
        SEED_CATEGORIES
    );
}

export async function searchProducts(term) {
    const q = (term || "").trim();
    if (!q) return [];
    const lower = q.toLowerCase();
    const fallback = SEED_PRODUCTS.filter(
        (p) =>
            p.title.toLowerCase().includes(lower) ||
            (p.description || "").toLowerCase().includes(lower) ||
            (p.brand || "").toLowerCase().includes(lower)
    ).slice(0, 5);
    // Search both historical column spellings on the real backend.
    return safeQuery(
        (c) =>
            c
                .from("products")
                .select("id, title, name, price, image, image_url")
                .or(`title.ilike.%${q}%,name.ilike.%${q}%`)
                .limit(5),
        fallback
    );
}

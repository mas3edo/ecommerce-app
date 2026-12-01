import { createClient } from "@supabase/supabase-js";
import { SEED_PRODUCTS, SEED_CATEGORIES } from "./seed";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create the client only when configured. A missing/invalid env no
// longer crashes every page that imports this module.
let _client = null;
export function getSupabase() {
    // Demo store: the old Supabase project is gone, so never use a remote backend.
    if (true) return null;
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

// In-browser demo accounts (localStorage). Passwords are SHA-256 hashed.
const USERS_KEY = "kairo_users";
const SESSION_KEY = "kairo_session";
const listeners = new Set();
const hasLS = () => typeof window !== "undefined" && !!window.localStorage;
const readJSON = (k, d) => { try { return JSON.parse(window.localStorage.getItem(k)) ?? d; } catch { return d; } };
async function sha(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("kairo:" + text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
const toUser = (u) => ({ id: u.id, email: u.email, user_metadata: { full_name: u.name }, identities: [{}] });
function currentSession() {
    if (!hasLS()) return null;
    const id = window.localStorage.getItem(SESSION_KEY);
    const u = id && readJSON(USERS_KEY, []).find((x) => x.id === id);
    return u ? { user: toUser(u) } : null;
}
function emit(event) { const s = currentSession(); listeners.forEach((f) => { try { f(event, s); } catch {} }); }
const localAuth = {
    getUser: async () => { const s = currentSession(); return { data: { user: s ? s.user : null }, error: null }; },
    getSession: async () => ({ data: { session: currentSession() }, error: null }),
    signUp: async ({ email, password, options }) => {
        if (!hasLS()) return { data: null, error: { message: "Storage unavailable" } };
        const users = readJSON(USERS_KEY, []);
        const mail = String(email).trim().toLowerCase();
        if (users.some((u) => u.email === mail)) return { data: { user: { identities: [] } }, error: null };
        const u = { id: "u_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), email: mail, name: options?.data?.full_name || "", hash: await sha(password) };
        users.push(u);
        window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
        window.localStorage.setItem(SESSION_KEY, u.id);
        emit("SIGNED_IN");
        return { data: { user: toUser(u), session: currentSession() }, error: null };
    },
    signInWithPassword: async ({ email, password }) => {
        if (!hasLS()) return { data: null, error: { message: "Storage unavailable" } };
        const mail = String(email).trim().toLowerCase();
        const u = readJSON(USERS_KEY, []).find((x) => x.email === mail);
        if (!u || u.hash !== (await sha(password))) return { data: null, error: { message: "Invalid email or password." } };
        window.localStorage.setItem(SESSION_KEY, u.id);
        emit("SIGNED_IN");
        return { data: { user: toUser(u), session: currentSession() }, error: null };
    },
    signOut: async () => { if (hasLS()) window.localStorage.removeItem(SESSION_KEY); emit("SIGNED_OUT"); return { error: null }; },
    onAuthStateChange: (cb) => { listeners.add(cb); return { data: { subscription: { unsubscribe() { listeners.delete(cb); } } } }; },
};
const OFFLINE = { message: "Backend offline (demo mode)" };
function makeOfflineClient() {
    // Chainable no-op: any .from().select().eq()... resolves to an error
    // result instead of throwing, so pages degrade instead of crashing.
    const result = { data: null, error: OFFLINE, count: 0 };
    const chain = new Proxy(function () {}, {
        get: (_t, prop) => (prop === "then" ? (res) => res(result) : chain),
        apply: () => chain,
    });
    return {
        from: () => chain,
        rpc: () => chain,
        auth: localAuth,
    };
}

const _real = getSupabase();
export const supabase = _real || makeOfflineClient();

export function isBackendConfigured() {
    return Boolean(_real);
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

"use client";

import { useState, useEffect, useRef } from "react";
import { ShoppingCart, User, Search, X, Menu, LogOut, Heart, LayoutDashboard, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { supabase, searchProducts } from "../../lib/data";
import { useStore } from "../../store/store";

const categories = [
    "Phones",
    "Laptops",
    "Audio",
    "Gaming",
    "Accessories",
];

function Icon({ children, href, onClick, count, label, active }) {
    const inner = (
        <span className={`relative inline-flex w-9 h-9 md:w-10 md:h-10 items-center justify-center transition-colors ${active ? "text-[#C2571B]" : "text-[#1B1710] dark:text-[#F5EFE3] hover:text-[#C2571B]"}`}>
            {children}
            {count > 0 && <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 bg-[#C2571B] text-[#FFFDF7] text-[10px] font-bold rounded-full flex items-center justify-center">{count > 99 ? "99+" : count}</span>}
        </span>
    );
    return href ? <Link href={href} aria-label={label}>{inner}</Link> : <button onClick={onClick} aria-label={label} style={{borderRadius:0}}>{inner}</button>;
}

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const cart = useStore((state) => state.cart || []);
    const favorites = useStore((state) => state.favorites || []);

    // Derived counts
    const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
    const favCount = favorites.length;

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);
    const [authUser, setAuthUser] = useState(null);
    const userDropdownRef = useRef(null);

        // Theme state
        const { setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    
    useEffect(() => setMounted(true), []);
    
    const toggleTheme = () => {
            setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
    };

    // Fetch current user for avatar/initials
    useEffect(() => {
        if (!supabase) return;
        supabase.auth.getUser().then(({ data }) => {
            if (data?.user) setAuthUser(data.user);
        }).catch(() => {});
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
            setAuthUser(session?.user || null);
        });
        return () => subscription.unsubscribe();
    }, []);

    // Close user dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (userDropdownRef.current && !userDropdownRef.current.contains(e.target)) {
                setUserDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const isAdmin = authUser?.app_metadata?.role === 'admin';
    const userInitials = (authUser?.user_metadata?.full_name || authUser?.email || "U").slice(0, 2).toUpperCase();

    // Live Search State
    const [searchValue, setSearchValue] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [searchedFor, setSearchedFor] = useState("");
    const searchRef = useRef(null);
    const mobileSearchRef = useRef(null);
    const mobileMenuRef = useRef(null);

    // Close search dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setSearchResults([]); // close desktop dropdown
            }
            if (mobileSearchRef.current && !mobileSearchRef.current.contains(event.target)) {
                // close mobile dropdown if user taps elsewhere inside menu
                setSearchResults([]);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Close mobile menu on route change (works even if a Link click doesn't fire)
    useEffect(() => {
        setMobileOpen(false);
        setDropdownOpen(false);
        setUserDropdownOpen(false);
        setSearchResults([]);
    }, [pathname]);

    // Debounced Supabase Live Search
    useEffect(() => {
        const fetchResults = async () => {
            if (!searchValue.trim()) {
                setSearchResults([]);
                return;
            }
            setIsSearching(true);
            const data = await searchProducts(searchValue);
            setSearchResults(
                (data || []).map((d) => ({
                    id: d.id,
                    name: d.title || d.name,
                    price: d.price,
                    image_url: d.image || d.image_url,
                }))
            );
            setSearchedFor(searchValue);
            setIsSearching(false);
        };

        const timeoutId = setTimeout(fetchResults, 300); // 300ms debounce
        return () => clearTimeout(timeoutId);
    }, [searchValue]);

    const handleLogout = async () => {
        if (supabase) await supabase.auth.signOut();
        router.push("/");
    };

    const goFirstResult = () => {
        if (searchResults[0]) {
            router.push(`/product/${searchResults[0].id}`);
            setSearchValue("");
            setSearchResults([]);
            setMobileOpen(false);
        }
    };
    const onSearchKey = (e) => {
        if (e.key === "Enter") { e.preventDefault(); goFirstResult(); }
        if (e.key === "Escape") { setSearchValue(""); setSearchResults([]); e.currentTarget.blur(); }
    };
    useEffect(() => {
        const onKey = (e) => { if (e.key === "Escape") { setMobileOpen(false); setUserDropdownOpen(false); } };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);
    const isActive = (href) => pathname === href || (href !== "/Home" && pathname?.toLowerCase().startsWith(href.toLowerCase() + "/"));

    const handleMobileResultSelect = (productId) => {
        router.push(`/product/${productId}`);
        setSearchValue("");
        setSearchResults([]);
        setMobileOpen(false);
    };

    const navLinks = [
        { href: "/Home/new-arrivals", label: "New" },
        { href: "/Home/deals", label: "Deals" },
        { href: "/Home/about", label: "Story" },
        { href: "/Home/support", label: "Help" },
    ];
    return (
        <header className="sticky top-0 z-[100] bg-[#F5EFE3]/95 dark:bg-[#14100A]/95 backdrop-blur-md font-['Inter',sans-serif]">
            <div className="bg-[#1B1710] text-[#DACFB6] text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-center py-2 px-3 whitespace-nowrap overflow-hidden">
                Free shipping over $99 <span className="text-[#C2571B] mx-1.5 sm:mx-2">/</span> <span className="hidden sm:inline">30-day returns <span className="text-[#C2571B] mx-2">/</span> </span>Code KAIRO10
            </div>
            <div className="max-w-7xl mx-auto px-3 sm:px-5 h-16 flex md:grid md:grid-cols-[1fr_auto_1fr] items-center border-b-2 border-[#1B1710] dark:border-[#F5EFE3]">
                <nav className="hidden md:flex items-center gap-3 lg:gap-7">
                    {navLinks.map(l => (
                        <Link key={l.href} href={l.href} className={`text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.08em] lg:tracking-[0.12em] no-underline transition-colors ${isActive(l.href) ? 'text-[#C2571B]' : 'text-[#1B1710] dark:text-[#F5EFE3] hover:text-[#C2571B]'}`}>{l.label}</Link>
                    ))}
                </nav>
                <button className="md:hidden justify-self-start shrink-0" onClick={() => setMobileOpen(v => !v)} style={{borderRadius:0}} aria-label="Menu" aria-expanded={mobileOpen}>
                    <span className="inline-flex w-10 h-10 items-center justify-center text-[#1B1710] dark:text-[#F5EFE3]">{mobileOpen ? <X size={22} /> : <Menu size={22} />}</span>
                </button>
                <Link href="/Home" className="no-underline justify-self-center flex-1 md:flex-none text-center min-w-0" aria-label="kairo. home">
                    <span className="font-['Space_Grotesk'] text-[1.7rem] sm:text-[2rem] font-bold tracking-[-0.06em] text-[#1B1710] dark:text-[#FFFDF7] leading-none">kairo<span className="text-[#C2571B]">.</span></span>
                </Link>
                <div className="flex items-center justify-self-end gap-0 md:gap-0.5 shrink-0">
                    <div ref={searchRef} className="relative hidden md:block mr-2">
                        <input value={searchValue} onChange={(e) => setSearchValue(e.target.value)} placeholder="Search" onKeyDown={onSearchKey} aria-label="Search products" className="w-24 lg:w-36 focus:w-40 lg:focus:w-56 transition-all bg-transparent border-b border-[#1B1710]/40 dark:border-[#F5EFE3]/40 focus:border-[#C2571B] outline-none text-sm py-1.5 text-[#1B1710] dark:text-[#F5EFE3] placeholder:text-[#8A7B60]" />
                        {searchValue.trim() && searchedFor === searchValue && !isSearching && searchResults.length === 0 && (
                            <div className="absolute right-0 top-[calc(100%+10px)] w-64 bg-[#FFFDF7] dark:bg-[#1B1710] border-2 border-[#1B1710] dark:border-[#F5EFE3] z-[110] p-3 text-sm text-[#8A7B60]">No results</div>
                        )}
                        {searchResults.length > 0 && (
                            <div className="absolute right-0 top-[calc(100%+10px)] w-80 bg-[#FFFDF7] dark:bg-[#1B1710] border-2 border-[#1B1710] dark:border-[#F5EFE3] z-[110]">
                                {searchResults.slice(0, 5).map(p => (
                                    <Link key={p.id} href={`/product/${p.id}`} onClick={() => { setSearchValue(""); setSearchResults([]); }} className="flex items-center gap-3 p-3 no-underline border-b border-[#1B1710]/10 last:border-0 hover:bg-[#F5EFE3] dark:hover:bg-[#221C12]">
                                        <img src={p.image_url} alt="" className="w-11 h-11 object-cover" />
                                        <div className="min-w-0"><div className="text-sm font-semibold truncate text-[#1B1710] dark:text-[#F5EFE3]">{p.name}</div><div className="text-xs text-[#C2571B] font-mono">${p.price}</div></div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                    {mounted && <Icon onClick={toggleTheme} label="Theme">{resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</Icon>}
                    <Icon active={isActive("/favorite")} href="/favorite" count={favCount} label="Favorites"><Heart size={18} /></Icon>
                    <Icon active={isActive("/cart")} href="/cart" count={cartCount} label="Cart"><ShoppingCart size={18} /></Icon>
                    <div ref={userDropdownRef} className="relative">
                        {authUser ? (
                            <button aria-label="Account menu" aria-expanded={userDropdownOpen} onClick={() => setUserDropdownOpen(v => !v)} style={{borderRadius:0}} className="w-9 h-9 ml-1 bg-[#1B1710] dark:bg-[#F5EFE3] text-[#F5EFE3] dark:text-[#1B1710] text-xs font-bold">{userInitials}</button>
                        ) : (
                            <Icon href="/" label="Sign in"><User size={18} /></Icon>
                        )}
                        {userDropdownOpen && (
                            <div className="absolute right-0 top-[calc(100%+10px)] w-52 bg-[#FFFDF7] dark:bg-[#1B1710] border-2 border-[#1B1710] dark:border-[#F5EFE3] z-[200]">
                                <Link href="/profile" className="flex items-center gap-2 px-4 py-3 text-sm no-underline text-[#1B1710] dark:text-[#F5EFE3] hover:bg-[#F5EFE3] dark:hover:bg-[#221C12]"><User size={15} /> Profile</Link>
                                {isAdmin && <Link href="/admin" className="flex items-center gap-2 px-4 py-3 text-sm no-underline text-[#1B1710] dark:text-[#F5EFE3] hover:bg-[#F5EFE3] dark:hover:bg-[#221C12]"><LayoutDashboard size={15} /> Admin</Link>}
                                <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-3 text-sm text-left text-[#C2571B] hover:bg-[#F5EFE3] dark:hover:bg-[#221C12]" style={{borderRadius:0}}><LogOut size={15} /> Sign out</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="hidden md:block border-b border-[#1B1710]/15 dark:border-[#F5EFE3]/15">
                <div className="max-w-7xl mx-auto px-5 h-10 flex items-center justify-center gap-9">
                    {categories.map(c => (
                        <Link key={c} href={`/Home/${c.toLowerCase()}`} className={`text-[12px] uppercase tracking-[0.14em] no-underline transition-colors ${isActive(`/Home/${c.toLowerCase()}`) ? "text-[#C2571B] font-semibold" : "text-[#665A45] dark:text-[#B3A488] hover:text-[#C2571B]"}`}>{c}</Link>
                    ))}
                </div>
            </div>
            {mobileOpen && (
                <div className="md:hidden bg-[#F5EFE3] dark:bg-[#14100A] border-b-2 border-[#1B1710] px-5 py-4 flex flex-col gap-1 max-h-[calc(100vh-7.5rem)] overflow-y-auto">
                    <div ref={mobileSearchRef} className="mb-2">
                        <input value={searchValue} onKeyDown={onSearchKey} onChange={(e) => setSearchValue(e.target.value)} placeholder="Search products" aria-label="Search products" className="w-full bg-transparent border-b border-[#1B1710]/40 py-2 outline-none text-[#1B1710] dark:text-[#F5EFE3]" />
                        {searchValue.trim() && searchedFor === searchValue && !isSearching && searchResults.length === 0 && <div className="py-2 text-sm text-[#8A7B60]">No results</div>}
                        {searchResults.slice(0, 4).map(p => (
                            <button key={p.id} onClick={() => handleMobileResultSelect(p.id)} style={{borderRadius:0}} className="w-full text-left py-2 text-sm text-[#1B1710] dark:text-[#F5EFE3]">{p.name} <span className="text-[#C2571B] font-mono">${p.price}</span></button>
                        ))}
                    </div>
                    {[...navLinks, ...categories.map(c => ({ href: `/Home/${c.toLowerCase()}`, label: c }))].map(l => (
                        <Link key={l.href} href={l.href} className={`py-2 text-lg font-['Space_Grotesk'] font-semibold no-underline ${isActive(l.href) ? "text-[#C2571B]" : "text-[#1B1710] dark:text-[#F5EFE3]"}`}>{l.label}</Link>
                    ))}
                </div>
            )}
        </header>
    );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getSupabase } from "../lib/data";
import LoadingAnimation from "./LoadingAnimation";

// Pages anyone can browse without an account (storefront).
// Everything else (checkout, profile, admin, setup-admin) needs a session.
const PUBLIC_PREFIXES = ["/", "/Home", "/product", "/auth/callback"];

function isPublic(pathname) {
    return PUBLIC_PREFIXES.some(
        (p) => pathname === p || pathname.startsWith(p + "/")
    );
}

export default function RouteGuard({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const supabase = getSupabase();

        // No backend configured: open demo mode, no redirects.
        if (!supabase) {
            setChecking(false);
            return;
        }

        const checkSession = async () => {
            try {
                const { data: { session } } = await supabase.auth.getSession();
                if (!session) {
                    if (!isPublic(pathname)) {
                        router.replace("/");
                    } else {
                        setChecking(false);
                    }
                } else {
                    // Signed-in users land on the storefront, not the login page
                    if (pathname === "/") {
                        router.replace("/Home");
                    } else {
                        setChecking(false);
                    }
                }
            } catch {
                // Backend unreachable: stay on the page, don't bounce users
                setChecking(false);
            }
        };

        checkSession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (!session) {
                if (!isPublic(pathname)) {
                    router.replace("/");
                }
            } else {
                if (pathname === "/") {
                    router.replace("/Home");
                }
            }
        });

        return () => subscription.unsubscribe();
    }, [router, pathname]);

    if (checking) {
        return <LoadingAnimation />;
    }

    return <>{children}</>;
}

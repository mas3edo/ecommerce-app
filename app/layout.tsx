import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import RouteGuard from "./components/RouteGuard";
import RouteChangeLoader from "./components/RouteChangeLoader";
import { ThemeProvider } from "./components/ThemeProvider";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "kairo.",
  description: "kairo. - Tech that earns its keep. Laptops, audio & accessories.",
};

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} antialiased bg-[#F5EFE3] text-[#1B1710] dark:bg-[#14100A] dark:text-[#EDE5D3] transition-colors duration-300`}
      >
        <ThemeProvider>
          <RouteChangeLoader />
          <RouteGuard>
            {children}
          </RouteGuard>
          <ToastContainer 
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />
        </ThemeProvider>
      </body>
    </html>
  );
}

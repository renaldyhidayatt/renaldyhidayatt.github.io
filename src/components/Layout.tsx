import React, { useContext } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import DeferredMount from "./DeferredMount";
import { PrerenderContext } from "@/lib/prerender";

interface LayoutProps {
    children: React.ReactNode;
    maxWidth?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, maxWidth = "max-w-4xl" }) => {
    const isPrerender = useContext(PrerenderContext);

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-accent">
            <Navbar />
            <main className={`${maxWidth} mx-auto px-6 pb-20 md:pb-0`}>
                {children}
            </main>
            {!isPrerender && (
                <DeferredMount className="content-auto" minHeight={320}>
                    <Footer />
                </DeferredMount>
            )}
            <BottomNav />
        </div>
    );
};

export default Layout;

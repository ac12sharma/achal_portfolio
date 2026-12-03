import type { ReactNode } from "react";
import AnimatedBackground from "@/components/AnimatedBackground";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="relative min-h-screen overflow-x-hidden bg-background">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
    >
      Skip to content
    </a>
    <CustomCursor />
    <ScrollProgress />
    <AnimatedBackground />
    <Navbar />
    <main id="main" className="relative z-10">
      {children}
    </main>
    <Footer />
  </div>
);

export default Layout;

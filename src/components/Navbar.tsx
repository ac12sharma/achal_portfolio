import { Suspense, lazy, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Download, Menu, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { navSections } from "@/lib/nav";
import { cn } from "@/lib/utils";

const CommandMenu = lazy(() => import("@/components/CommandMenu"));

const Navbar = () => {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);
  const [shortcut, setShortcut] = useState("Ctrl K");

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut("⌘K");
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteLoaded(true);
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!onHome) {
      setActiveSection(pathname.startsWith("/projects/") ? "work" : "");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [onHome, pathname]);

  const openPalette = () => {
    setPaletteLoaded(true);
    setPaletteOpen(true);
  };

  const linkClass = (id: string) =>
    cn(
      "relative transition-colors duration-200",
      activeSection === id
        ? "text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-primary"
        : "text-muted-foreground hover:text-foreground",
    );

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed left-0 right-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || mobileOpen ? "border-border bg-background/85 backdrop-blur-xl" : "border-transparent",
      )}
    >
      <div className="container mx-auto flex items-center justify-between gap-4 py-3.5">
        <a href="/" className="font-heading text-xl font-bold text-foreground">
          AS<span className="sr-only"> — Achal Sharma, home</span>
        </a>

        <div className="hidden items-center gap-7 text-sm md:flex">
          {navSections.map(({ id, label }) => (
            <a key={id} href={`/#${id}`} aria-current={activeSection === id ? "location" : undefined} className={linkClass(id)}>
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="hidden h-9 items-center gap-2 rounded-md border border-border px-2.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground lg:inline-flex"
          >
            <Search size={14} aria-hidden="true" />
            <kbd className="font-mono">{shortcut}</kbd>
            <span className="sr-only">Open quick navigation</span>
          </button>
          <Button asChild size="sm" variant="outline" className="gap-1.5">
            <a href={profile.cv.href} download={profile.cv.downloadName} data-track="cv_download" data-track-location="nav">
              <Download size={14} aria-hidden="true" />
              CV
            </a>
          </Button>
          <button
            type="button"
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:text-primary md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-border md:hidden">
          <div className="container mx-auto flex flex-col py-2">
            {navSections.map(({ id, label }) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={() => setMobileOpen(false)}
                aria-current={activeSection === id ? "location" : undefined}
                className={cn(
                  "py-3 text-base transition-colors",
                  activeSection === id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}

      {paletteLoaded && (
        <Suspense fallback={null}>
          <CommandMenu open={paletteOpen} onOpenChange={setPaletteOpen} />
        </Suspense>
      )}
    </nav>
  );
};

export default Navbar;

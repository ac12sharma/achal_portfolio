import { useEffect, useRef, useState } from "react";

// Must match the CSS query in index.css that hides the native cursor.
const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label, [tabindex]";

/** Dot that tracks the pointer and a ring that trails it; desktop only, off for reduced motion. */
const CustomCursor = () => {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(window.matchMedia(QUERY).matches);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    const d = dot.current;
    const r = ring.current;
    let mx = -100, my = -100, rx = -100, ry = -100;
    let hovered = false, pressed = false, raf = 0;

    const render = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      const ringScale = pressed ? 0.65 : hovered ? 1.45 : 1;
      d.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${hovered ? 0.6 : 1})`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      raf = Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1 ? requestAnimationFrame(render) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    const show = (visible: boolean) => {
      d.style.opacity = r.style.opacity = visible ? "1" : "0";
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      show(true);
      kick();
    };
    const onOver = (e: MouseEvent) => {
      hovered = Boolean((e.target as Element).closest?.(INTERACTIVE));
      r.style.borderColor = hovered ? "hsl(var(--primary) / 0.85)" : "";
      kick();
    };
    const onDown = () => {
      pressed = true;
      kick();
    };
    const onUp = () => {
      pressed = false;
      kick();
    };
    const onLeave = () => show(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-9 w-9 rounded-full border border-primary/45 opacity-0 transition-[opacity,border-color] duration-200 will-change-transform"
      />
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-primary opacity-0 transition-opacity duration-200 will-change-transform"
      />
    </>
  );
};

export default CustomCursor;

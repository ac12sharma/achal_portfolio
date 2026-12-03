import { useEffect, useRef, useState } from "react";
import TodoNote from "@/components/TodoNote";
import type { Media } from "@/content/projects";
import { SHOW_TODOS, filled } from "@/content/todo";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { pictureFor } from "@/lib/pictures";
import { cn } from "@/lib/utils";

interface ProjectMediaProps {
  media: Media;
  sizes: string;
  className?: string;
}

const LazyVideo = ({ src, poster, label, className }: { src: string; poster?: string; label: string; className?: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !el.src) return;
    if (visible) el.play().catch(() => undefined);
    else el.pause();
  }, [visible]);

  return (
    <video
      ref={ref}
      src={visible ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      aria-label={label}
      className={className}
    />
  );
};

const ProjectMedia = ({ media, sizes, className }: ProjectMediaProps) => {
  const reduceMotion = usePrefersReducedMotion();
  const picture = pictureFor(filled(media.image));
  const video = filled(media.video);
  const frame = cn("aspect-[16/10] w-full overflow-hidden bg-secondary/40", className);

  if (!picture && !video) {
    if (!SHOW_TODOS) return null;
    return (
      <div className={cn(frame, "grid place-items-center border border-dashed border-amber-400/50 p-6")}>
        <div className="space-y-2 text-center">
          <TodoNote item={media.image} />
          <TodoNote item={media.video} />
        </div>
      </div>
    );
  }

  if (video && !reduceMotion) {
    return (
      <div className={frame}>
        <LazyVideo src={video} poster={picture?.img.src} label={media.alt} className="h-full w-full object-cover object-top" />
      </div>
    );
  }

  if (!picture) return null;

  return (
    <div className={frame}>
      <picture>
        {Object.entries(picture.sources).map(([format, srcSet]) => (
          <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
        ))}
        <img
          src={picture.img.src}
          width={picture.img.w}
          height={picture.img.h}
          alt={media.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </picture>
    </div>
  );
};

export default ProjectMedia;

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface TomoImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

/**
 * Presentation image component with explicit dimensions (zero CLS),
 * warm cream-to-sand blur-up placeholder, and lazy loading by default.
 */
export function TomoImage({
  src,
  alt,
  width,
  height,
  srcSet,
  sizes,
  priority = false,
  className,
  imgClassName,
}: TomoImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(priority);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={cn("relative overflow-hidden bg-surface", className)}>
      {!loaded ? (
        <div
          aria-hidden="true"
          className="skeleton-pulse absolute inset-0 h-full w-full"
        />
      ) : null}
      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        onLoad={() => setLoaded(true)}
        className={cn(
          "h-full w-full object-cover transition-[opacity,transform,filter] duration-slow ease-tomo motion-reduce:transition-none",
          loaded
            ? "scale-100 opacity-100 blur-0"
            : "scale-[1.03] opacity-0 blur-sm",
          imgClassName
        )}
      />
    </div>
  );
}

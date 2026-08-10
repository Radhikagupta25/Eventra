import { cn } from "../lib/cn";

export default function EventImage({ src, alt, className, imgClassName }) {
  return (
    <div className={cn("overflow-hidden rounded-xl2 bg-rose-light/40", className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={cn("h-full w-full object-cover transition-transform duration-700 ease-elegant", imgClassName)}
      />
    </div>
  );
}

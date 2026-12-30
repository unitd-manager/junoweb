import { BRAND } from "@/content/site";
import { cn } from "@/lib/utils";

/** The owner's original logo file. Always on a light surface; never recolour or crop it. */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/logo.svg"
      alt={BRAND.name}
      width={2008}
      height={920}
      className={cn("w-auto max-w-none", className)}
    />
  );
}

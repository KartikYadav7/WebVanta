import Image from "next/image";
import { cn } from "@/lib/cn";

/** Photo if provided, otherwise initials on the surface colour. */
export default function Avatar({ src, name, size = 64, className }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  if (src) return <Image src={src} alt={name} width={size} height={size} className={cn("rounded-full border border-line object-cover", className)} style={{ width: size, height: size }} />;
  return (
    <span aria-hidden style={{ width: size, height: size }} className={cn("inline-flex items-center justify-center rounded-full border border-line bg-brand-soft font-bold text-brand", className)}>
      {initials}
    </span>
  );
}

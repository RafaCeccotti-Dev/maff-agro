import Image from "next/image";

import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo.png"
      alt="MAFF Agro"
      width={640}
      height={640}
      unoptimized
      priority={priority}
      className={cn("object-contain", className)}
    />
  );
}

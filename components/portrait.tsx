import Image from "next/image";
import { founder } from "@/content/about";

export function Portrait({ sizes, priority = false }: { sizes: string; priority?: boolean }) {
  if (founder.headshot) {
    return (
      <Image
        src={founder.headshot}
        alt={`Portrait of ${founder.name}`}
        sizes={sizes}
        preload={priority}
        className="aspect-[4/5] w-full border border-border object-cover"
      />
    );
  }
  return (
    <div className="flex aspect-[4/5] w-full flex-col justify-between border border-border bg-surface p-6">
      <span aria-hidden="true" className="font-display text-6xl font-semibold tracking-tight text-primary">
        DP
      </span>
      <span className="text-base text-muted">Headshot to come</span>
    </div>
  );
}

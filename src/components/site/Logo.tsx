import logo from "@/assets/suiteaxis-logo.png.asset.json";
import { siteConfig } from "@/lib/site-config";

export function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
      <img
        src={logo.url}
        alt={`${siteConfig.name} logo`}
        width={44}
        height={44}
        loading={priority ? "eager" : "lazy"}
        className="size-11 shrink-0 rounded-full ring-1 ring-ink-foreground/15"
      />
      <span className="font-display text-ink-foreground text-xl font-semibold tracking-tight">
        Suite<span className="text-brand-gradient">Axis</span>
      </span>
    </a>
  );
}

import { ArrowRight, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";

const KPIS = [
  { label: "Order to Cash", value: "On track" },
  { label: "Procure to Pay", value: "Automated" },
  { label: "Inventory", value: "Real-time" },
];

const FLOW = ["Lead", "Order", "Fulfil", "Invoice", "Cash"];

function ErpVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
      <div className="bg-brand-gradient absolute -inset-6 rounded-[2.5rem] opacity-25 blur-3xl" />
      <div className="border-ink-foreground/12 bg-ink-soft/80 relative rounded-3xl border p-5 shadow-2xl backdrop-blur-sm sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="bg-brand-pink size-2.5 rounded-full" />
            <span className="bg-brand-violet size-2.5 rounded-full" />
            <span className="bg-brand-periwinkle size-2.5 rounded-full" />
          </div>
          <span className="text-ink-muted text-xs font-medium">Business overview</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {KPIS.map((kpi) => (
            <div key={kpi.label} className="border-ink-foreground/10 bg-ink/70 rounded-2xl border p-3">
              <p className="text-ink-muted text-[11px] leading-tight">{kpi.label}</p>
              <p className="text-ink-foreground mt-1.5 text-sm font-semibold">{kpi.value}</p>
              <span className="bg-brand-gradient mt-2.5 block h-1 w-8 rounded-full" />
            </div>
          ))}
        </div>

        <div className="border-ink-foreground/10 bg-ink/70 mt-3 rounded-2xl border p-4">
          <div className="flex items-center justify-between">
            <p className="text-ink-foreground text-sm font-semibold">Operational visibility</p>
            <span className="text-ink-muted text-[11px]">SuiteAnalytics</span>
          </div>
          <svg viewBox="0 0 400 130" className="mt-3 w-full" role="presentation">
            <defs>
              <linearGradient id="hero-line" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="var(--brand-periwinkle)" />
                <stop offset="0.5" stopColor="var(--brand-violet)" />
                <stop offset="1" stopColor="var(--brand-pink)" />
              </linearGradient>
              <linearGradient id="hero-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="var(--brand-violet)" stopOpacity="0.35" />
                <stop offset="1" stopColor="var(--brand-violet)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[30, 65, 100].map((y) => (
              <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="var(--ink-foreground)" strokeOpacity="0.07" />
            ))}
            <path
              d="M0 105 C40 100 60 82 100 84 S160 60 200 62 S260 36 300 40 S360 18 400 12 L400 130 L0 130 Z"
              fill="url(#hero-fill)"
            />
            <path
              d="M0 105 C40 100 60 82 100 84 S160 60 200 62 S260 36 300 40 S360 18 400 12"
              fill="none"
              stroke="url(#hero-line)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="300" cy="40" r="5.5" fill="var(--ink)" stroke="var(--brand-pink)" strokeWidth="3" />
          </svg>
        </div>

        <div className="border-ink-foreground/10 bg-ink/70 mt-3 rounded-2xl border p-4">
          <p className="text-ink-muted text-[11px]">Connected business cycle</p>
          <div className="mt-3 flex items-center">
            {FLOW.map((step, index) => (
              <div key={step} className="flex flex-1 items-center last:flex-none">
                <span className="border-ink-foreground/15 text-ink-foreground rounded-full border px-2 py-1 text-[10px] font-medium sm:px-2.5 sm:text-[11px]">
                  {step}
                </span>
                {index < FLOW.length - 1 ? <span className="bg-brand-gradient h-px flex-1 opacity-70" /> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="bg-ink text-ink-foreground relative overflow-hidden">
      <div className="bg-grid-ink absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="border-ink-foreground/15 bg-ink-foreground/5 text-ink-muted inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium">
            <span className="bg-brand-gradient size-1.5 rounded-full" aria-hidden="true" />
            NetSuite Consulting &amp; Business Solutions
          </p>
          <h1 className="mt-6 text-4xl leading-[1.08] font-semibold text-balance sm:text-5xl lg:text-[3.5rem]">
            Transform Your Business with <span className="text-brand-gradient">Smarter NetSuite</span> Solutions
          </h1>
          <p className="text-ink-muted mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            From implementation and customization to integration and optimization, SuiteAxis helps businesses
            unlock the full potential of Oracle NetSuite.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="brand" size="xl">
              <a href="#services">
                Explore Our Services <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="onInk" size="xl">
              <a href="#handbook">
                <BookOpen /> Discover Our Handbook
              </a>
            </Button>
          </div>
        </div>
        <div className="animate-in fade-in zoom-in-95 duration-1000">
          <ErpVisual />
        </div>
      </div>
    </section>
  );
}

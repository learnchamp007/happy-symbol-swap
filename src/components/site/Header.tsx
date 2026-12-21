import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/site-config";

import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-ink/95 border-ink-foreground/10 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5">
        <Logo priority />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-ink-muted hover:text-ink-foreground hover:bg-ink-foreground/8 rounded-full px-3.5 py-2 text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="brand" size="pill" className="hidden sm:inline-flex">
            <a href="#contact">Get in Touch</a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="onInk" size="icon" className="rounded-full lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-ink border-ink-foreground/10 text-ink-foreground w-72">
              <SheetTitle className="text-ink-foreground px-6 pt-6 text-base">Menu</SheetTitle>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pt-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-ink-muted hover:text-ink-foreground hover:bg-ink-foreground/8 rounded-lg px-3 py-3 text-base font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <Button asChild variant="brand" size="pill" className="mt-4">
                  <a href="#contact" onClick={() => setOpen(false)}>
                    Get in Touch
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

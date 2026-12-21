import { NAV_LINKS, siteConfig } from "@/lib/site-config";

import { LinkedinIcon } from "./BrandIcons";
import { Logo } from "./Logo";

const SERVICE_LINKS = ["Implementation", "Customization", "Integration", "Optimization", "Support and Maintenance"];

const linkClass = "text-ink-muted hover:text-ink-foreground text-sm transition-colors";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="text-ink-muted mt-5 max-w-xs text-sm leading-relaxed">
            {siteConfig.tagline}. Practical, scalable and business-driven Oracle NetSuite consulting.
          </p>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="SuiteAxis on LinkedIn"
            className="border-ink-foreground/15 hover:bg-ink-foreground/10 mt-6 inline-flex size-10 items-center justify-center rounded-full border transition-colors"
          >
            <LinkedinIcon className="size-4" />
          </a>
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-sans text-sm font-semibold tracking-wide">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="font-sans text-sm font-semibold tracking-wide">Services</h3>
          <ul className="mt-4 space-y-2.5">
            {SERVICE_LINKS.map((service) => (
              <li key={service}>
                <a href="#services" className={linkClass}>
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Handbook">
          <h3 className="font-sans text-sm font-semibold tracking-wide">Handbook</h3>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href="#handbook" className={linkClass}>
                NetSuite Functional Handbook
              </a>
            </li>
            <li>
              <a href="#handbook-contents" className={linkClass}>
                What's inside
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-ink-foreground/10 border-t">
        <p className="text-ink-muted mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> SuiteAxis. All rights reserved. SuiteAxis
          is an independent consultancy and is not affiliated with or endorsed by Oracle.
        </p>
      </div>
    </footer>
  );
}

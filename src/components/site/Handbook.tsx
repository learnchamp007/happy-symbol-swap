import { BookOpen, Check, ExternalLink, FileText, ShoppingCart } from "lucide-react";

import cover from "@/assets/handbook-cover.jpg.asset.json";
import page1 from "@/assets/handbook-sample-page-1.jpg.asset.json";
import page2 from "@/assets/handbook-sample-page-2.jpg.asset.json";
import page3 from "@/assets/handbook-sample-page-3.jpg.asset.json";
import page4 from "@/assets/handbook-sample-page-4.jpg.asset.json";
import samplePdf from "@/assets/handbook-sample.pdf.asset.json";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { siteConfig } from "@/lib/site-config";

import { Reveal } from "./Reveal";

const CHAPTERS = [
  "NetSuite Fundamentals",
  "Company Setup and Security",
  "Master Data",
  "CRM and Sales",
  "Order to Cash (O2C)",
  "Procure to Pay (P2P)",
  "Inventory and Warehouse",
  "Manufacturing",
  "Record to Report",
  "Assets, Revenue and Billing",
  "OneWorld and Tax",
  "Reports and Customization",
  "Implementation and Support",
  "Practice and Interview Preparation",
];

const FEATURES = [
  "Practical business process explanations.",
  "Workflow diagrams and flowcharts.",
  "Accounting entries.",
  "Functional consultant interview preparation.",
  "Updated for NetSuite release 2026.2.",
];

const SAMPLE_PAGES = [page1, page2, page3, page4];

function SampleDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="onInk" size="xl">
          <FileText /> View Sample
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[90vh] flex-col gap-0 p-0 sm:max-w-3xl">
        <DialogHeader className="border-b p-5 text-left">
          <DialogTitle>NetSuite Functional Handbook — Sample</DialogTitle>
          <DialogDescription>The cover, contents and first chapters.</DialogDescription>
          <a
            href={samplePdf.url}
            target="_blank"
            rel="noreferrer"
            className="text-primary inline-flex w-fit items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            Open the sample PDF in a new tab <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </DialogHeader>
        <div className="bg-muted space-y-4 overflow-y-auto p-4 sm:p-6">
          {SAMPLE_PAGES.map((page, index) => (
            <img
              key={page.url}
              src={page.url}
              alt={`Handbook sample page ${index + 1}`}
              loading="lazy"
              width={910}
              height={1287}
              className="mx-auto h-auto w-full max-w-2xl rounded-md border shadow-(--shadow-soft)"
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Handbook({ onBuyWithoutLink }: { onBuyWithoutLink: () => void }) {
  return (
    <section id="handbook" className="bg-ink-deep text-ink-foreground relative overflow-hidden py-20 md:py-28">
      <div
        className="bg-brand-gradient absolute -top-40 right-[-10%] size-[32rem] rounded-full opacity-15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="[perspective:1600px]">
            <div className="relative mx-auto w-[min(72vw,330px)]">
              <div className="bg-brand-gradient absolute -inset-8 rounded-full opacity-30 blur-3xl" aria-hidden="true" />
              <div className="relative transition-transform duration-500 ease-out [transform:rotateY(-20deg)_rotateX(5deg)] hover:[transform:rotateY(-9deg)_rotateX(2deg)] motion-reduce:[transform:none]">
                <img
                  src={cover.url}
                  alt="Cover of the NetSuite Functional Handbook by Suite Axis"
                  width={900}
                  height={1273}
                  loading="lazy"
                  className="block h-auto w-full rounded-l-sm rounded-r-md shadow-(--shadow-book)"
                />
                <span
                  className="from-ink-deep/55 absolute inset-y-0 left-0 w-4 rounded-l-sm bg-linear-to-r to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="border-brand-pink/40 text-ink-foreground inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase">
              <BookOpen className="text-brand-pink size-3.5" aria-hidden="true" /> Featured product
            </p>
            <h2 className="mt-5 text-3xl leading-tight font-semibold sm:text-5xl">
              NetSuite Functional <span className="text-brand-gradient">Handbook</span>
            </h2>
            <p className="text-ink-foreground/90 mt-3 text-lg sm:text-xl">
              Every Core Business Cycle, Explained Simply
            </p>
            <p className="text-ink-muted mt-2 text-sm">Published by Suite Axis – NetSuite Consulting</p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="bg-cta-gradient text-primary-foreground mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-ink-foreground/90 text-[15px] leading-snug">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {siteConfig.handbookPurchaseUrl ? (
                <Button asChild variant="brand" size="xl">
                  <a href={siteConfig.handbookPurchaseUrl} target="_blank" rel="noreferrer">
                    <ShoppingCart /> Buy Now
                  </a>
                </Button>
              ) : (
                <Button asChild variant="brand" size="xl">
                  <a href="#contact" onClick={onBuyWithoutLink}>
                    <ShoppingCart /> Buy Now
                  </a>
                </Button>
              )}
              <SampleDialog />
              <Button asChild variant="onInk" size="xl">
                <a href="#handbook-contents">Explore Book</a>
              </Button>
            </div>
            {siteConfig.handbookPurchaseUrl ? null : (
              <p className="text-ink-muted mt-3 text-sm">
                Online checkout is not open yet — Buy Now takes you to our inquiry form.
              </p>
            )}
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <div id="handbook-contents" className="border-ink-foreground/12 bg-ink/60 scroll-mt-24 rounded-3xl border p-7 sm:p-10">
            <h3 className="text-xl font-semibold sm:text-2xl">What's inside the handbook</h3>
            <ol className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {CHAPTERS.map((chapter, index) => (
                <li
                  key={chapter}
                  className="border-ink-foreground/10 flex items-baseline gap-3 border-b pb-3 text-[15px]"
                >
                  <span className="text-brand-pink font-display w-6 shrink-0 text-xs font-semibold tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-ink-foreground/90">{chapter}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="text-ink-muted mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed">
            The NetSuite Functional Handbook is an independent educational publication. It is not affiliated
            with, sponsored by or endorsed by Oracle. Oracle and NetSuite are trademarks of Oracle and/or its
            affiliates.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

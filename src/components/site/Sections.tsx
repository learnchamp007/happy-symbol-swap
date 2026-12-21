import {
  BadgeCheck,
  Briefcase,
  Cable,
  ChartColumn,
  Code2,
  Factory,
  Gauge,
  Headset,
  Landmark,
  Layers,
  LifeBuoy,
  Lightbulb,
  Network,
  RefreshCw,
  Rocket,
  Settings2,
  Target,
  Truck,
  Users,
  Warehouse,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Item = { icon: LucideIcon; title: string; text: string };

const VALUES: Item[] = [
  {
    icon: Target,
    title: "Business Process Excellence",
    text: "We start with how your business actually runs, then shape NetSuite around clear, efficient processes.",
  },
  {
    icon: Lightbulb,
    title: "Smart ERP Solutions",
    text: "Practical, scalable configurations that give your teams the visibility they need to decide with confidence.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Optimization",
    text: "As your business changes, we keep refining your system so it keeps working as hard as you do.",
  },
];

const SERVICES: Item[] = [
  {
    icon: Rocket,
    title: "NetSuite Implementation",
    text: "Structured rollouts that take you from requirements to go-live with processes mapped to your business.",
  },
  {
    icon: Settings2,
    title: "NetSuite Customization",
    text: "Forms, fields, records and roles tailored so NetSuite fits the way your teams already work.",
  },
  {
    icon: Cable,
    title: "NetSuite Integration",
    text: "Connect NetSuite with your storefronts, logistics, banking and other systems for one flow of data.",
  },
  {
    icon: Gauge,
    title: "NetSuite Optimization",
    text: "Review and tune an existing account to remove bottlenecks, clean up data and improve reporting.",
  },
  {
    icon: LifeBuoy,
    title: "NetSuite Support and Maintenance",
    text: "Dependable help with day-to-day issues, release readiness and ongoing administration.",
  },
  {
    icon: Code2,
    title: "NetSuite Development and Automation",
    text: "Scripts and workflows that automate repetitive work and enforce your business rules.",
  },
];

const EXPERTISE: Item[] = [
  { icon: Truck, title: "Supply Chain Management (SCM)", text: "Planning, purchasing and fulfilment in step." },
  { icon: Warehouse, title: "Warehouse Management System (WMS)", text: "Bins, picking and stock accuracy." },
  { icon: Landmark, title: "Financial Management", text: "Ledgers, periods, close and compliance." },
  { icon: Users, title: "Customer Relationship Management (CRM)", text: "Leads, opportunities and service." },
  { icon: Factory, title: "Manufacturing", text: "BOMs, work orders and production costing." },
  { icon: ChartColumn, title: "SuiteAnalytics and Reporting", text: "Saved searches, dashboards and KPIs." },
  { icon: Workflow, title: "Workflow Automation", text: "Approvals and rules without manual chasing." },
  { icon: Network, title: "System Integrations", text: "NetSuite connected to the rest of your stack." },
];

const REASONS: Item[] = [
  {
    icon: Briefcase,
    title: "Business-Focused Approach",
    text: "Every recommendation is tied to a business outcome, not just a system setting.",
  },
  {
    icon: BadgeCheck,
    title: "Practical NetSuite Expertise",
    text: "Hands-on functional knowledge across the core cycles — the same knowledge behind our handbook.",
  },
  {
    icon: Layers,
    title: "Integrated Business Solutions",
    text: "Finance, supply chain, sales and operations designed to work together as one system.",
  },
  {
    icon: Headset,
    title: "Reliable Consulting Support",
    text: "Clear communication and steady support from first conversation through life after go-live.",
  },
];

function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="bg-secondary text-primary group-hover:bg-cta-gradient group-hover:text-primary-foreground inline-flex size-12 items-center justify-center rounded-2xl transition-colors duration-300">
      <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="About SuiteAxis"
            title="Your Trusted NetSuite Partner"
            description="SuiteAxis is focused on delivering practical, scalable and business-driven NetSuite solutions. We help organizations streamline operations, improve visibility and optimize their business processes through intelligent ERP solutions."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {VALUES.map((value, index) => (
            <Reveal key={value.title} delay={index * 90}>
              <article className="group bg-card h-full rounded-3xl border p-7 shadow-(--shadow-soft)">
                <IconBadge icon={value.icon} />
                <h3 className="mt-5 text-lg font-semibold">{value.title}</h3>
                <p className="text-muted-foreground mt-2 leading-relaxed">{value.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-muted py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="Our NetSuite Services"
            description="Consulting across the full NetSuite lifecycle, from the first requirement to continuous improvement."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={(index % 3) * 90}>
              <article className="group bg-card relative h-full overflow-hidden rounded-3xl border p-7 shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1.5 hover:shadow-(--shadow-lift)">
                <span
                  className="bg-brand-gradient absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <IconBadge icon={service.icon} />
                <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                <p className="text-muted-foreground mt-2 leading-relaxed">{service.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Our expertise"
            title="Complete NetSuite Business Solutions"
            description="Functional depth across every area of the business that NetSuite touches."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE.map((area, index) => (
            <Reveal key={area.title} delay={(index % 4) * 70}>
              <article className="group hover:border-primary/40 h-full rounded-2xl border p-6 transition-colors duration-300">
                <IconBadge icon={area.icon} />
                <h3 className="mt-4 text-base leading-snug font-semibold">{area.title}</h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">{area.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChoose() {
  return (
    <section id="why" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Why SuiteAxis"
            title="Why Choose SuiteAxis?"
            description="A consulting partner that understands both the business and the system."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 80}>
              <article className="group bg-card h-full rounded-3xl border p-7 shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)">
                <p className="text-brand-gradient font-display text-sm font-semibold">0{index + 1}</p>
                <div className="mt-4">
                  <IconBadge icon={reason.icon} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{reason.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{reason.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

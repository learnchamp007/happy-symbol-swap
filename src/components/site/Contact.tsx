import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CircleCheck, Mail, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { inquirySchema, SERVICE_OPTIONS, type Inquiry } from "@/lib/contact";
import { submitInquiry } from "@/lib/contact.functions";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

import { LinkedinIcon, WhatsappIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const EMPTY = { fullName: "", businessEmail: "", companyName: "", message: "", trap: "" };
type TextField = keyof typeof EMPTY;
type FieldName = TextField | "service";
type Errors = Partial<Record<FieldName, string>>;

function isFieldName(value: unknown): value is FieldName {
  return typeof value === "string" && (value === "service" || value in EMPTY);
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-destructive text-sm">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string | undefined;
}) {
  const body = (
    <>
      <span className="bg-ink-foreground/10 text-ink-foreground inline-flex size-11 shrink-0 items-center justify-center rounded-xl">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="text-ink-muted block text-xs font-medium tracking-wide uppercase">{label}</span>
        <span className="text-ink-foreground block truncate text-[15px] font-medium">{value}</span>
      </span>
    </>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="hover:bg-ink-foreground/8 -mx-3 flex items-center gap-4 rounded-2xl p-3 transition-colors"
    >
      {body}
    </a>
  ) : (
    <div className="-mx-3 flex items-center gap-4 p-3">{body}</div>
  );
}

export function Contact({
  service,
  onServiceChange,
}: {
  service: string;
  onServiceChange: (value: string) => void;
}) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = useServerFn(submitInquiry);
  const mutation = useMutation({ mutationFn: (inquiry: Inquiry) => submit({ data: inquiry }) });

  const setField = (field: TextField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const parsed = inquirySchema.safeParse({ ...values, service });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (isFieldName(field) && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data, {
      onSuccess: (result) => {
        if (result.ok) {
          setSent(true);
          setValues(EMPTY);
          onServiceChange("");
        } else {
          setFormError("We couldn't save your inquiry. Please try again in a moment.");
        }
      },
      onError: () => setFormError("We couldn't send your inquiry. Please check your connection and try again."),
    });
  };

  const inputClass = (field: FieldName) =>
    cn("bg-background h-11", errors[field] && "border-destructive focus-visible:ring-destructive");

  const { contactEmail, whatsappNumber, linkedinUrl } = siteConfig;

  return (
    <section id="contact" className="bg-muted py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Contact us"
            title="Let's Build Smarter Business Solutions"
            description="Tell us about your business and what you'd like NetSuite to do for it."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="bg-card h-full rounded-3xl border p-6 shadow-(--shadow-soft) sm:p-9">
              {sent ? (
                <div role="status" className="flex h-full min-h-80 flex-col items-center justify-center text-center">
                  <CircleCheck className="text-primary size-14" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-5 text-2xl font-semibold">Thank you — inquiry received</h3>
                  <p className="text-muted-foreground mt-2 max-w-sm">
                    Your message has been saved and passed to the SuiteAxis team.
                  </p>
                  <Button variant="outline" className="mt-7 rounded-full" onClick={() => setSent(false)}>
                    Send another inquiry
                  </Button>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                  <Field id="fullName" label="Full Name" error={errors.fullName}>
                    <Input
                      id="fullName"
                      autoComplete="name"
                      maxLength={100}
                      value={values.fullName}
                      onChange={(event) => setField("fullName", event.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? "fullName-error" : undefined}
                      className={inputClass("fullName")}
                    />
                  </Field>
                  <Field id="businessEmail" label="Business Email" error={errors.businessEmail}>
                    <Input
                      id="businessEmail"
                      type="email"
                      autoComplete="email"
                      maxLength={255}
                      value={values.businessEmail}
                      onChange={(event) => setField("businessEmail", event.target.value)}
                      aria-invalid={Boolean(errors.businessEmail)}
                      aria-describedby={errors.businessEmail ? "businessEmail-error" : undefined}
                      className={inputClass("businessEmail")}
                    />
                  </Field>
                  <Field id="companyName" label="Company Name" error={errors.companyName}>
                    <Input
                      id="companyName"
                      autoComplete="organization"
                      maxLength={150}
                      value={values.companyName}
                      onChange={(event) => setField("companyName", event.target.value)}
                      aria-invalid={Boolean(errors.companyName)}
                      aria-describedby={errors.companyName ? "companyName-error" : undefined}
                      className={inputClass("companyName")}
                    />
                  </Field>
                  <Field id="service" label="Service Interested In" error={errors.service}>
                    <Select
                      value={service}
                      onValueChange={(value) => {
                        onServiceChange(value);
                        setErrors((current) => ({ ...current, service: "" }));
                      }}
                    >
                      <SelectTrigger
                        id="service"
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? "service-error" : undefined}
                        className={inputClass("service")}
                      >
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICE_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id="message" label="Message" error={errors.message}>
                      <Textarea
                        id="message"
                        rows={5}
                        maxLength={2000}
                        value={values.message}
                        onChange={(event) => setField("message", event.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className={cn(inputClass("message"), "h-auto min-h-32")}
                      />
                    </Field>
                  </div>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.trap}
                      onChange={(event) => setField("trap", event.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p role="alert" className="text-destructive text-sm">
                      {formError}
                    </p>
                    <Button type="submit" variant="brand" size="xl" disabled={mutation.isPending}>
                      <Send /> {mutation.isPending ? "Sending…" : "Submit Inquiry"}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="bg-ink text-ink-foreground relative h-full overflow-hidden rounded-3xl p-7 sm:p-9">
              <div
                className="bg-brand-gradient absolute -right-24 -bottom-24 size-64 rounded-full opacity-25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <h3 className="text-2xl font-semibold">Reach us directly</h3>
                <p className="text-ink-muted mt-2 leading-relaxed">
                  Prefer a direct conversation? Use any of the channels below.
                </p>
                <div className="mt-7 space-y-1">
                  <ContactRow
                    icon={<Mail className="size-5" aria-hidden="true" />}
                    label="Email"
                    value={contactEmail || "Email address coming soon"}
                    href={contactEmail ? `mailto:${contactEmail}` : undefined}
                  />
                  <ContactRow
                    icon={<WhatsappIcon className="size-5" />}
                    label="WhatsApp"
                    value={whatsappNumber ? `+${whatsappNumber}` : "WhatsApp number coming soon"}
                    href={whatsappNumber ? `https://wa.me/${whatsappNumber}` : undefined}
                  />
                  <ContactRow
                    icon={<LinkedinIcon className="size-5" />}
                    label="LinkedIn"
                    value="Suite Axis on LinkedIn"
                    href={linkedinUrl}
                  />
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

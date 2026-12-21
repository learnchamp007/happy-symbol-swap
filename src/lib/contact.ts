import { z } from "zod";

export const HANDBOOK_SERVICE = "NetSuite Functional Handbook";

export const SERVICE_OPTIONS = [
  "NetSuite Implementation",
  "NetSuite Customization",
  "NetSuite Integration",
  "NetSuite Optimization",
  "NetSuite Support and Maintenance",
  "NetSuite Development and Automation",
  HANDBOOK_SERVICE,
  "Other",
] as const;

/** Rules for the contact form, shared by the form and the server. */
export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be under 100 characters."),
  businessEmail: z
    .string()
    .trim()
    .min(1, "Please enter your business email.")
    .max(255, "Email must be under 255 characters.")
    .email("Please enter a valid email address."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(150, "Company name must be under 150 characters."),
  service: z.enum(SERVICE_OPTIONS, { message: "Please choose a service." }),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters."),
  // Hidden field a person leaves empty.
  trap: z.string().max(200).default(""),
});

export type Inquiry = z.infer<typeof inquirySchema>;

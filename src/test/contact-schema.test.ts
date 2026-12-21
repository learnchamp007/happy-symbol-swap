import { describe, expect, it } from "vitest";

import { inquirySchema } from "@/lib/contact";

const valid = {
  fullName: "Asha Rao",
  businessEmail: "asha@example.com",
  companyName: "Example Traders",
  service: "NetSuite Implementation",
  message: "We need help planning a NetSuite rollout.",
};

describe("contact form rules", () => {
  it("accepts a complete inquiry", () => {
    expect(inquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid business email", () => {
    expect(inquirySchema.safeParse({ ...valid, businessEmail: "asha@" }).success).toBe(false);
  });

  it("requires name, company, a listed service and a message", () => {
    for (const field of ["fullName", "companyName", "message"] as const) {
      expect(inquirySchema.safeParse({ ...valid, [field]: "" }).success).toBe(false);
    }
    expect(inquirySchema.safeParse({ ...valid, service: "" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, service: "Something else" }).success).toBe(false);
  });
});

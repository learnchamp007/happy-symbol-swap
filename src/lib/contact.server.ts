import { notifyOwner } from "@lovable.dev/email-js";

import type { Inquiry } from "./contact";

export async function saveInquiry(data: Inquiry): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("contact_submissions").insert({
    id,
    full_name: data.fullName,
    business_email: data.businessEmail,
    company_name: data.companyName,
    service_interest: data.service,
    message: data.message,
  });
  if (error) {
    console.error("contact_submissions insert failed:", error.message);
    return { ok: false };
  }
  if (data.trap) return { ok: true }; // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "New SuiteAxis website inquiry",
      text: [
        `Name: ${data.fullName}`,
        `Email: ${data.businessEmail}`,
        `Company: ${data.companyName}`,
        `Service: ${data.service}`,
        "",
        data.message,
      ].join("\n"),
      replyTo: data.businessEmail,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}

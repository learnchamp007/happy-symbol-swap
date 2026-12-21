import { createServerFn } from "@tanstack/react-start";

import { inquirySchema } from "./contact";
import { saveInquiry } from "./contact.server";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => inquirySchema.parse(input))
  .handler(async ({ data }) => saveInquiry(data));

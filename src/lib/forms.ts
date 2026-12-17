/**
 * Form submission. Client-safe: never import data.ts or schema.ts here.
 * Validates lazily using ./form-schemas and returns a mock reference when endpoint is empty.
 */
import type { ContactFormInput, FormKind, SubmitFormResult } from "./form-schemas";

function mockReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "ENQ-";
  for (let i = 0; i < 5; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function submitForm(
  kind: FormKind,
  input: ContactFormInput,
  endpoint: string,
): Promise<SubmitFormResult> {
  const { contactFormSchema } = await import("./form-schemas");
  const parsed = contactFormSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const { company, ...values } = parsed.data;
  if (company) return { ok: true, reference: mockReference() };

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm stub] ${kind}`, values);
    }
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ok: true, reference: mockReference() };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: kind, ...values }),
    });
    return res.ok ? { ok: true, reference: mockReference() } : { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}

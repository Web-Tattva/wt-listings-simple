"use client";

import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ContactFormInput, FormErrorCode, FormKind } from "@/lib/form-schemas";
import { submitForm } from "@/lib/forms";
import { lazyZodResolver } from "@/lib/lazy-resolver";
import type { UiStrings } from "@/lib/schema";

type ContactFormProps = {
  copy: UiStrings["form"];
  listings?: { slug: string; title: string }[];
  defaultListing?: string;
  endpoint: string;
  privacyHref?: string;
  kind?: FormKind;
};

export function ContactForm({
  copy,
  listings = [],
  defaultListing = "",
  endpoint,
  privacyHref,
  kind = "contact",
}: ContactFormProps) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [networkError, setNetworkError] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput>({
    resolver: lazyZodResolver<ContactFormInput, ContactFormInput>(),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      listing: defaultListing,
      visitType: copy.visitTypeOptions[0] ?? "",
      message: "",
      consent: false,
      company: "",
    },
  });

  const errorText = (msg?: string) => {
    if (!msg) return null;
    const key = msg as FormErrorCode;
    return copy.errors[key] ?? msg;
  };

  async function onSubmit(values: ContactFormInput) {
    setNetworkError(false);
    const res = await submitForm(kind, values, endpoint);
    if (res.ok) {
      setSubmittedRef(res.reference);
      reset();
    } else {
      setNetworkError(true);
    }
  }

  if (submittedRef) {
    return (
      <div className="rounded-lg border bg-card p-6 text-center shadow-sm">
        <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden="true" />
        <h3 className="mt-3 font-heading text-xl font-semibold">{copy.successTitle}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{copy.successBody}</p>
        <p className="mt-3 inline-block rounded bg-surface px-3 py-1 text-xs font-semibold">
          {copy.referenceLabel}: {submittedRef}
        </p>
        <div className="mt-5">
          <Button type="button" variant="outline" className="h-10" onClick={() => setSubmittedRef(null)}>
            {copy.sendAnother}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 rounded-lg border bg-card p-5 shadow-sm sm:p-6">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cf-name">{copy.name}</Label>
          <Input id="cf-name" placeholder={copy.namePlaceholder} className="h-11" {...register("name")} />
          {errors.name ? <p className="text-xs text-destructive">{errorText(errors.name.message)}</p> : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="cf-phone">{copy.phone}</Label>
          <Input id="cf-phone" type="tel" placeholder={copy.phonePlaceholder} className="h-11" {...register("phone")} />
          {errors.phone ? <p className="text-xs text-destructive">{errorText(errors.phone.message)}</p> : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cf-email">{copy.email}</Label>
          <Input id="cf-email" type="email" placeholder={copy.emailPlaceholder} className="h-11" {...register("email")} />
          {errors.email ? <p className="text-xs text-destructive">{errorText(errors.email.message)}</p> : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="cf-visit">{copy.visitType}</Label>
          <select
            id="cf-visit"
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
            {...register("visitType")}
          >
            {copy.visitTypeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {listings.length > 0 ? (
        <div className="space-y-1.5">
          <Label htmlFor="cf-listing">{copy.listing}</Label>
          <select
            id="cf-listing"
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
            {...register("listing")}
          >
            <option value="">{copy.listingPlaceholder}</option>
            {listings.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="space-y-1.5">
        <Label htmlFor="cf-message">{copy.message}</Label>
        <Textarea id="cf-message" rows={4} placeholder={copy.messagePlaceholder} {...register("message")} />
        {errors.message ? <p className="text-xs text-destructive">{errorText(errors.message.message)}</p> : null}
      </div>

      <div className="flex items-start gap-2.5">
        <Controller
          control={control}
          name="consent"
          render={({ field }) => (
            <Checkbox
              id="cf-consent"
              checked={field.value}
              onCheckedChange={(v) => field.onChange(Boolean(v))}
              className="mt-0.5"
            />
          )}
        />
        <Label htmlFor="cf-consent" className="text-xs font-normal leading-relaxed text-muted-foreground">
          {copy.consent}{" "}
          {privacyHref ? (
            <SmartLink href={privacyHref} className="underline hover:text-foreground">
              Privacy Policy
            </SmartLink>
          ) : null}
        </Label>
      </div>
      {errors.consent ? <p className="text-xs text-destructive">{errorText(errors.consent.message)}</p> : null}

      {networkError ? <p className="text-sm text-destructive">{copy.errorNetwork}</p> : null}

      <Button type="submit" size="lg" className="h-11 w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? copy.submitting : copy.submit}
      </Button>
    </form>
  );
}

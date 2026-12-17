import type { FieldValues, Resolver } from "react-hook-form";

/**
 * react-hook-form resolver that downloads zod, @hookform/resolvers/zod, and form-schemas
 * on first blur/submit, keeping ~40 KB gzip off the initial page load.
 */
export function lazyZodResolver<TInput extends FieldValues, TOutput>(): Resolver<TInput, unknown, TOutput> {
  let resolver: Resolver<TInput, unknown, TOutput> | undefined;
  return async (values, context, options) => {
    if (!resolver) {
      const [{ zodResolver }, { contactFormSchema }] = await Promise.all([
        import("@hookform/resolvers/zod"),
        import("./form-schemas"),
      ]);
      resolver = zodResolver(contactFormSchema as never) as unknown as Resolver<TInput, unknown, TOutput>;
    }
    return resolver(values, context, options);
  };
}

import { z } from "zod";
import { toCents } from "./money";

export const amountSchema = z.string().transform((value, ctx) => {
  const cents = toCents(value);
  if (cents === null || cents < 1) {
    ctx.addIssue({ code: "custom", message: "Enter a valid amount, like 12.50" });
    return z.NEVER;
  }
  return cents;
});

export const transactionInputSchema = z.object({
  amount: amountSchema,
  description: z
    .string()
    .trim()
    .min(1, "Add a description")
    .max(100, "Keep it under 100 characters"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD")
    .transform((value, ctx) => {
      const date = new Date(value + "T00:00:00Z");
      if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
        ctx.addIssue({ code: "custom", message: "Enter a valid date" });
        return z.NEVER;
      }
      return date;
    }),
  categoryId: z.coerce.number().int().positive(),
  accountId: z.coerce.number().int().positive(),
});
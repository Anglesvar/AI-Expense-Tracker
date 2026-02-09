import { ParsedExpense } from "@/types";

/**
  * Validate AI response matches expected schema and apply defaults
  */
export function validateAndNormalize(data: any): ParsedExpense | null {
  // Check required fields
  if (typeof data.amount !== "number" || data.amount <= 0) {
    console.error("Invalid or missing amount");
    return null;
  }

  // Apply defaults and validate
  const expense: ParsedExpense = {
    amount: data.amount,
    currency: typeof data.currency === "string" ? data.currency : "INR",
    category:
      typeof data.category === "string" && data.category.trim()
        ? data.category
        : "Other",
    description:
      typeof data.description === "string" ? data.description : "",
    merchant:
      typeof data.merchant === "string" && data.merchant.trim()
        ? data.merchant
        : null,
  };

  return expense;
}
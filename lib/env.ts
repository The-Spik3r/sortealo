const requiredEnv = [
  "SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "NEXT_PUBLIC_APP_URL",
  "PAYMENT_PROVIDER_SECRET",
  "PAYMENT_WEBHOOK_SECRET",
] as const;

export type RequiredEnv = (typeof requiredEnv)[number];

export function validateEnv(mode: "always" | "production" = "production") {
  if (mode === "production" && process.env.NODE_ENV !== "production") {
    return;
  }

  const missing = requiredEnv.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
  }
}

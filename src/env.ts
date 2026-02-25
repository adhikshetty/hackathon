export const env = {
  clerkPublishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!,
  clerkSecretKey: process.env.CLERK_SECRET_KEY!,
  wapiKey: process.env.NEXT_PUBLIC_WAPI_PUBLIC_KEY!,
  wapiAssistantId: process.env.NEXT_PUBLIC_WAPI_ASSISTANT_ID,
  wapiProvider: process.env.NEXT_PUBLIC_WAPI_PROVIDER ?? "assemblyai",
  dbUrl: process.env.DATABASE_URL!,
  openaiApiKey: process.env.OPENAI_API_KEY
};

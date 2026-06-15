import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(10).max(1000),
  captchaToken: z.string(),
});

// Create a secure server function
export const sendToDiscord = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    // 1. Verify Cloudflare Turnstile token
    const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY || "1x00000000000000000000000000000000"; // Fallback to always-pass test secret
    const verifyUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
    
    const verificationResponse = await fetch(verifyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: TURNSTILE_SECRET_KEY,
        response: data.captchaToken,
      }),
    });

    const verificationResult = (await verificationResponse.json()) as {
      success: boolean;
      "error-codes"?: string[];
    };

    if (!verificationResult.success) {
      console.error("Turnstile verification failed:", verificationResult["error-codes"]);
      throw new Error("CAPTCHA verification failed. Please try again.");
    }

    // 2. Validate Discord Webhook URL
    const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

    if (!DISCORD_WEBHOOK_URL || DISCORD_WEBHOOK_URL === "YOUR_DISCORD_WEBHOOK_URL_HERE") {
      throw new Error("Discord Webhook URL is not configured.");
    }

    // Structure a rich embed message layout for Discord
    const embedPayload = {
      embeds: [
        {
          title: "💼 New Portfolio Inquiry",
          color: 5814783, // Elegant blurple color
          fields: [
            { name: "👤 Name", value: data.name, inline: true },
            { name: "✉️ Email", value: data.email, inline: true },
            { name: "📝 Project Details", value: data.message }
          ],
          timestamp: new Date().toISOString(),
        }
      ]
    };

    const response = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(embedPayload),
    });

    if (!response.ok) {
      throw new Error("Failed to send notification to Discord.");
    }

    return { success: true };
  });
import { NextRequest, NextResponse } from "next/server";

const WEBHOOK_URL = process.env.ONBOARDING_WEBHOOK_URL;

export async function POST(request: NextRequest) {
  try {
    const { orderId, googleUrl, email } = await request.json();

    if (!orderId || !googleUrl) {
      return NextResponse.json(
        { error: "orderId and googleUrl are required." },
        { status: 400 }
      );
    }

    if (!WEBHOOK_URL) {
      console.warn("[Onboarding] ONBOARDING_WEBHOOK_URL is not configured.");
      // We can return a mock success in development, or fail
      return NextResponse.json(
        { error: "Le service d'onboarding n'est pas encore configuré en production (ONBOARDING_WEBHOOK_URL manquant)." },
        { status: 503 }
      );
    }

    // Send the onboarding details to the Make.com/Zapier webhook
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId: orderId.trim(),
        googleUrl: googleUrl.trim(),
        email: email ? email.trim() : "",
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with status ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[/api/onboarding] Error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}

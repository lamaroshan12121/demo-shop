import { getCheckout } from "@/lib/pricing";

// Ollie checks this every minute. 200 = healthy, 500 = broken.
export async function GET() {
  const time = new Date().toISOString();
  try {
    const checkout = getCheckout();
    return Response.json(
      { status: "ok", checkoutTotalAud: checkout.totalAud, time },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    return Response.json(
      { status: "error", error, time },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
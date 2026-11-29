import { Suspense } from "react";
import { connection } from "next/server";
import { getCheckout } from "@/lib/pricing";

// The live part of the page. It runs on every visit, so a broken pricing setting shows up as a real error.
async function CheckoutDetails() {
  await connection();
  const { items, totalAud, pricedBy } = getCheckout();

  return (
    <>
      <ul>
        {items.map((p) => (
          <li key={p.id}>
            {p.name}: ${p.priceAud}
          </li>
        ))}
      </ul>
      <p><strong>Total: ${totalAud}</strong></p>
      <p style={{ color: "#666", fontSize: 14 }}>Prices from {pricedBy}</p>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <main style={{ maxWidth: 520, margin: "48px auto", fontFamily: "sans-serif", padding: 16 }}>
      <h1>Checkout</h1>
      <Suspense fallback={<p>Loading checkout...</p>}>
        <CheckoutDetails />
      </Suspense>
      <a href="/">Back to shop</a>
    </main>
  );
}
import { connection } from "next/server";
import { getCheckout } from "@/lib/pricing";

export default async function CheckoutPage() {
  await connection(); // build this page on every visit, not once at build time
  const { items, totalAud, pricedBy } = getCheckout();

  return (
    <main style={{ maxWidth: 520, margin: "48px auto", fontFamily: "sans-serif", padding: 16 }}>
      <h1>Checkout</h1>
      <ul>
        {items.map((p) => (
          <li key={p.id}>
            {p.name}: ${p.priceAud}
          </li>
        ))}
      </ul>
      <p><strong>Total: ${totalAud}</strong></p>
      <p style={{ color: "#666", fontSize: 14 }}>Prices from {pricedBy}</p>
      <a href="/">Back to shop</a>
    </main>
  );
}
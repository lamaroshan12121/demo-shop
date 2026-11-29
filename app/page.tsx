import { PRODUCTS } from "@/lib/pricing";

export default function Home() {
  return (
    <main style={{ maxWidth: 520, margin: "48px auto", fontFamily: "sans-serif", padding: 16 }}>
      <h1>Demo Shop</h1>
      <p>A tiny shop that Ollie, the AI on-call engineer, keeps an eye on.</p>
      <ul>
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            {p.name}: ${p.priceAud}
          </li>
        ))}
      </ul>
      <a href="/checkout">Go to checkout</a>
    </main>
  );
}
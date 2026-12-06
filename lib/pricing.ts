// Products and checkout for the demo shop.
// The pricing service address comes from the PRICE_API_URL environment variable.

export type Product = { id: string; name: string; priceAud: number };

export const PRODUCTS: Product[] = [
  { id: "mug", name: "Coffee mug", priceAud: 18 },
  { id: "tee", name: "Logo T-shirt", priceAud: 35 },
  { id: "cap", name: "Cap", priceAud: 25 },
];

/** The pricing service address. Throws "Invalid URL" if the variable is missing. */
function pricingServiceUrl(): URL {
  return new URL(process.env.PRICE_API_URL as string);
}

export function getCheckout() {
  const service = pricingServiceUrl();
  const totalAud = PRODUCTS.reduce((sum, p) => sum + p.priceAud, 0);
  return { items: PRODUCTS, totalAud, pricedBy: service.host };
}

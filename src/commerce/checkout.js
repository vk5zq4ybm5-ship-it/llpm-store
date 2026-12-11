/**
 * Checkout is not connected.
 *
 * beginCheckout is the only function the cart calls. It returns
 * { status: "coming-soon" } until a real seller is wired up.
 * Keep this signature. The pages should not need to change.
 *
 * Shopify Storefront API
 *   Send the bag to cartCreate, then cartLinesAdd, then send the
 *   shopper to the checkoutUrl on the cart. Map each product id in
 *   src/data/products.js to a Shopify variant id (one per color and size).
 *
 * Shopify Buy Button
 *   Load the Buy Button JS on the product page and hide this cart,
 *   or keep the cart and only use Shopify at this function.
 *
 * Stripe + Printful (or Printify)
 *   POST the line items to your own server. The server creates a
 *   Stripe Checkout Session and, after payment, an order at Printful.
 *   Return { status: "redirect", url } from this function.
 *   Do not put secret keys in this file. They belong on the server.
 */

export async function beginCheckout(items) {
  if (!items.length) {
    return { status: "empty" }
  }

  return {
    status: "coming-soon",
    items,
  }
}

export function getBuyUrl(product) {
  try {
    const url = new URL(product.buyUrl?.trim())
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null
  } catch {
    return null
  }
}

/**
 * Safe JSON for <script type="application/ld+json">.
 * JSON.stringify alone would let text containing "</script>" end the tag early.
 * Escaping <, > and & closes that hole (the JSON stays valid for Google).
 */
export const jsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");

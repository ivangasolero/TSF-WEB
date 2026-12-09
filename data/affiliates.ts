export type Affiliate = {
  slug: string;
  name: string;
  whatsapp: string;
  active: boolean;
};

// Números en formato internacional, solo dígitos.
export const affiliates: Record<string, Affiliate> = {
  milagros: { slug: "milagros", name: "Milagros TSF", whatsapp: "5491123143384", active: true },
  rodrigo: { slug: "rodrigo", name: "Rodrigo Pérez", whatsapp: "5491128510728", active: true },
  lautaro: { slug: "lautaro", name: "Lautaro Oviedo TSF", whatsapp: "5491135147043", active: true },
  "maria-laura": { slug: "maria-laura", name: "María Laura Gil", whatsapp: "5492617074331", active: true },
  leandro: { slug: "leandro", name: "Leandro Louro", whatsapp: "5491123042267", active: true },
  ivan: { slug: "ivan", name: "Iván Silvero", whatsapp: "5491135719765", active: true },
  valentina: { slug: "valentina", name: "Valentina Silvero", whatsapp: "5491153325528", active: true }
};

export const defaultWhatsApp = "";

export function getAffiliate(slug?: string): Affiliate | null {
  if (!slug) return null;
  const affiliate = affiliates[slug.toLowerCase()];
  return affiliate?.active ? affiliate : null;
}

export function whatsappUrl(phone: string, message: string) {
  const clean = phone.replace(/\D/g, "");
  const base = clean ? \`https://wa.me/\${clean}\` : "https://wa.me/";
  return \`\${base}?text=\${encodeURIComponent(message)}\`;
}

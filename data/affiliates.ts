export type Affiliate = {
  slug: string;
  name: string;
  whatsapp: string;
  active: boolean;
};

// Completar los números en formato internacional, solo dígitos.
// Ejemplo de formato: 54911XXXXXXXX. No agregar +, espacios ni guiones.
export const affiliates: Record<string, Affiliate> = {
  ivan: { slug: "ivan", name: "Equipo TSF", whatsapp: "", active: true },
  rodrigo: { slug: "rodrigo", name: "Equipo TSF", whatsapp: "", active: true }
};

export const defaultWhatsApp = "";

export function getAffiliate(slug?: string): Affiliate | null {
  if (!slug) return null;
  const affiliate = affiliates[slug.toLowerCase()];
  return affiliate?.active ? affiliate : null;
}

export function whatsappUrl(phone: string, message: string) {
  const clean = phone.replace(/\D/g, "");
  const base = clean ? `https://wa.me/${clean}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}
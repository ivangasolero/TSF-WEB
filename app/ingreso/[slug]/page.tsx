import Landing from "@/components/Landing";
import { getAffiliate } from "@/data/affiliates";

export default async function AffiliateLanding({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const affiliate = getAffiliate(slug);
  return <Landing affiliateSlug={affiliate?.slug ?? null} />;
}
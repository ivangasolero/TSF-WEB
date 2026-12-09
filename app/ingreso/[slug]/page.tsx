import Landing from "@/components/Landing";
import { getAffiliate } from "@/data/affiliates";
import { notFound } from "next/navigation";

export default async function AffiliateLanding({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const affiliate = getAffiliate(slug);
  if (!affiliate) notFound();
  return <Landing affiliateSlug={affiliate.slug} />;
}

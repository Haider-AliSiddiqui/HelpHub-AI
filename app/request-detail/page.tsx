import { RequestDetailPage } from "@/app/components/helphub/pages";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  return <RequestDetailPage requestId={id} />;
}

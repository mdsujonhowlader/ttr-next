import { getImages } from "@/actions/galleryAction";
import { getServicesById } from "@/actions/servicAction";
import ServiceFormWrapper from "@/app/(dashboard)/_components/services/ServiceFormWrapper";
import { notFound } from "next/navigation";

export default async function EditServicePage({ params }) {
  const { id } = await params;
  const [service, images] = await Promise.all([
    getServicesById(id),
    getImages(),
  ]);

  if (!service) {
    notFound();
  }

  return <ServiceFormWrapper safeImages={images} initialService={service} />;
}

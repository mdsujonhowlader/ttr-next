import { getServices } from "@/actions/servicAction";
import { ExternalLink, Pencil, Plus, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DeleteServiceButton from "./_components/DeleteServiceButton";

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <section className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="label-mono">Core CMS</span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Services ({services.length})
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Manage engineering services shown on the home page and `/services`.
          </p>
        </div>
        <Link
          href="/dashboard/services/add-service"
          className="btn-brand px-4 py-2.5 text-sm"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add Service
        </Link>
      </div>

      {services.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="panel flex flex-col overflow-hidden p-0"
            >
              <div
                className="relative flex h-36 items-center justify-center border-b"
                style={{
                  background: "var(--muted)",
                  borderColor: "var(--border)",
                }}
              >
                {service.iconId?.url ? (
                  <Image
                    src={service.iconId.url}
                    alt={service.title}
                    width={84}
                    height={84}
                    className="size-20 object-contain"
                  />
                ) : (
                  <Wrench
                    className="size-8"
                    style={{ color: "var(--muted-foreground)" }}
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2
                  className="line-clamp-1 font-sans text-base font-semibold"
                  style={{ color: "var(--foreground)" }}
                >
                  {service.title}
                </h2>
                <p
                  className="mt-1.5 mb-5 line-clamp-2 flex-1 text-sm"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {service.shortdescription}
                </p>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/dashboard/services/edit-service/${service.id}`}
                    className="btn-brand flex-1 py-2 text-xs"
                  >
                    <Pencil className="size-3.5" aria-hidden="true" />
                    Edit
                  </Link>
                  <Link
                    href={`/services/${service.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost px-3 py-2 text-xs"
                    title="View on public site"
                  >
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </Link>
                  <DeleteServiceButton id={service.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="panel flex flex-col items-center justify-center py-16 text-center">
          <Wrench
            className="mb-3 size-10"
            style={{ color: "var(--muted-foreground)" }}
            aria-hidden="true"
          />
          <h2
            className="font-sans text-base font-semibold"
            style={{ color: "var(--foreground)" }}
          >
            No services yet
          </h2>
          <p className="mt-1 mb-5 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Create your first service to populate the public website.
          </p>
          <Link
            href="/dashboard/services/add-service"
            className="btn-brand px-4 py-2.5 text-sm"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add Service
          </Link>
        </div>
      )}
    </section>
  );
}

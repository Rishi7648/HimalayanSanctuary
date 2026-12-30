import { prisma } from "@/lib/prisma";
import ResourceAdmin, { type ResourceColumn } from "@/components/admin/ResourceAdmin";

export const dynamic = "force-dynamic";

const columns: ResourceColumn[] = [
  { key: "customerName", label: "Customer" },
  { key: "country", label: "Country" },
  { key: "tripName", label: "Trip" },
  { key: "rating", label: "Rating" },
  {
    key: "isVerified",
    label: "Verified",
    render: (item) => (item.isVerified ? "Yes" : "No"),
  },
  {
    key: "published",
    label: "Published",
    render: (item) => (item.published ? "Yes" : "No"),
  },
];

export default async function ReviewsAdmin() {
  const trips = await prisma.trip.findMany({ select: { id: true, title: true }, orderBy: { title: "asc" } });

  const fields = [
    { name: "customerName", label: "Customer name", required: true },
    { name: "country", label: "Country", required: true },
    { name: "tripId", label: "Linked trip", type: "select", options: trips.map((t) => ({ value: t.id, label: t.title })) },
    { name: "tripName", label: "Trip name (as shown)", full: true },
    { name: "content", label: "Review content", type: "textarea", required: true, full: true },
    {
      name: "rating",
      label: "Rating (1–5)",
      type: "select",
      options: [1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n} star${n > 1 ? "s" : ""}` })),
    },
    { name: "source", label: "Review source (e.g. Tripadvisor)" },
    { name: "reviewDate", label: "Review date", type: "date" },
    { name: "isVerified", label: "Verified customer review", type: "checkbox" },
    { name: "published", label: "Published on website", type: "checkbox" },
  ];

  return <ResourceAdmin title="Reviews" resource="reviews" columns={columns} fields={fields} />;
}

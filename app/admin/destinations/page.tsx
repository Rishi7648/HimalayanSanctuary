import ResourceAdmin from "@/components/admin/ResourceAdmin";

export const dynamic = "force-dynamic";

const columns = [
  { key: "name", label: "Name" },
  { key: "slug", label: "Slug" },
  { key: "country", label: "Country" },
  { key: "sortOrder", label: "Order" },
];

const fields = [
  { name: "name", label: "Name", required: true },
  { name: "slug", label: "Slug", required: true },
  { name: "country", label: "Country", required: true },
  { name: "tagline", label: "Tagline", full: true },
  { name: "description", label: "Description", type: "textarea", full: true },
  { name: "heroImage", label: "Hero image", type: "image", full: true },
  { name: "sortOrder", label: "Sort order", type: "number" },
];

export default function DestinationsAdmin() {
  return <ResourceAdmin title="Destinations" resource="destinations" columns={columns} fields={fields} />;
}

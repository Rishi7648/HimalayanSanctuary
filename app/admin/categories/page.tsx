import ResourceAdmin, { type ResourceColumn } from "@/components/admin/ResourceAdmin";

export const dynamic = "force-dynamic";

const columns: ResourceColumn[] = [
  { key: "name", label: "Name" },
  { key: "slug", label: "Slug" },
  { key: "type", label: "Type" },
  {
    key: "sortOrder",
    label: "Order",
    render: (item) => <span>{item.sortOrder}</span>,
  },
];

const fields = [
  { name: "name", label: "Name", required: true },
  { name: "slug", label: "Slug", required: true },
  {
    name: "type",
    label: "Type",
    type: "select",
    options: [
      { value: "ACTIVITY", label: "Activity (trips)" },
      { value: "BLOG", label: "Blog category" },
    ],
  },
  { name: "description", label: "Description", type: "textarea", full: true },
  { name: "image", label: "Image", type: "image", full: true },
  { name: "icon", label: "Icon name (Lucide)", full: true },
  { name: "sortOrder", label: "Sort order", type: "number" },
];

export default function CategoriesAdmin() {
  return <ResourceAdmin title="Categories" resource="categories" columns={columns} fields={fields} />;
}

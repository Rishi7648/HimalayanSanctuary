import ResourceAdmin, { type ResourceColumn } from "@/components/admin/ResourceAdmin";

export const dynamic = "force-dynamic";

const columns: ResourceColumn[] = [
  { key: "question", label: "Question" },
  { key: "category", label: "Category" },
  {
    key: "sortOrder",
    label: "Order",
    render: (item) => item.sortOrder,
  },
];

const fields = [
  { name: "question", label: "Question", required: true, full: true },
  { name: "answer", label: "Answer", type: "textarea", required: true, full: true },
  { name: "category", label: "Category (e.g. Planning, Safety)" },
  { name: "tripId", label: "Trip ID (optional)" },
  { name: "sortOrder", label: "Sort order", type: "number" },
];

export default function FaqsAdmin() {
  return <ResourceAdmin title="FAQs" resource="faqs" columns={columns} fields={fields} />;
}

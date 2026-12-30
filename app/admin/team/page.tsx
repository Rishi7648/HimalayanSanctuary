import ResourceAdmin, { type ResourceColumn } from "@/components/admin/ResourceAdmin";

export const dynamic = "force-dynamic";

const columns: ResourceColumn[] = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "yearsExperience", label: "Years" },
  {
    key: "isLeadership",
    label: "Leadership",
    render: (item) => (item.isLeadership ? "Yes" : "No"),
  },
];

const fields = [
  { name: "name", label: "Full name", required: true },
  { name: "role", label: "Role", required: true },
  { name: "bio", label: "Biography", type: "textarea", full: true },
  { name: "image", label: "Photo", type: "image", full: true },
  { name: "yearsExperience", label: "Years of experience", type: "number" },
  { name: "certifications", label: "Certifications (one per line)", type: "list", full: true },
  { name: "isLeadership", label: "Leadership team", type: "checkbox" },
  { name: "sortOrder", label: "Sort order", type: "number" },
];

export default function TeamAdmin() {
  return <ResourceAdmin title="Team members" resource="team" columns={columns} fields={fields} />;
}

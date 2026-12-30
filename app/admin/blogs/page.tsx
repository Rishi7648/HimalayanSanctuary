import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ResourceAdmin, { type ResourceColumn } from "@/components/admin/ResourceAdmin";

export const dynamic = "force-dynamic";

const columns: ResourceColumn[] = [
  { key: "title", label: "Title" },
  { key: "authorName", label: "Author" },
  { key: "status", label: "Status" },
  {
    key: "isFeatured",
    label: "Featured",
    render: (item) => (item.isFeatured ? "Yes" : "No"),
  },
];

export default async function BlogsAdmin() {
  const categories = await prisma.category.findMany({ where: { type: "BLOG" }, orderBy: { name: "asc" } });

  const fields = [
    { name: "title", label: "Title", required: true, full: true },
    { name: "slug", label: "Slug", required: true, full: true },
    { name: "excerpt", label: "Excerpt", type: "textarea", full: true },
    { name: "content", label: "Content (HTML allowed)", type: "textarea", rows: 12, full: true },
    { name: "coverImage", label: "Cover image", type: "image", full: true },
    { name: "coverAlt", label: "Cover alt text", full: true },
    { name: "categoryId", label: "Category", type: "select", options: categories.map((c) => ({ value: c.id, label: c.name })) },
    { name: "authorName", label: "Author name", required: true },
    { name: "authorRole", label: "Author role" },
    { name: "isFeatured", label: "Featured article", type: "checkbox" },
    { name: "status", label: "Status", type: "select", options: [
      { value: "DRAFT", label: "Draft" },
      { value: "PUBLISHED", label: "Published" },
      { value: "ARCHIVED", label: "Archived" },
    ] },
    { name: "publishedAt", label: "Published date", type: "date" },
    { name: "seoTitle", label: "SEO title", full: true },
    { name: "seoDescription", label: "Meta description", full: true },
  ];

  return (
    <div>
      <ResourceAdmin title="Blog posts" resource="blogs" columns={columns} fields={fields} />
      <p className="mt-4 text-xs text-mountain-900/50">
        Tip: paste images into the content using URLs from the image uploader, e.g. <code>&lt;img src=&quot;/images/…&quot; alt=&quot;…&quot; /&gt;</code>.
      </p>
    </div>
  );
}

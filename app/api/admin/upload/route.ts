import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { requireAdmin } from "@/lib/admin";

export const runtime = "nodejs";

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_BYTES = 8 * 1024 * 1024;

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;

  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No file received." }, { status: 400 });
    }
    if (!ALLOWED.includes(file.type)) {
      return NextResponse.json({ error: "Unsupported file type. Use JPG, PNG, WebP or AVIF." }, { status: 415 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File is too large. Maximum size is 8 MB." }, { status: 413 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
      const timestamp = Math.floor(Date.now() / 1000);
      const signature = crypto
        .createHash("sha1")
        .update(`timestamp=${timestamp}${process.env.CLOUDINARY_API_SECRET}`)
        .digest("hex");
      const cloudForm = new FormData();
      cloudForm.append("file", new Blob([buffer], { type: file.type }), file.name);
      cloudForm.append("timestamp", String(timestamp));
      cloudForm.append("api_key", process.env.CLOUDINARY_API_KEY);
      cloudForm.append("signature", signature);
      cloudForm.append("folder", "himalayan-sanctuary");
      const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: cloudForm,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "Cloudinary upload failed");
      return NextResponse.json({ url: data.secure_url });
    }

    const ext =
      file.type === "image/png" ? ".png" : file.type === "image/webp" ? ".webp" : file.type === "image/avif" ? ".avif" : ".jpg";
    const name = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
    const dir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), buffer);
    return NextResponse.json({ url: `/uploads/${name}` });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed. Please try again." }, { status: 500 });
  }
}

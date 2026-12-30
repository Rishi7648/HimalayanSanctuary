import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { validateInquiry, jsonError } from "@/lib/validation";
import { rateLimit, clientKey } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const key = `inquiry:${clientKey(request)}`;
    const limit = rateLimit(key);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": String(limit.retryAfter || 600) } }
      );
    }

    const body = await request.json();
    const result = validateInquiry(body);
    if (!result.success) {
      return jsonError("Please check the highlighted fields.", 422, result.errors);
    }
    const data = result.data;

    let tripId = null;
    // tripName is not part of the zod schema (it is derived from the trip below); the cast
    // keeps the original behavior of honoring it when a client sends it.
    let tripName = (data as { tripName?: string }).tripName || null;
    if (data.tripSlug) {
      const trip = await prisma.trip.findUnique({ where: { slug: data.tripSlug }, select: { id: true, title: true } });
      if (trip) {
        tripId = trip.id;
        tripName = trip.title;
      }
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone || null,
        country: data.country,
        tripId,
        tripName,
        preferredDate: data.preferredDate ? new Date(data.preferredDate) : null,
        travelers: data.travelers,
        message: data.message,
        ipAddress: clientKey(request),
        userAgent: request.headers.get("user-agent")?.slice(0, 300) || null,
        status: "NEW",
      },
    });

    return NextResponse.json(
      {
        success: true,
        id: inquiry.id,
        message: "Thank you — your inquiry has been received. We will reply within one working day.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Inquiry error:", err);
    return jsonError("Something went wrong while sending your inquiry. Please try again.", 500);
  }
}

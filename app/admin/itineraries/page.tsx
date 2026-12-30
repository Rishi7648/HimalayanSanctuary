import { redirect } from "next/navigation";

/** Itineraries are managed inside each trip's edit screen. */
export default function ItinerariesIndex() {
  redirect("/admin/trips");
}

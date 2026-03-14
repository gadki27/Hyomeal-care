import { getAllFacilities } from "@/lib/facilities";
import FacilitiesClient from "@/components/FacilitiesClient";

export default function FacilitiesPage() {
  const facilities = getAllFacilities();
  return <FacilitiesClient facilities={facilities} />;
}

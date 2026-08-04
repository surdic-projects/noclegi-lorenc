import {
  Wifi,
  Tv,
  Bath,
  ParkingSquare,
  ChefHat,
  UtensilsCrossed,
  Thermometer,
  Snowflake,
  Trees,
  Flame,
  Baby,
  MountainSnow,
  type LucideIcon,
} from "lucide-react";
import type { Amenity } from "@/lib/data";

const map: Record<Amenity, LucideIcon> = {
  wifi: Wifi,
  tv: Tv,
  bath: Bath,
  parking: ParkingSquare,
  kitchen: ChefHat,
  privateKitchen: UtensilsCrossed,
  heating: Thermometer,
  ac: Snowflake,
  balcony: MountainSnow,
  garden: Trees,
  bbq: Flame,
  family: Baby,
};

export default function AmenityIcon({
  amenity,
  size = 18,
  className = "",
}: {
  amenity: Amenity;
  size?: number;
  className?: string;
}) {
  const Icon = map[amenity];
  return <Icon size={size} className={className} />;
}

import {
  CalendarDays,
  House,
  Settings,
  TentTree,
  UserPlus,
} from "lucide-react";

export const navItems = [
  { name: "Home", path: "/dashboard", icon: House },
  { name: "Bookings", path: "/bookings", icon: CalendarDays },
  { name: "Cabins", path: "/cabins", icon: TentTree },
  { name: "Users", path: "/users", icon: UserPlus },
  { name: "Settings", path: "/settings", icon: Settings },
];

import { redirect } from "next/navigation";

// The dashboard is hidden for now: home owners land on their properties.
// Keeps old links and bookmarks to /dashboard working.
export default function DashboardPage() {
  redirect("/properties");
}

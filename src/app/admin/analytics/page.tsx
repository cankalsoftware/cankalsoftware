import { redirect } from "next/navigation";
import { getAuthenticatedAdmin } from "@/lib/supabaseServer";
import { AdminAnalyticsDashboard } from "@/components/AdminAnalyticsDashboard";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  const admin = await getAuthenticatedAdmin();

  if (!admin.authenticated) {
    redirect("/admin/login");
  }

  return <AdminAnalyticsDashboard adminEmail={admin.email} />;
}

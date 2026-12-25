import DashboardClient from './DashboardClient';

export const metadata = { title: 'Dashboard' };
export const dynamic = 'force-dynamic';

/**
 * /admin — Dashboard: traffic from Google Analytics, Search Console and
 * Bing (fetched client-side from /api/admin/analytics). The layout has
 * already checked that the visitor is an admin.
 */
export default function AdminDashboardPage() {
  return <DashboardClient />;
}

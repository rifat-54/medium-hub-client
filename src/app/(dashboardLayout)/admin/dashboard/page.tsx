import AdminStats from "@/components/dashboard/admin/stats/AdminStats";
import { getDashboardStats } from "@/services/stats/Stats";



const AdminDashboard = async () => {
  const response = await await getDashboardStats()

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of your Medium Hub platform.
        </p>
      </div>

      <AdminStats stats={response.data} />
    </div>
  );
};

export default AdminDashboard;
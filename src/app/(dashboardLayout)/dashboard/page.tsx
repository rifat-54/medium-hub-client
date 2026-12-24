export const dynamic = "force-dynamic";

import UserStats from "@/components/dashboard/user/stats/UserStats";
import { getDashboardStats } from "@/services/stats/Stats";


const DashboardPage = async () => {
  const response = await getDashboardStats();

  const stats = response.data;

  // console.log("status: ",response)

  return (
    <div className="space-y-8 p-6">
      <div>
        <h1 className="text-2xl font-bold">
          Dashboard Overview
        </h1>

        <p className="text-sm text-muted-foreground">
          Welcome to your Medium Hub dashboard.
        </p>
      </div>

     
        <UserStats stats={stats} />

    </div>
  );
};

export default DashboardPage;
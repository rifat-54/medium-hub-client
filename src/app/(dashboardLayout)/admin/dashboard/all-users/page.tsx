
import AllUsers from "@/components/dashboard/admin/all-users/AllUsers";
import { getAllUsers } from "@/services/user/user.action";

export default async function UsersPage() {
  const result = await getAllUsers();

  // console.log("UsersPage result:", result);

  return <AllUsers users={result.data || []} />;
}
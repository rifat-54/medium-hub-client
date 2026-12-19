import { getMe } from "@/services/auth/user.service";
import Navbar from "./navbar";
import { User } from "@/types/user";


const NavbarWrapper = async () => {
  const user = await getMe();

  return <Navbar user={user} />;
};

export default NavbarWrapper;
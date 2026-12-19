import { getMe } from "@/services/auth/user.service";
import Navbar from "./navbar";
import { User } from "@/types/user";


const NavbarWrapper = async () => {
  const user = await getMe();

  console.log("login user: ",user)

  return <Navbar user={user.data} />;
};

export default NavbarWrapper;
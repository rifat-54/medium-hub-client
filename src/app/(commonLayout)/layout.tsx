import Footer from "@/components/common/layout/Footer";
import Navbar from "@/components/common/layout/navbar";
import NavbarWrapper from "@/components/common/layout/NavbarWrapper";

export default function CommonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    <NavbarWrapper/>
      {children}
      <Footer/>
    </>
  );
}
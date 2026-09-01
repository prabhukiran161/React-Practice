import { Outlet } from "react-router-dom";
import { Footer } from "./sections/Footer";
import { Navbar } from "./sections/Navbar";

export const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 flex justify-center items-center">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

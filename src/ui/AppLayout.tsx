import Header from "./Header";
import { Outlet } from "react-router";
import Sidebar from "./Sidebar";

const AppLayout = () => {
  return (
    <div className="h-screen overflow-y-auto flex font-sans">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="bg-gray-50 h-full">
          {/* Main content goes here */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;

"use client";
import AdminNavbar from "../components/admin/AdminNavbar";
import Home from "../components/admin/Home";

const Dashboard = () => {
  return (
    <div className="flex h-screen overflow-hidden ml-[70px]">
      {/* Sidebar */}
      <aside className="flex-shrink-0 w-16 bg-white fixed top-0 left-0 h-screen z-30 max-sm:hidden">
        <AdminNavbar />
      </aside>

      {/* Main Content */}
      <main className="flex-1  relative overflow-y-auto">
        <Home />
      </main>
    </div>
  );
};

export default Dashboard;

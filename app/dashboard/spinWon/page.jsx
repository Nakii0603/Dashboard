import AdminNavbar from "@/app/components/admin/AdminNavbar";
import SpinWon from "@/app/components/admin/Awards";

export default function page() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="flex-shrink-0 w-16 bg-white fixed top-0 left-0 h-screen z-30 max-sm:hidden">
        <AdminNavbar />
      </aside>

      {/* Main Content */}
      <main className="flex-1  relative overflow-y-auto">
        <SpinWon />
      </main>
    </div>
  );
}

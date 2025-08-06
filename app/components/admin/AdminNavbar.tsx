"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Logout, LogoutBtn } from "../global/LogoutBtn";

export default function AdminSidebar() {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("No token found. Please log in.");
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="flex h-screen rounded-[12px]">
      <div className="bg-white text-white w-[60px] flex flex-col items-center py-4">
        <nav className="flex flex-col space-y-6">
          <Link href="/dashboard/">
            <img src="/icon/home.png" alt="Home" className="w-6 h-6" />
          </Link>
          <Link href="/dashboard/users">
            <img src="/icon/users.png" alt="Users" className="w-6 h-6" />
          </Link>
          <Link href="/dashboard/lottery">
            <img src="/icon/L.png" alt="Lottery" className="w-6 h-6" />
          </Link>
          <Link href="/dashboard/spinWon">
            <img src="/icon/medal.png" alt="Spin Won" className="w-6 h-6" />
          </Link>
          <Link href="/dashboard/Gift">
            <img src="/icon/gift.png" alt="Gift" className="w-6 h-6" />
          </Link>
          <Link href="/dashboard/survey">
            <img src="/icon/edit.png" alt="Survey" className="w-6 h-6" />
          </Link>
        </nav>
        <div className="mt-auto mb-4">
          <Logout />
        </div>
      </div>
    </div>
  );
}

function MenuBar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const menuLinks: { href: string; label: string; icon: string }[] = [
    { href: "/dashboard/", label: "Home", icon: "/icon/home.png" },
    { href: "/dashboard/users", label: "Users", icon: "/icon/users.png" },
    { href: "/dashboard/lottery", label: "Lottery", icon: "/icon/L.png" },
    { href: "/dashboard/spinWon", label: "Award", icon: "/icon/medal.png" },
    { href: "/dashboard/Gift", label: "Gift", icon: "/icon/gift.png" },
    { href: "/dashboard/survey", label: "Survey", icon: "/icon/edit.png" },
  ];

  return (
    <>
      <div
        className="border p-2 rounded-lg cursor-pointer hidden max-sm:flex"
        onClick={() => setIsOpen(true)}
      >
        <img src="/icon/menu.png" className="w-[30px]" alt="menu" />
      </div>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-0 left-0 h-full w-[250px] flex flex-col bg-white shadow-lg z-50 p-6">
            <div>
              <div className="flex justify-end mb-6">
                <button onClick={() => setIsOpen(false)}>
                  <img src="/icon/close.png" className="w-[30px]" alt="close" />
                </button>
              </div>
              <ul className="space-y-6 text-gray-600 text-lg">
                {menuLinks.map(({ href, label, icon }) => (
                  <Link
                    key={href}
                    className="flex items-center gap-3 font-semibold"
                    href={href}
                  >
                    <img src={icon} alt={label} className="w-6 h-6" />
                    {label}
                  </Link>
                ))}
              </ul>
            </div>
            <div className="mt-auto mb-4">
              <LogoutBtn />
            </div>
          </div>
        </>
      )}
    </>
  );
}

export { MenuBar };

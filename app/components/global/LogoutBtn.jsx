"use client";
import { useRouter } from "next/navigation";

function Logout() {
  const router = useRouter();
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("token_expiry");
    router.push("/admin");
  };
  return (
    <button
      onClick={handleLogout}
      className=" text-white rounded-md w-[24px] h-[24px]"
    >
      <img src="/icon/logout.png" alt="" />
    </button>
  );
}

function LogoutBtn() {
  const router = useRouter();
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("token_expiry");
    router.push("/admin");
  };
  return (
    <div className="flex items-center gap-3 font-semibold text-[#D40025] text-lg">
      <button
        onClick={handleLogout}
        className=" text-white rounded-md w-[24px] h-[24px]"
      >
        <img src="/icon/logout.png" alt="" />
      </button>
      <p> Logout</p>
    </div>
  );
}
export { LogoutBtn, Logout };

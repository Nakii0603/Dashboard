"use client";

import { useState } from "react";
import { MenuBar } from "@/app/components/admin/AdminNavbar";

interface Award {
  phoneNumber: string;
  giftName: string;
  date: string;
}

export default function SpinWon() {
  // 12 dummy entries
  const dummyData: Award[] = Array.from({ length: 12 }, (_, i) => ({
    phoneNumber: `+123456789${i}`,
    giftName: `Gift ${i + 1}`,
    date: new Date(
      Date.now() - Math.floor(Math.random() * 1000000000)
    ).toISOString(),
  }));

  const [data, setData] = useState<Award[]>(dummyData);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const filtered = data.filter(
    (item) =>
      item.giftName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.phoneNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="max-w-[1980px] m-auto sm:ml-[70px]">
      {/* Mobile Search */}
      <div className="hidden max-sm:flex mx-3 rounded-md bg-white items-center p-2 gap-2">
        <MenuBar />
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 text-base border max-w-[500px] w-full border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-100"
        />
        <img className="w-[36px] h-[36px]" src="/new/PepMini.png" alt="" />
      </div>

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center my-4 mx-3 gap-4">
        <p className="text-gray-800 text-[18px] font-semibold">
          Total Award Count: {filtered.length}
        </p>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 text-base border max-sm:hidden border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-100"
          />
          <button className="px-5 py-2 text-base font-semibold rounded-md bg-black text-white hover:bg-gray-800">
            Download Excel
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="p-6 bg-white rounded-xl shadow-sm mx-3 overflow-x-auto max-sm:mb-[60px]">
        <h1 className="text-3xl font-bold mb-5">Awards</h1>
        <p className="text-base text-gray-500 mb-6">
          View users and the gifts they have won.
        </p>

        <div className="min-w-[700px]">
          <table className="w-full text-base text-left border-t border-gray-200">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="p-4 font-semibold">Phone Number</th>
                <th className="p-4 font-semibold">Gift Name</th>
                <th className="p-4 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginated.map((item, index) => (
                <tr key={index}>
                  <td className="p-4 text-gray-700">{item.phoneNumber}</td>
                  <td className="p-4 text-gray-700">{item.giftName}</td>
                  <td className="p-4 text-gray-700">{formatDate(item.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6 text-base text-gray-600">
          <span className="text-[12px] font-semibold">
            Showing {(currentPage - 1) * pageSize + 1}–
            {Math.min(currentPage * pageSize, filtered.length)} of{" "}
            {filtered.length} records
          </span>
          <div className="flex items-center justify-between w-[100px]">
            <button
              className={`text-base ${
                currentPage === 1
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-blue-600 hover:underline"
              }`}
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            >
              ‹ Prev
            </button>
            <button
              className={`text-base ${
                currentPage === totalPages
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-blue-600 hover:underline"
              }`}
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
            >
              Next ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

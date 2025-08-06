"use client";

import { useState } from "react";
import { MenuBar } from "./AdminNavbar";

interface LotteryEntry {
  id: number;
  code: string;
  createdAt: string;
}

export default function Lottery() {
  // 34 dummy entries
  const dummyData: LotteryEntry[] = Array.from({ length: 34 }, (_, i) => ({
    id: i + 1,
    code: `LOT-${1000 + i}`,
    createdAt: new Date(
      Date.now() - Math.floor(Math.random() * 1000000000)
    ).toISOString(),
  }));

  const [data, setData] = useState<LotteryEntry[]>(dummyData);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value.toLowerCase());
    setCurrentPage(1);
  };

  const filteredData = data.filter((entry) =>
    entry.code.toLowerCase().includes(search)
  );

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginated = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="max-w-[1980px] mx-auto sm:ml-[70px]">
      {/* Search on small screens */}
      <div className="hidden max-sm:flex mx-3 rounded-md bg-white items-center p-2 gap-2">
        <MenuBar />
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={handleSearch}
          className="px-4 py-2 text-base border max-w-[500px] w-full border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-100"
        />
        <img className="w-[36px] h-[36px]" src="/new/PepMini.png" alt="" />
      </div>

      <div className="flex flex-wrap justify-between items-center my-4 mx-3 gap-4">
        <p className="text-gray-800 text-[18px] font-semibold">
          Total Lottery Entries: {data.length}
        </p>
        <div className="flex gap-3">
          <input
            type="text"
            className="px-4 py-2 text-base border max-sm:hidden border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-100"
            placeholder="Search..."
            value={search}
            onChange={handleSearch}
          />
          <button className="px-5 py-2 text-base font-semibold rounded-md bg-black text-white hover:bg-gray-800">
            Download Excel
          </button>
        </div>
      </div>

      <div className="p-6 bg-white rounded-xl shadow-sm mx-3 max-sm:mb-[60px]">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold">Latest Lottery Entries</h2>
            <p className="text-base text-gray-500">
              View the most recent lottery participants.
            </p>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <table className="w-full text-base text-left border-t border-gray-200">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="p-4 font-semibold">Code</th>
                <th className="p-4 font-semibold">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginated.map((entry) => (
                <tr key={entry.id}>
                  <td className="p-4 text-gray-700">{entry.code}</td>
                  <td className="p-4 text-gray-700">
                    {formatDate(entry.createdAt)}
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={2} className="p-4 text-center text-gray-500">
                    No entries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center mt-6 text-base text-gray-600">
          <span className="text-[12px] font-semibold">
            Showing {(currentPage - 1) * pageSize + 1}–
            {Math.min(currentPage * pageSize, filteredData.length)} of{" "}
            {filteredData.length} entries
          </span>
          <div className="flex items-center gap-4">
            <button
              className={`text-base ${
                currentPage === 1
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-blue-600 hover:underline"
              }`}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              ‹ Prev
            </button>
            <button
              className={`text-base ${
                currentPage === totalPages || totalPages === 0
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-blue-600 hover:underline"
              }`}
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

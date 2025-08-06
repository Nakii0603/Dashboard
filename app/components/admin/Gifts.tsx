"use client";
import React, { useEffect, useState } from "react";
import CreateGiftModal from "./CreateGift";
import { MenuBar } from "./AdminNavbar";

// Define the Product type
type Product = {
  id: number;
  name: string;
  status: "Active" | "Draft";
  probability: number;
  text?: string;
  type: string;
  expiresAt?: string;
  limit?: number;
  image1?: string;
};

export default function ProductTable() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Draft">(
    "All"
  );
  const [typeFilter, setTypeFilter] = useState<"All" | "SPIN" | "BONUS">("All");
  const pageSize = 5;

  // Dummy data
  const dummyData: Product[] = [
    {
      id: 1,
      name: "Gift One",
      status: "Active",
      probability: 50,
      text: "Special gift",
      type: "SPIN",
      expiresAt: "2025-12-31",
      limit: 100,
      image1: "/images/gift1.png",
    },
    {
      id: 2,
      name: "Gift Two",
      status: "Draft",
      probability: 30,
      type: "SPIN",
      expiresAt: "2025-11-30",
      limit: 50,
      image1: "/images/gift2.png",
    },
    {
      id: 3,
      name: "Gift Three",
      status: "Active",
      probability: 20,
      text: "Lucky gift",
      type: "BONUS",
      expiresAt: "2025-10-15",
      limit: 200,
      image1: "/images/gift3.png",
    },
    {
      id: 4,
      name: "Gift Four",
      status: "Active",
      probability: 10,
      type: "SPIN",
      expiresAt: "2025-09-01",
      limit: 10,
      image1: "/images/gift4.png",
    },
    {
      id: 5,
      name: "Gift Five",
      status: "Draft",
      probability: 40,
      text: "Amazing gift",
      type: "BONUS",
      expiresAt: "2025-08-20",
      limit: 75,
      image1: "/images/gift5.png",
    },
    {
      id: 6,
      name: "Gift Six",
      status: "Active",
      probability: 60,
      type: "SPIN",
      expiresAt: "2025-07-15",
      limit: 150,
      image1: "/images/gift6.png",
    },
  ];

  const getGift = () => {
    setProducts(dummyData);
    setFiltered(dummyData);
  };

  useEffect(() => {
    getGift();
  }, []);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "—";
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}/${month}/${day}`;
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    filterData(value, statusFilter, typeFilter);
    setCurrentPage(1);
  };

  const handleStatusFilter = (status: "All" | "Active" | "Draft") => {
    setStatusFilter(status);
    filterData(search, status, typeFilter);
    setCurrentPage(1);
  };

  const handleTypeFilter = (type: "All" | "SPIN" | "BONUS") => {
    setTypeFilter(type);
    filterData(search, statusFilter, type);
    setCurrentPage(1);
  };

  const filterData = (searchValue: string, status: string, type: string) => {
    let filteredList = products.filter((item) =>
      item.name.toLowerCase().includes(searchValue)
    );

    if (status !== "All") {
      filteredList = filteredList.filter((item) => item.status === status);
    }

    if (type !== "All") {
      filteredList = filteredList.filter((item) => item.type === type);
    }

    setFiltered(filteredList);
  };

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="max-w-[1980px] sm:ml-[70px]">
      {/* Top Menu & Search */}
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

      {/* Filters & Add Button */}
      <div className="flex justify-between items-center px-3 max-w-[1980px] mx-auto my-4 flex-wrap gap-3">
        <div className="flex gap-3 flex-wrap">
          {["All", "Active", "Draft"].map((status) => (
            <button
              key={status}
              className={`px-4 py-2 text-base rounded-md ${
                statusFilter === status
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() =>
                handleStatusFilter(status as "All" | "Active" | "Draft")
              }
            >
              {status}
            </button>
          ))}

          {["All", "SPIN", "BONUS"].map((type) => (
            <button
              key={type}
              className={`px-4 py-2 text-base rounded-md ${
                typeFilter === type
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => handleTypeFilter(type as "All" | "SPIN" | "BONUS")}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:mt-0">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={handleSearch}
            className="px-4 py-2 text-base border max-sm:hidden border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-100"
          />
          <button
            onClick={() => setShowModal(true)}
            className="px-5 py-2 text-base font-semibold rounded-md bg-black text-white hover:bg-gray-800"
          >
            + Add Gift
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="p-6 bg-white rounded-xl shadow-sm mx-3 overflow-x-auto max-sm:mb-[60px]">
        <h1 className="text-3xl font-bold mb-5">Gifts</h1>
        <p className="text-base text-gray-500 mb-6">
          Manage your products and view their details.
        </p>

        <div className="min-w-[700px]">
          <table className="w-full text-base text-left border-t border-gray-200">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Probability</th>
                <th className="p-4 font-semibold">Text</th>
                <th className="p-4 font-semibold">Type</th>
                <th className="p-4 font-semibold">Expires At</th>
                <th className="p-4 font-semibold">Limit</th>
                <th className="p-4 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginated.map((item) => (
                <tr key={item.id}>
                  <td className="p-4 flex items-center gap-4">
                    <img
                      src={item.image1}
                      alt={item.name}
                      className="w-10 h-10 rounded max-sm:hidden object-cover"
                    />
                    <span>{item.name?.trim() || "—"}</span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
                        item.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-gray-700">{item.probability}%</td>
                  <td className="p-4 text-gray-700">{item.text || "—"}</td>
                  <td className="p-4 text-gray-700">{item.type || "—"}</td>
                  <td className="p-4 text-gray-700">
                    {formatDate(item.expiresAt)}
                  </td>
                  <td className="p-4 text-gray-700">{item.limit ?? "—"}</td>
                  <td className="p-4 text-right text-xl">⋯</td>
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
            {filtered.length} products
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

      {/* Create Gift Modal */}
      <CreateGiftModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          getGift();
        }}
      />
    </div>
  );
}

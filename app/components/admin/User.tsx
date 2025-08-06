"use client";
import { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { MenuBar } from "./AdminNavbar";

// User type
type User = {
  id: number;
  firstName: string;
  phoneNumber: string;
  email: string;
  lottoCount: number;
  point: number;
  sex: string;
};

export default function Users() {
  const dummyUsers: User[] = [
    {
      id: 1,
      firstName: "Alice",
      phoneNumber: "1234567890",
      email: "alice@example.com",
      lottoCount: 5,
      point: 120,
      sex: "F",
    },
    {
      id: 2,
      firstName: "Bob",
      phoneNumber: "2345678901",
      email: "bob@example.com",
      lottoCount: 2,
      point: 50,
      sex: "M",
    },
    {
      id: 3,
      firstName: "Charlie",
      phoneNumber: "3456789012",
      email: "charlie@example.com",
      lottoCount: 8,
      point: 200,
      sex: "M",
    },
    {
      id: 4,
      firstName: "David",
      phoneNumber: "4567890123",
      email: "david@example.com",
      lottoCount: 1,
      point: 30,
      sex: "M",
    },
    {
      id: 5,
      firstName: "Eve",
      phoneNumber: "5678901234",
      email: "eve@example.com",
      lottoCount: 6,
      point: 150,
      sex: "F",
    },
    {
      id: 6,
      firstName: "Fiona",
      phoneNumber: "6789012345",
      email: "fiona@example.com",
      lottoCount: 3,
      point: 70,
      sex: "F",
    },
    {
      id: 7,
      firstName: "George",
      phoneNumber: "7890123456",
      email: "george@example.com",
      lottoCount: 4,
      point: 90,
      sex: "M",
    },
    {
      id: 8,
      firstName: "Hannah",
      phoneNumber: "8901234567",
      email: "hannah@example.com",
      lottoCount: 7,
      point: 180,
      sex: "F",
    },
    {
      id: 9,
      firstName: "Ian",
      phoneNumber: "9012345678",
      email: "ian@example.com",
      lottoCount: 0,
      point: 20,
      sex: "M",
    },
    {
      id: 10,
      firstName: "Jane",
      phoneNumber: "0123456789",
      email: "jane@example.com",
      lottoCount: 5,
      point: 120,
      sex: "F",
    },
    {
      id: 11,
      firstName: "Kevin",
      phoneNumber: "1112223333",
      email: "kevin@example.com",
      lottoCount: 3,
      point: 60,
      sex: "M",
    },
    {
      id: 12,
      firstName: "Laura",
      phoneNumber: "2223334444",
      email: "laura@example.com",
      lottoCount: 6,
      point: 140,
      sex: "F",
    },
    {
      id: 13,
      firstName: "Mike",
      phoneNumber: "3334445555",
      email: "mike@example.com",
      lottoCount: 2,
      point: 40,
      sex: "M",
    },
    {
      id: 14,
      firstName: "Nina",
      phoneNumber: "4445556666",
      email: "nina@example.com",
      lottoCount: 8,
      point: 210,
      sex: "F",
    },
    {
      id: 15,
      firstName: "Oscar",
      phoneNumber: "5556667777",
      email: "oscar@example.com",
      lottoCount: 1,
      point: 25,
      sex: "M",
    },
    {
      id: 16,
      firstName: "Paula",
      phoneNumber: "6667778888",
      email: "paula@example.com",
      lottoCount: 4,
      point: 100,
      sex: "F",
    },
  ];

  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginated = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  useEffect(() => {
    setUsers(dummyUsers);
    setFilteredUsers(dummyUsers);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    setCurrentPage(1);

    const filtered = users.filter(
      (user) =>
        user.phoneNumber.toLowerCase().includes(query) ||
        user.lottoCount.toString().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.firstName.toLowerCase().includes(query)
    );

    setFilteredUsers(filtered);
  };

  const exportToExcel = () => {
    const dataToExport = users.map((user) => ({
      Phone: user.phoneNumber,
      "Lotto Count": user.lottoCount,
      Point: user.point,
      Email: user.email,
      "First Name": user.firstName,
      Sex: user.sex,
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(blob, "users.xlsx");
  };

  return (
    <div className="max-w-[1980px] m-auto sm:ml-[70px]">
      <div className="hidden max-sm:flex mx-3 rounded-md bg-white items-center p-2 gap-2">
        <MenuBar />
        <input
          type="text"
          className="px-4 py-2 text-base border border-gray-300 max-w-[500px] w-full rounded-md focus:outline-none focus:ring focus:ring-blue-100"
          placeholder="Search..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
        <img className="w-[36px] h-[36px]" src="/new/PepMini.png" alt="" />
      </div>

      {/* Search & export */}
      <div className="flex flex-wrap justify-between items-center my-4 mx-3 gap-4">
        <p className="text-gray-800 text-xl font-semibold">
          Total Users: {users.length}
        </p>
        <div className="flex gap-3">
          <input
            type="text"
            className="px-4 py-2 text-base border max-sm:hidden border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-100"
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <button
            onClick={exportToExcel}
            className="px-5 py-2 text-base font-semibold rounded-md bg-black text-white hover:bg-gray-800"
          >
            Download Excel
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto p-6 bg-white rounded-xl shadow-sm mx-3">
        <h1 className="text-3xl font-bold mb-5">Users</h1>
        <p className="text-base text-gray-500 mb-6">
          Manage users and view their details.
        </p>

        <div className="min-w-[900px]">
          <table className="w-full text-base text-left border-t border-gray-200">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="p-5 font-semibold">#</th>
                <th className="p-5 font-semibold">First Name</th>
                <th className="p-5 font-semibold">Phone</th>
                <th className="p-5 font-semibold">Email</th>
                <th className="p-5 font-semibold">Lotto Count</th>
                <th className="p-5 font-semibold">Point</th>
                <th className="p-5 font-semibold">Sex</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginated.map((user, index) => (
                <tr key={user.id}>
                  <td className="p-5">
                    {(currentPage - 1) * pageSize + index + 1}
                  </td>
                  <td className="p-5 text-gray-700">{user.firstName}</td>
                  <td className="p-5 text-gray-700">{user.phoneNumber}</td>
                  <td className="p-5 text-gray-700">{user.email}</td>
                  <td className="p-5 text-gray-700">{user.lottoCount}</td>
                  <td className="p-5 text-gray-700">{user.point}</td>
                  <td className="p-5 text-gray-700">{user.sex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
          <span>
            Showing {(currentPage - 1) * pageSize + 1}–
            {Math.min(currentPage * pageSize, filteredUsers.length)} of{" "}
            {filteredUsers.length} users
          </span>
          <div className="flex items-center gap-4">
            <button
              className={`${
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
              className={`${
                currentPage === totalPages || totalPages === 0
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-blue-600 hover:underline"
              }`}
              disabled={currentPage === totalPages || totalPages === 0}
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

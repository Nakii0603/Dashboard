"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { MenuBar } from "./AdminNavbar";
import CreateSurveyModal from "./CreateSurveyModal";
import EditSurveyModal from "./EditSurveyModal";

type SurveyType = {
  id: string;
  title: string;
  description: string;
  status: "VALID" | "INVALID";
  point?: number;
  createdAt: string;
};

const dummySurveys: SurveyType[] = [
  {
    id: "1",
    title: "Customer Feedback",
    description: "Survey about customer satisfaction",
    status: "VALID",
    point: 10,
    createdAt: "2025-08-01T12:00:00Z",
  },
  {
    id: "2",
    title: "Employee Engagement",
    description: "Survey about employee engagement",
    status: "INVALID",
    point: 5,
    createdAt: "2025-08-02T15:30:00Z",
  },
];

const Survey: React.FC = () => {
  const [surveys, setSurveys] = useState<SurveyType[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSurveyId, setEditingSurveyId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Simulate fetching surveys
    setSurveys(dummySurveys);
  }, []);

  const filtered = useMemo(() => {
    return surveys.filter((survey) => {
      const matchesStatus =
        statusFilter === "All" || survey.status === statusFilter;
      const matchesSearch =
        survey.title.toLowerCase().includes(search.toLowerCase()) ||
        survey.description.toLowerCase().includes(search.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [surveys, search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}/${month}/${day} ${hours}:${minutes}`;
  };

  return (
    <div className="max-w-[1980px] mx-auto sm:ml-[70px]">
      <div className="flex justify-between items-center mx-3 my-4 gap-3 flex-wrap">
        <p className="text-gray-800 text-[18px] font-semibold">
          Survey Count: {filtered.length}
        </p>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={handleSearch}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-100"
          />
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-5 py-2 text-base font-semibold rounded-md bg-black text-white hover:bg-gray-800"
          >
            + Add Survey
          </button>
        </div>
      </div>

      {/* Survey Table */}
      <div className="p-6 bg-white rounded-xl shadow-sm overflow-x-auto">
        <h1 className="text-3xl font-bold mb-5">Surveys</h1>
        <table className="w-full text-base text-left border-t border-gray-200">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="p-4 font-semibold">Title</th>
              <th className="p-4 font-semibold">Description</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Points</th>
              <th className="p-4 font-semibold">Date</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginated.map((survey) => (
              <tr
                key={survey.id}
                onClick={() => router.push(`/dashboard/survey/${survey.id}`)}
                className="hover:bg-gray-50 cursor-pointer"
              >
                <td className="p-4">{survey.title}</td>
                <td className="p-4 max-w-xs truncate">{survey.description}</td>
                <td className="p-4">
                  <span
                    className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
                      survey.status === "VALID"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {survey.status}
                  </span>
                </td>
                <td className="p-4">{survey.point ?? "—"}</td>
                <td className="p-4">{formatDate(survey.createdAt)}</td>
                <td className="p-4 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingSurveyId(survey.id);
                    }}
                    className="hover:opacity-80 inline-flex items-center gap-1 text-sm"
                  >
                    <img
                      className="w-[16px] h-[16px]"
                      src="/icon/more.png"
                      alt="Edit"
                    />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6 text-base text-gray-600 mx-3">
        <span className="text-[12px] font-semibold">
          Showing {(currentPage - 1) * pageSize + 1}–
          {Math.min(currentPage * pageSize, filtered.length)} of{" "}
          {filtered.length} surveys
        </span>
        <div className="flex items-center justify-between w-[100px]">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className={`${
              currentPage === 1
                ? "text-gray-400 cursor-not-allowed"
                : "text-blue-600 hover:underline"
            }`}
          >
            ‹ Prev
          </button>
          <button
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            className={`${
              currentPage === totalPages || totalPages === 0
                ? "text-gray-400 cursor-not-allowed"
                : "text-blue-600 hover:underline"
            }`}
          >
            Next ›
          </button>
        </div>
      </div>

      {/* Modals */}
      {showCreateModal && (
        <CreateSurveyModal onClose={() => setShowCreateModal(false)} />
      )}
      {editingSurveyId && (
        <EditSurveyModal
          survey={surveys.find((s) => s.id === editingSurveyId)!}
          onClose={() => setEditingSurveyId(null)}
          onUpdated={() => {}}
        />
      )}
    </div>
  );
};

export default Survey;

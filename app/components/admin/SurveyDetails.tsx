"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { MenuBar } from "./AdminNavbar";

type QuestionType = {
  id: string;
  text: string;
  type: "text-input" | "single-choice" | "multiple-choice" | "range-choice";
  options?: string[];
};

const dummyQuestions: QuestionType[] = [
  {
    id: "1",
    text: "How satisfied are you with our service?",
    type: "single-choice",
    options: ["Very satisfied", "Satisfied", "Neutral", "Unsatisfied"],
  },
  {
    id: "2",
    text: "What features do you like?",
    type: "multiple-choice",
    options: ["Feature A", "Feature B", "Feature C"],
  },
];

const SurveyDetails: React.FC = () => {
  const { id: surveyId } = useParams();
  const [questions, setQuestions] = useState<QuestionType[]>([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const pageSize = 5;

  useEffect(() => {
    // Simulate fetching questions for survey
    setQuestions(dummyQuestions);
  }, [surveyId]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) =>
      q.text.toLowerCase().includes(search.toLowerCase())
    );
  }, [questions, search]);

  const totalPages = Math.ceil(filteredQuestions.length / pageSize);
  const paginatedQuestions = filteredQuestions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="max-w-[1980px] m-auto sm:ml-[70px]">
      <div className="flex justify-between my-4 mx-3 items-center">
        <p className="text-gray-800 text-xl font-semibold">
          Total questions: {questions.length}
        </p>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="bg-black text-white hover:bg-gray-800 px-4 py-2 rounded"
        >
          Add Question
        </button>
      </div>

      {/* Questions Table */}
      <div className="overflow-x-auto bg-white p-6 mx-3 rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold mb-5">Questions</h1>
        <table className="w-full text-base text-left border-t border-gray-200 min-w-[800px]">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="p-4 font-semibold">Question Text</th>
              <th className="p-4 font-semibold">Type</th>
              <th className="p-4 font-semibold">Options</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginatedQuestions.map((question) => (
              <tr key={question.id}>
                <td className="p-4">{question.text}</td>
                <td className="p-4 capitalize">{question.type}</td>
                <td className="p-4">
                  {question.options?.length ? question.options.join(", ") : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
          <span>
            Showing {(currentPage - 1) * pageSize + 1}–
            {Math.min(currentPage * pageSize, questions.length)} of{" "}
            {questions.length} questions
          </span>
          <div className="flex items-center gap-4">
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
      </div>
    </div>
  );
};

export default SurveyDetails;

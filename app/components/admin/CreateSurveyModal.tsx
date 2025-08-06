"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface CreateSurveyModalProps {
  onClose: () => void;
}

interface FormData {
  title: string;
  description: string;
  status: "VALID" | "PENDING";
  expiresAt: string;
  minMinutes: number;
  maxMinutes: number;
  point: number;
}

const CreateSurveyModal: React.FC<CreateSurveyModalProps> = ({ onClose }) => {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    status: "VALID",
    expiresAt: "",
    minMinutes: 1,
    maxMinutes: 3,
    point: 1,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "minMinutes" || name === "maxMinutes" || name === "point"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.expiresAt) {
      toast.error("All fields are required.", { position: "top-center" });
      return;
    }

    if (formData.point <= 0) {
      toast.error("Point value must be greater than 0.", {
        position: "top-center",
      });
      return;
    }

    setLoading(true);
    try {
      // Dummy API call simulation
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success("Survey created successfully!", {
        position: "top-center",
      });
      onClose();
    } catch {
      toast.error("Failed to create survey. Please try again.", {
        position: "top-center",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white mx-3 max-w-2xl w-full rounded-lg shadow-lg p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl"
        >
          <img className="w-[25px]" src="/icon/close.png" alt="Close" />
        </button>

        <h1 className="text-2xl font-bold mb-4 text-center">Create a Survey</h1>
        <ToastContainer />

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block font-semibold">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block font-semibold">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              rows={4}
              required
            ></textarea>
          </div>

          <div>
            <label htmlFor="status" className="block font-semibold">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            >
              <option value="VALID">VALID</option>
              <option value="PENDING">NOT VALID</option>
            </select>
          </div>

          <div>
            <label htmlFor="expiresAt" className="block font-semibold">
              Expiration Date & Time
            </label>
            <input
              type="datetime-local"
              name="expiresAt"
              value={formData.expiresAt}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label htmlFor="minMinutes" className="block font-semibold">
                Min Minutes
              </label>
              <input
                type="number"
                name="minMinutes"
                value={formData.minMinutes}
                onChange={handleChange}
                min={1}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="flex-1">
              <label htmlFor="maxMinutes" className="block font-semibold">
                Max Minutes
              </label>
              <input
                type="number"
                name="maxMinutes"
                value={formData.maxMinutes}
                onChange={handleChange}
                min={1}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>

          <div>
            <label htmlFor="point" className="block font-semibold">
              Points
            </label>
            <input
              type="number"
              name="point"
              value={formData.point}
              onChange={handleChange}
              min={1}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-black text-white hover:bg-gray-800 font-semibold rounded-md"
          >
            {loading ? "Creating..." : "Create Survey"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateSurveyModal;

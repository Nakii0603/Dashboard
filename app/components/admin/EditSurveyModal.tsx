import { useEffect, useState, ChangeEvent, FormEvent } from "react";

interface Survey {
  id: number | string;
  title?: string;
  description?: string;
  point?: number;
  status?: "VALID" | "INVALID";
}

interface EditSurveyModalProps {
  survey: Survey | null;
  onClose: () => void;
  onUpdated: () => void;
}

const EditSurveyModal: React.FC<EditSurveyModalProps> = ({
  survey,
  onClose,
  onUpdated,
}) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    point: "",
    status: "VALID" as "VALID" | "INVALID",
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (survey) {
      setForm({
        title: survey.title || "",
        description: survey.description || "",
        point: survey.point?.toString() ?? "",
        status: survey.status || "VALID",
      });
    }
  }, [survey]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onUpdated();
      onClose();
    } catch {
      setErrorMsg("❌ Failed to update survey.");
    } finally {
      setLoading(false);
    }
  };

  if (!survey) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[500px] max-w-[90%]">
        <h2 className="text-xl font-semibold mb-4">✏️ Edit Survey</h2>
        {errorMsg && <p className="text-red-500 text-sm mb-3">{errorMsg}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Survey Title"
            className="w-full border p-2 rounded"
            required
          />
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="number"
            name="point"
            value={form.point}
            onChange={handleChange}
            placeholder="Points"
            className="w-full border p-2 rounded"
            required
          />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="VALID">VALID</option>
            <option value="INVALID">INVALID</option>
          </select>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
            >
              {loading ? "Updating..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSurveyModal;

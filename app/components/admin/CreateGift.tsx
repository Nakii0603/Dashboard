"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type GiftType = "POINT" | "SPIN";

interface CreateGiftModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormDataType {
  name: string;
  probability: number;
  limit: number;
  text: string;
  type: GiftType;
  point: string;
  isCoupon: boolean;
  expiresAt: string;
}

interface SelectedFilesType {
  image1: File | null;
  image2: File | null;
}

const CreateGiftModal: React.FC<CreateGiftModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    probability: 0,
    limit: 1,
    text: "",
    type: "POINT",
    point: "",
    isCoupon: false,
    expiresAt: "",
  });

  const [selectedFiles, setSelectedFiles] = useState<SelectedFilesType>({
    image1: null,
    image2: null,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;
    const newValue = type === "checkbox" ? checked : value;

    setFormData((prev) => {
      if (name === "type") {
        return {
          ...prev,
          type: newValue as GiftType,
          probability: newValue === "SPIN" ? 1 : 0,
          point: newValue === "POINT" ? prev.point : "",
          isCoupon: newValue === "POINT" ? prev.isCoupon : false,
        };
      }
      return { ...prev, [name]: newValue };
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.text || !formData.expiresAt) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (
      formData.type === "POINT" &&
      (!formData.point || Number(formData.point) <= 0)
    ) {
      toast.error("Points must be greater than 0.");
      return;
    }

    if (
      formData.type === "SPIN" &&
      (!formData.probability || Number(formData.probability) <= 0)
    ) {
      toast.error("Probability must be greater than 0.");
      return;
    }

    if (!selectedFiles.image1 || !selectedFiles.image2) {
      toast.error("Please select both images.");
      return;
    }

    setLoading(true);

    // Dummy save logic
    setTimeout(() => {
      toast.success("Gift created successfully!", { autoClose: 1500 });
      setFormData({
        name: "",
        probability: 0,
        limit: 1,
        text: "",
        type: "POINT",
        point: "",
        isCoupon: false,
        expiresAt: "",
      });
      setSelectedFiles({ image1: null, image2: null });
      setLoading(false);
      onClose();
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-3">
      <div className="bg-white rounded-lg w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-2xl font-bold text-gray-600"
        >
          ×
        </button>

        <ToastContainer />
        <h1 className="text-2xl font-semibold mb-4 text-center">Create Gift</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded"
            >
              <option value="SPIN">SPIN</option>
              <option value="POINT">POINT</option>
            </select>
          </div>

          <div>
            <label className="block mb-1">Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1">Description</label>
            <textarea
              name="text"
              value={formData.text}
              onChange={handleChange}
              rows={3}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1">Expires At</label>
            <input
              type="datetime-local"
              name="expiresAt"
              value={formData.expiresAt}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>

          {formData.type === "POINT" && (
            <>
              <div>
                <label className="block mb-1">Points</label>
                <input
                  type="number"
                  name="point"
                  value={formData.point}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isCoupon"
                  checked={formData.isCoupon}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label>Is Coupon?</label>
              </div>
            </>
          )}

          {formData.type === "SPIN" && (
            <div>
              <label className="block mb-1">Probability</label>
              <input
                type="number"
                name="probability"
                value={formData.probability}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
          )}

          {/* Image Inputs */}
          {(["image1", "image2"] as const).map((img) => (
            <div key={img}>
              <label className="block mb-1">
                {img.replace("image", "Image ")}
              </label>
              <input
                type="file"
                id={img}
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  setSelectedFiles((prev) => ({ ...prev, [img]: file }));
                }}
              />
              <label
                htmlFor={img}
                className={`block cursor-pointer w-full p-2 text-center rounded ${
                  selectedFiles[img]
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-black"
                }`}
              >
                {selectedFiles[img]?.name ||
                  `Select ${img.replace("image", "Image ")}`}
              </label>
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateGiftModal;

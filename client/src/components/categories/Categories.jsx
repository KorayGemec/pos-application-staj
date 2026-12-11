import { useState } from "react";
import { PlusOutlined, EditOutlined } from "@ant-design/icons";
import { Add } from "./Add";
import { Edit } from "./Edit";
import "./style.css";

export const Categories = ({
  categories,
  setCategories,
  categoryTitle,
  setCategoryTitle,
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <ul className="flex gap-4 md:flex-col text-lg">
      <li
        className={`category-item cursor-pointer p-4 rounded-md text-white transition-all text-center min-w-120px ${
          categoryTitle === "Tümü" ? "bg-pink-700!" : "bg-green-700"
        }`}
        onClick={() => setCategoryTitle("Tümü")}
      >
        <span>Tümü</span>
      </li>
      {Array.isArray(categories) &&
        categories
          .filter((item) => item.title?.toLowerCase() !== "tümü")
          .map((item) => (
            <li
              className={`category-item cursor-pointer p-4 rounded-md text-white transition-all text-center min-w-120px ${
                categoryTitle === item.title ? "bg-pink-700!" : "bg-green-700!"
              }`}
              key={item._id}
              onClick={() => setCategoryTitle(item.title)}
            >
              <span>{item.title}</span>
            </li>
          ))}
      <li
        className="category-item bg-purple-800! hover:opacity-90 cursor-pointer p-4 rounded-md text-white transition-all flex items-center justify-center min-w-120px"
        onClick={() => setIsAddModalOpen(true)}
      >
        <PlusOutlined className="text-xl" />
      </li>
      <li
        className="category-item bg-orange-800! hover:opacity-90 cursor-pointer p-4 rounded-md text-white transition-all flex items-center justify-center min-w-120px"
        onClick={() => setIsEditModalOpen(true)}
      >
        <EditOutlined className="text-xl" />
      </li>
      <Add
        isAddModalOpen={isAddModalOpen}
        setIsAddModalOpen={setIsAddModalOpen}
        categories={categories}
        setCategories={setCategories}
      />
      <Edit
        isEditModalOpen={isEditModalOpen}
        setIsEditModalOpen={setIsEditModalOpen}
        categories={categories}
        setCategories={setCategories}
      />
    </ul>
  );
};

export default Categories;

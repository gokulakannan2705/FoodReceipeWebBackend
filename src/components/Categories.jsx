import React from "react";
import {
  Utensils,
  Coffee,
  IceCream,
  Leaf,
  Pizza,
  Snowflake,
  Fish,
  Soup,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const categories = [
  { id: 1, icon: <Utensils size={28} />, title: "Main Dishes", recipes: 180 },
  { id: 2, icon: <Coffee size={28} />, title: "Breakfast", recipes: 95 },
  { id: 3, icon: <IceCream size={28} />, title: "Desserts", recipes: 120 },
  { id: 4, icon: <Leaf size={28} />, title: "Salads", recipes: 75 },
  { id: 5, icon: <Pizza size={28} />, title: "Pizza & Pasta", recipes: 85 },
  { id: 6, icon: <Snowflake size={28} />, title: "Frozen Treats", recipes: 45 },
  { id: 7, icon: <Fish size={28} />, title: "Seafood", recipes: 60 },
  { id: 8, icon: <Soup size={28} />, title: "Soups", recipes: 55 },
];

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (title) => {
    const formatted = title.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-");
    navigate(`/dishes/${formatted}`);
  };

  return (
    <div className="pb-10 px-10">
      <div className="text-center mb-10">
        <h1 className="text-[42px] font-bold text-gray-900">Explore Categories</h1>
        <p className="text-gray-600 mt-2">
          Find exactly what you're craving with our organized recipe categories.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => handleCategoryClick(cat.title)}
            className="flex flex-col items-center bg-white rounded-xl shadow border border-gray-100 py-8 hover:shadow-md hover:cursor-pointer transition-all duration-300"
          >
            <div className="bg-orange-500 text-white p-4 rounded-xl mb-4">
              {cat.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{cat.title}</h3>
            <p className="text-sm text-gray-500">{cat.recipes} recipes</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;

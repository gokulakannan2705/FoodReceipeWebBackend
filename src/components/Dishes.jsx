import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Users, Star } from "lucide-react";
import { mainDishesData } from "../data/card";

const Dishes = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 capitalize text-gray-800">
        Main Dishes
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {mainDishesData.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={recipe.image || "https://via.placeholder.com/400x250"}
                alt={recipe.title}
                className="w-full h-56 object-cover"
              />
              <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                {recipe.level}
              </span>
            </div>

            {/* Text Info */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">
                {recipe.title}
              </h3>
              <p className="text-gray-600 text-sm mt-1 h-10">{recipe.desc}</p>

              {/* Meta Info */}
              <div className="flex items-center justify-between text-gray-500 text-sm mt-4">
                <div className="flex items-center gap-1">
                  <Clock size={15} /> {recipe.time}
                </div>
                <div className="flex items-center gap-1">
                  <Users size={15} /> {recipe.people}
                </div>
                <div className="flex items-center gap-1 text-orange-500 font-medium">
                  <Star size={15} fill="currentColor" /> {recipe.rating}
                </div>
              </div>

              {/* View Recipe Button */}
              <button
                onClick={() => navigate(`/recipe/${recipe.id}`)}
                className="w-full bg-orange-500 text-white text-sm font-medium py-2 rounded-lg mt-5 hover:bg-orange-600 transition"
              >
                View Recipe
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dishes;

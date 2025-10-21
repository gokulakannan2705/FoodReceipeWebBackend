import React from "react";
import { useParams } from "react-router-dom";
import { Clock, Users, Star } from "lucide-react";
import { mainDishesData } from "../data/card"; // import data file

const Dishes = () => {
  const { category } = useParams();

  // for now only main dishes
  const recipes = mainDishesData;

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 capitalize text-gray-800">
        {category?.replace("-", " ") || "Main Dishes"}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            {/* image section */}
            <div className="relative">
              <img
                src={recipe.image || "https://via.placeholder.com/400x250"} // fallback image
                alt={recipe.title}
                className="w-full h-56 object-cover"
              />
              <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                {recipe.level}
              </span>
              <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm group hover:bg-red-500 transition">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-600 group-hover:text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
                  />
                </svg>
              </button>
            </div>

            {/* text info */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">{recipe.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{recipe.desc}</p>

              {/* meta info */}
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

              <button className="w-full bg-orange-500 text-white text-sm font-medium py-2 rounded-lg mt-5 hover:bg-orange-600 transition">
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

import React from "react";
import { Clock, Users, Star } from "lucide-react";
import { assets } from "../assets/asset";

const recipes = [
  {
    id: 1,
    title: "Creamy Tuscan Pasta",
    desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. animi debitis fugit nam voluptates.",
    time: "25 min",
    people: "4 people",
    rating: 4.8,
    level: "Easy",
    image: assets.img3,
  },
  {
    id: 2,
    title: "Rainbow Garden Salad",
    desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. animi debitis fugit nam voluptates.",
    time: "15 min",
    people: "2 people",
    rating: 4.9,
    level: "Easy",
    image: assets.img2,
  },
  {
    id: 3,
    title: "Ramen Noodle Bowl",
    desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. animi debitis fugit nam voluptates.",
    time: "45 min",
    people: "4 people",
    rating: 4.7,
    level: "Medium",
    image: assets.img4,
  },
];

const Features = () => {
  return (
    <div className="py-16 px-20">
      <div className="text-center mb-10">
        <h1 className="text-[42px] font-bold text-gray-900">Featured Recipes</h1>
        <p className="text-gray-600 mt-2">
          Hand-picked recipes that our community loves most. Perfect for any occasion.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden"
          >
            <div className="relative">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-62 object-cover"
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

            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">{recipe.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{recipe.desc}</p>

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

export default Features;

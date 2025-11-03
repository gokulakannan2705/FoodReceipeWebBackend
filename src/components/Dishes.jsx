import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Clock, Users, Star } from "lucide-react";
import axios from "axios";

const Dishes = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Fetch from backend
    const fetchRecipes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/recipes");
        setRecipes(res.data);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      }
    };

    fetchRecipes();
  }, []);

  const formattedTitle = category
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const filteredRecipes = recipes.filter(
    (recipe) => recipe.category.toLowerCase() === formattedTitle.toLowerCase()
  );

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 capitalize text-gray-800">
        {formattedTitle}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe._id}
            className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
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

            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">
                {recipe.title}
              </h3>
              <p className="text-gray-600 text-sm mt-1 h-10">{recipe.desc}</p>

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

              <button
                onClick={() => navigate(`/recipe/${recipe._id}`)}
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

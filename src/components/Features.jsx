import React, { useState, useEffect } from "react";
import axios from "axios";
import { Clock, Users, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Features = () => {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/recipes");
        console.log("Recipes:", res.data); // ← check console
        setRecipes(res.data);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      }
    };
    fetchRecipes();
  }, []);


  const handleViewRecipe = (id) => {
    navigate(`/recipe/${id}`);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const hasMore = visibleCount < recipes.length;

  return (
    <div className="py-16 px-20">
      <div className="text-center mb-7">
        <h1 className="text-[42px] font-bold text-gray-900">Featured Recipes</h1>
        <p className="text-gray-600 mt-2">
          Hand-picked recipes that our community loves most. Perfect for any occasion.
        </p>
      </div>

      {/* Render recipes dynamically */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {recipes.slice(0, visibleCount).map((recipe) => (
          <div
            key={recipe._id}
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
            </div>

            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">{recipe.title}</h3>
              <p className="text-gray-600 text-sm mt-1 h-12">{recipe.desc}</p>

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
                onClick={() => handleViewRecipe(recipe._id)}
                className="w-full bg-orange-500 text-white text-sm font-medium py-2 rounded-lg mt-5 hover:bg-orange-600 transition"
              >
                View Recipe
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {hasMore && (
        <div className="text-center mt-8">
          <button
            onClick={handleLoadMore}
            className="px-6 py-2 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition"
          >
            More Recipes
          </button>
        </div>
      )}
    </div>
  );
};

export default Features;

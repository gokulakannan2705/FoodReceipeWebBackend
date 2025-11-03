import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ViewRecipe = () => {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/recipes/${id}`);
                setRecipe(res.data);
            } catch (error) {
                console.error("Error fetching recipe:", error);
            }
        };
        fetchRecipe();
    }, [id]);


    if (!recipe) return <p className="text-gray-500 text-center mt-10">Loading...</p>;

    return (
        <div className="max-w-5xl mx-auto mt-10 p-8 bg-white rounded-2xl shadow-lg border border-gray-100 relative mb-10">
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1 lg:pr-64">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">{recipe.title}</h1>
                    <p className="text-gray-600 mb-6 text-lg">{recipe.desc}</p>

                    {recipe.bestServedWith && (
                        <div className="mb-6">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Best Served With</h2>
                            <p className="text-gray-700">{recipe.bestServedWith}</p>
                        </div>
                    )}

                    <div className="mb-6">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Ingredients</h2>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                            {recipe.ingredients.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Instructions</h2>
                        <ul className="list-decimal list-inside text-gray-700 space-y-1">
                            {recipe.instructions.map((step, idx) => (
                                <li key={idx}>{step}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                {recipe.image && (
                    <div className="lg:absolute lg:top-8 lg:right-8 w-full lg:w-64 flex-shrink-0">
                        <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="rounded-xl object-center w-full lg:h-64"
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewRecipe;

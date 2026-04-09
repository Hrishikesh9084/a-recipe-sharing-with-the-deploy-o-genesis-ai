"use client";

import { useEffect, useState } from 'react';
import { Recipe } from '@/lib/types';
import Spinner from '@/components/Spinner';
import { Clock, Users, ChefHat } from 'lucide-react';
import StarRating from '@/components/StarRating';

export default function RecipePage({ params }: { params: { id: string } }) {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [ratingMessage, setRatingMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!params.id) return;

    const fetchRecipe = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/recipes/${params.id}`);
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Recipe not found.');
          }
          throw new Error('Failed to fetch recipe');
        }
        const data = await response.json();
        setRecipe(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [params.id]);

  const handleRatingSubmit = async (rating: number) => {
    setRatingMessage(null);
    try {
      const response = await fetch(`/api/recipes/${params.id}/rate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rating }),
      });
      if (!response.ok) {
        throw new Error('Failed to submit rating.');
      }
      const updatedRecipe = await response.json();
      setRecipe(updatedRecipe);
      setRatingMessage('Thank you for your rating!');
    } catch (err: any) {
      setRatingMessage(err.message);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-96"><Spinner /></div>;
  }

  if (error) {
    return <p className="text-center text-red-500 text-xl">Error: {error}</p>;
  }

  if (!recipe) {
    return <p className="text-center text-slate-500">Recipe not found.</p>;
  }

  const averageRating = recipe.ratings.length > 0 
    ? (recipe.ratings.reduce((a, b) => a + b, 0) / recipe.ratings.length).toFixed(1)
    : 'No ratings yet';

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h1 className="text-4xl font-extrabold mb-4 text-slate-800">{recipe.title}</h1>
      <p className="text-lg text-slate-600 mb-6">{recipe.description}</p>

      <div className="flex items-center space-x-2 text-slate-500 mb-6">
        <StarRating rating={parseFloat(averageRating.toString())} totalRatings={recipe.ratings.length} />
      </div>

      <div className="flex flex-wrap gap-6 mb-8 text-center">
          <div className="flex items-center space-x-2"><Clock size={20} /><p><strong>Prep:</strong> {recipe.prepTime}</p></div>
          <div className="flex items-center space-x-2"><ChefHat size={20} /><p><strong>Cook:</strong> {recipe.cookTime}</p></div>
          <div className="flex items-center space-x-2"><Users size={20} /><p><strong>Servings:</strong> {recipe.servings}</p></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold mb-4 border-b-2 border-orange-400 pb-2">Ingredients</h2>
          <ul className="list-disc list-inside space-y-2">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4 border-b-2 border-orange-400 pb-2">Instructions</h2>
          <ol className="list-decimal list-inside space-y-4">
            {recipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t">
        <h3 className="text-xl font-bold text-center mb-4">Rate this recipe!</h3>
        <StarRating onRate={handleRatingSubmit} interactive={true} />
        {ratingMessage && <p className="text-center mt-4 text-green-600">{ratingMessage}</p>}
      </div>
    </div>
  );
}

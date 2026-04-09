import Link from 'next/link';
import { Recipe } from '@/lib/types';
import { Star } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const averageRating = recipe.ratings.length > 0 
    ? (recipe.ratings.reduce((a, b) => a + b, 0) / recipe.ratings.length).toFixed(1)
    : 'N/A';

  return (
    <Link href={`/recipes/${recipe.id}`} className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2 truncate">{recipe.title}</h2>
        <p className="text-slate-600 mb-4 h-20 overflow-hidden text-ellipsis">{recipe.description}</p>
        <div className="flex justify-between items-center text-sm text-slate-500">
          <span>{recipe.cookTime}</span>
          <div className="flex items-center space-x-1">
            <Star className="text-yellow-400" size={16} fill="currentColor" />
            <span>{averageRating} ({recipe.ratings.length})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

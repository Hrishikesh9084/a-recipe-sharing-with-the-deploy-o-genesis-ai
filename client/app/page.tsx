"use client";

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Recipe } from '@/lib/types';
import RecipeCard from '@/components/RecipeCard';
import SearchBar from '@/components/SearchBar';
import Spinner from '@/components/Spinner';

export default function HomePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/recipes?q=${encodeURIComponent(query)}`);
        if (!response.ok) {
          throw new Error('Failed to fetch recipes');
        }
        const data = await response.json();
        setRecipes(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [query]);

  const handleSearch = (searchTerm: string) => {
    router.push(`/?q=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-center mb-2">Discover Delicious Recipes</h1>
        <p className="text-lg text-slate-600 text-center mb-6">Find your next favorite meal.</p>
        <SearchBar onSearch={handleSearch} initialValue={query} />
      </div>

      {loading && (
        <div className="flex justify-center items-center h-64">
          <Spinner />
        </div>
      )}

      {error && <p className="text-center text-red-500">Error: {error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.length > 0 ? (
            recipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)
          ) : (
            <p className="text-center col-span-full text-slate-500">No recipes found. Try a different search!</p>
          )}
        </div>
      )}
    </div>
  );
}

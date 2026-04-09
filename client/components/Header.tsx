import Link from 'next/link';
import { ChefHat } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-orange-500 hover:text-orange-600 transition-colors">
          <ChefHat size={28} />
          <span>Genesis Recipes</span>
        </Link>
        <nav>
          {/* Add navigation links here if needed */}
        </nav>
      </div>
    </header>
  );
}

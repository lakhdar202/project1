import { useState } from 'react';
import { cn } from '../lib/utils'; // Assuming cn utility is created

const CATEGORIES = [
    { id: 'all', name: 'Tous', emoji: '🍽️' },
    { id: 'burgers', name: 'Burgers', emoji: '🍔' },
    { id: 'tacos', name: 'Tacos', emoji: '🌮' },
    { id: 'pizzas', name: 'Pizzas', emoji: '🍕' },
    { id: 'drinks', name: 'Boissons', emoji: '🥤' },
    { id: 'desserts', name: 'Desserts', emoji: '🍰' },
    { id: 'sides', name: 'Accompagnements', emoji: '🍟' },
];

export function CategoryNav() {
    const [activeCategory, setActiveCategory] = useState('all');

    return (
        <div className="sticky top-[60px] z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 py-2">
            <div className="container mx-auto px-4">
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap active:scale-95",
                                activeCategory === cat.id
                                    ? "bg-black text-white shadow-md hover:bg-gray-800"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            )}
                        >
                            <span>{cat.emoji}</span>
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

import { Plus } from 'lucide-react';

interface ProductCardProps {
    dish: {
        id: string;
        name: string;
        price: string;
        category: string;
        image?: string;
    };
    onAdd: () => void;
}

export function ProductCard({ dish, onAdd }: ProductCardProps) {
    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-4 border border-gray-100 group flex flex-col h-full transform hover:-translate-y-1">
            <div className="relative aspect-[4/3] bg-gray-50 rounded-xl mb-4 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                <div className="transform group-hover:rotate-6 transition-transform duration-500 w-full h-full flex items-center justify-center">
                    {dish.image?.startsWith('/') || dish.image?.startsWith('http') ? (
                        <img
                            src={dish.image}
                            alt={dish.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://placehold.co/400?text=' + encodeURIComponent(dish.name);
                            }}
                        />
                    ) : (
                        <span className="text-6xl">{dish.image || '🍽️'}</span>
                    )}
                </div>
            </div>

            <div className="flex justify-between items-start mb-2">
                <div className="flex-1 mr-2">
                    <h3 className="font-bold text-lg text-gray-800 leading-tight mb-1">{dish.name}</h3>
                    <p className="text-sm text-gray-500 font-medium">{dish.category}</p>
                </div>
                <span className="font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-full text-sm whitespace-nowrap">
                    {dish.price}
                </span>
            </div>

            <div className="mt-auto pt-2">
                <button
                    onClick={onAdd}
                    className="w-full bg-black text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-95 transition-all hover:bg-gray-800 shadow-md hover:shadow-lg"
                >
                    <Plus className="w-5 h-5" />
                    Ajouter
                </button>
            </div>
        </div>
    );
}

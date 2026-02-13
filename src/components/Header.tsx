
import { ShoppingBasket, Menu, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartStore } from '../store/cartStore';

import { CartDrawer } from './CartDrawer';

export function Header() {
    const items = useCartStore((state) => state.items);
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
                }`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-black/5 rounded-full transition-colors md:hidden">
                        <Menu className="w-6 h-6 text-gray-800" />
                    </button>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                        ViteFait
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-black/5 rounded-full transition-colors hidden sm:block">
                        <User className="w-6 h-6 text-gray-700" />
                    </button>
                    <div className="relative">
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="p-2 bg-orange-100/50 hover:bg-orange-100 text-orange-600 rounded-full transition-colors"
                        >
                            <ShoppingBasket className="w-6 h-6" />
                        </button>
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                                {itemCount}
                            </span>
                        )}
                    </div>
                </div>
            </div>
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </header>
    );
}

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Plus, ChefHat, Check, ArrowRight, Trash2, Smartphone, Monitor, FileText } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// --- Types ---
interface Dish {
    id: string;
    name: string;
    price: number; // in cents
    category: 'burger' | 'tacos' | 'drink';
    description: string;
    image: string; // Emoji for simplicity in this proto, or simulated URL
}

interface CartItem {
    cartId: string;
    dish: Dish;
    quantity: number;
    options: string[];
    totalPrice: number;
}

// --- Mock Data ---
const MOCK_DISHES: Dish[] = [
    { id: '1', name: 'Le Banger', price: 850, category: 'burger', description: 'Steak smashé 150g, Double Cheddar Maturé, Pickles, Sauce Secret', image: '🍔' },
    { id: '2', name: 'Le Monster', price: 1250, category: 'burger', description: 'Triple Steak, Bacon, Œuf, Oignons Caramélisés', image: '🥩' },
    { id: '3', name: 'Tacos M', price: 750, category: 'tacos', description: '1 Viande au choix, Sauce Fromagère Maison, Frites', image: '🌮' },
    { id: '4', name: 'Tacos XXL', price: 1400, category: 'tacos', description: '3 Viandes, Double Dose Fromagère, Supplément Chèvre', image: '🌯' },
    { id: '5', name: 'Ice Tea Pêche', price: 250, category: 'drink', description: '33cl', image: '🍑' },
    { id: '6', name: 'Dr. Pepper', price: 300, category: 'drink', description: '33cl', image: '🥤' },
];

type Variant = 'brutalist' | 'soft' | 'dashboard';

// --- Components ---

export default function ViteFaitShowcase() {
    const [variant, setVariant] = useState<Variant>('soft');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [category, setCategory] = useState<string>('all');
    const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false); // For Soft UI mobile drawer

    // --- Logic ---

    const addToCart = (dish: Dish, options: string[] = []) => {
        const newItem: CartItem = {
            cartId: Math.random().toString(36).substr(2, 9),
            dish,
            quantity: 1,
            options,
            totalPrice: dish.price, // basic price for now
        };

        setCart(prev => [...prev, newItem]);

        // Feedback Vibration
        if (navigator.vibrate) navigator.vibrate(50);

        // Auto open cart for dashboard or give feedback
        if (variant === 'soft') setIsCartOpen(true);
    };

    const removeFromCart = (cartId: string) => {
        setCart(prev => prev.filter(item => item.cartId !== cartId));
    };

    const cartTotal = useMemo(() => {
        return cart.reduce((acc, item) => acc + item.totalPrice, 0);
    }, [cart]);

    const placeOrder = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setOrderSuccess(true);
            setCart([]);
            setTimeout(() => setOrderSuccess(false), 3000);
        }, 2000); // 2s simulated latency
    };

    const filteredDishes = category === 'all'
        ? MOCK_DISHES
        : MOCK_DISHES.filter(d => d.category === category);

    // --- Render Helpers ---

    const formatPrice = (cents: number) => (cents / 100).toFixed(2) + '€';

    // --- Variants Styles ---

    const getContainerStyle = () => {
        switch (variant) {
            case 'brutalist': return "bg-white text-black font-mono tracking-tighter";
            case 'soft': return "bg-gray-50 text-gray-800 font-sans";
            case 'dashboard': return "bg-slate-900 text-white font-sans antialiased";
        }
    };

    return (
        <div className={cn("min-h-screen w-full transition-colors duration-500", getContainerStyle())}>

            {/* --- Variant Switcher (Global) --- */}
            <div className="fixed top-4 right-4 z-50 flex gap-2 bg-black/10 backdrop-blur p-2 rounded-full">
                <button onClick={() => setVariant('brutalist')} title="Brutalist" className={cn("p-2 rounded-full transition", variant === 'brutalist' ? "bg-black text-white" : "hover:bg-white/50 text-black")}>
                    <FileText size={20} />
                </button>
                <button onClick={() => setVariant('soft')} title="Soft UI" className={cn("p-2 rounded-full transition", variant === 'soft' ? "bg-blue-500 text-white" : "hover:bg-white/50 text-black")}>
                    <Smartphone size={20} />
                </button>
                <button onClick={() => setVariant('dashboard')} title="Dashboard" className={cn("p-2 rounded-full transition", variant === 'dashboard' ? "bg-emerald-500 text-white" : "hover:bg-white/50 text-black")}>
                    <Monitor size={20} />
                </button>
            </div>

            {/* --- Layouts --- */}

            {variant === 'brutalist' && (
                <div className="p-4 max-w-4xl mx-auto border-x-4 border-black min-h-screen">
                    <header className="border-b-4 border-black pb-8 mb-8">
                        <h1 className="text-8xl font-black uppercase leading-[0.8]">Vite<br />Fait.</h1>
                        <p className="mt-4 text-xl font-bold uppercase border-2 border-black inline-block px-4 py-1 bg-yellow-400">
                            Commande Rapide v1.0
                        </p>
                    </header>

                    <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
                        {['all', 'burger', 'tacos', 'drink'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={cn(
                                    "px-8 py-4 border-4 border-black font-bold uppercase text-xl transition-transform active:translate-y-1",
                                    category === cat ? "bg-black text-white" : "bg-white hover:bg-gray-100"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            {filteredDishes.map(dish => (
                                <div key={dish.id} onClick={() => setSelectedDish(dish)} className="border-4 border-black p-4 hover:bg-yellow-400 cursor-pointer transition-colors group">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-3xl font-black uppercase text-3xl">{dish.name}</h3>
                                            <p className="font-bold mt-1 text-sm">{dish.description}</p>
                                        </div>
                                        <span className="text-4xl">{dish.image}</span>
                                    </div>
                                    <div className="mt-4 flex justify-between items-end">
                                        <span className="text-2xl font-bold bg-black text-white px-2">{formatPrice(dish.price)}</span>
                                        <span className="opacity-0 group-hover:opacity-100 font-bold uppercase underline">Ajouter +</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-4 border-black p-4 bg-gray-100 relative">
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white border-4 border-black px-4 py-1 font-black uppercase">TICKET CAISSE</div>
                            {cartTypeReceipt(cart, cartTotal, removeFromCart, placeOrder, isProcessing, orderSuccess)}
                        </div>
                    </div>
                </div>
            )}

            {variant === 'soft' && (
                <div className="pb-32 md:pb-0">
                    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-6 py-4 shadow-sm">
                        <div className="flex justify-between items-center">
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">ViteFait</h1>
                            <div className="relative">
                                <ShoppingBag onClick={() => setIsCartOpen(true)} className="text-gray-600 cursor-pointer" />
                                {cart.length > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                        {cart.length}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-4 mt-6 overflow-x-auto no-scrollbar pb-2">
                            {['all', 'burger', 'tacos', 'drink'].map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setCategory(cat)}
                                    className={cn(
                                        "px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                                        category === cat
                                            ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                                            : "bg-white text-gray-500 shadow-sm border border-gray-100"
                                    )}
                                >
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                </button>
                            ))}
                        </div>
                    </header>

                    <main className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredDishes.map(dish => (
                            <motion.div
                                layoutId={dish.id}
                                key={dish.id}
                                onClick={() => setSelectedDish(dish)}
                                whileTap={{ scale: 0.98 }}
                                className="bg-white rounded-3xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl transition-shadow cursor-pointer"
                            >
                                <div className="flex justify-center text-6xl mb-4 py-6 bg-orange-50 rounded-2xl">{dish.image}</div>
                                <h3 className="font-bold text-lg text-gray-800">{dish.name}</h3>
                                <p className="text-gray-400 text-sm mt-1 truncate">{dish.description}</p>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="font-bold text-lg">{formatPrice(dish.price)}</span>
                                    <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                                        <Plus size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </main>

                    <AnimatePresence>
                        {isCartOpen && (
                            <>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setIsCartOpen(false)}
                                    className="fixed inset-0 bg-black/20 z-40 backdrop-blur-sm"
                                />
                                <motion.div
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    exit={{ y: "100%" }}
                                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                    className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[2.5rem] z-50 p-6 shadow-2xl max-h-[85vh] overflow-auto"
                                >
                                    <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-2xl font-bold">Votre Panier</h2>
                                        <span className="text-gray-400">{cart.length} produits</span>
                                    </div>

                                    {cart.length === 0 ? (
                                        <div className="text-center py-12 text-gray-400">
                                            <ShoppingBag size={48} className="mx-auto mb-4 opacity-20" />
                                            <p>Votre panier est vide</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4 mb-4">
                                            {cart.map(item => (
                                                <div key={item.cartId} className="flex gap-4 items-center">
                                                    <div className="w-16 h-16 bg-orange-50 rounded-xl flex items-center justify-center text-2xl">
                                                        {item.dish.image}
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="font-bold text-gray-800">{item.dish.name}</h4>
                                                        <p className="text-sm text-gray-400">{formatPrice(item.totalPrice)}</p>
                                                    </div>
                                                    <button onClick={() => removeFromCart(item.cartId)} className="p-2 text-red-400 hover:bg-red-50 rounded-full">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {cart.length > 0 && (
                                        <div className="mt-8 border-t border-gray-100 pt-6">
                                            <div className="flex justify-between text-xl font-bold mb-6">
                                                <span>Total</span>
                                                <span>{formatPrice(cartTotal)}</span>
                                            </div>
                                            <button
                                                onClick={placeOrder}
                                                disabled={isProcessing}
                                                className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg flex justify-center items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                                            >
                                                {isProcessing ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : "Commander"}
                                            </button>
                                        </div>
                                    )}
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </div>
            )}

            {variant === 'dashboard' && (
                <div className="flex h-screen overflow-hidden">
                    {/* Sidebar */}
                    <div className="w-24 bg-slate-800 flex flex-col items-center py-8 gap-8 border-r border-slate-700">
                        <div className="p-3 bg-emerald-500 rounded-xl text-slate-900">
                            <ChefHat size={32} />
                        </div>
                        <nav className="flex flex-col gap-6 w-full">
                            {['all', 'burger', 'tacos', 'drink'].map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setCategory(cat)}
                                    className={cn(
                                        "w-full py-4 relative group flex justify-center",
                                        category === cat ? "text-emerald-400" : "text-slate-400 hover:text-white"
                                    )}
                                >
                                    <span className="capitalize text-xs font-bold writing-vertical-lr hidden">{cat}</span>
                                    {cat === 'all' && <ShoppingBag size={24} />}
                                    {cat === 'burger' && <span className="text-xl">🍔</span>}
                                    {cat === 'tacos' && <span className="text-xl">🌮</span>}
                                    {cat === 'drink' && <span className="text-xl">🥤</span>}

                                    {category === cat && (
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-emerald-500 rounded-r-md" />
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="flex-1 flex overflow-hidden">
                        {/* Main Content */}
                        <main className="flex-1 p-8 overflow-y-auto">
                            <div className="flex justify-between items-end mb-8">
                                <div>
                                    <h1 className="text-3xl font-bold text-white">Menu</h1>
                                    <p className="text-slate-400">Sélectionnez vos produits</p>
                                </div>
                                <div className="text-slate-400 font-mono text-sm">{new Date().toLocaleTimeString()}</div>
                            </div>

                            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {filteredDishes.map(dish => (
                                    <div
                                        key={dish.id}
                                        onClick={() => addToCart(dish)} // Quick Add for dashboard
                                        className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-4 rounded-xl cursor-pointer transition-all active:scale-95 flex flex-col gap-3 group"
                                    >
                                        <div className="flex justify-between items-start">
                                            <span className="text-4xl">{dish.image}</span>
                                            <span className="text-emerald-400 font-mono font-bold">{formatPrice(dish.price)}</span>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white group-hover:text-emerald-300 transition-colors">{dish.name}</h3>
                                            <p className="text-xs text-slate-400 line-clamp-2">{dish.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </main>

                        {/* Permanent Cart Panel */}
                        <aside className="w-96 bg-slate-900 border-l border-slate-800 flex flex-col">
                            <div className="p-6 border-b border-slate-800">
                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                    <ShoppingBag size={20} className="text-emerald-500" />
                                    Commande en cours
                                </h2>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                                {cart.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-slate-600">
                                        <p>En attente de produits...</p>
                                    </div>
                                ) : (
                                    cart.map(item => (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            key={item.cartId}
                                            className="bg-slate-800 p-3 rounded-lg flex items-center gap-3 border border-slate-700/50"
                                        >
                                            <div className="text-xl">{item.dish.image}</div>
                                            <div className="flex-1">
                                                <div className="text-white font-medium text-sm">{item.dish.name}</div>
                                                <div className="text-slate-400 text-xs">{formatPrice(item.totalPrice)}</div>
                                            </div>
                                            <button onClick={() => removeFromCart(item.cartId)} className="text-slate-500 hover:text-red-400">
                                                <X size={16} />
                                            </button>
                                        </motion.div>
                                    ))
                                )}
                            </div>

                            <div className="p-6 bg-slate-800/50 border-t border-slate-800">
                                <div className="flex justify-between text-slate-400 text-sm mb-2">
                                    <span>Sous-total</span>
                                    <span>{formatPrice(cartTotal)}</span>
                                </div>
                                <div className="flex justify-between text-white text-xl font-bold mb-6">
                                    <span>Total TTC</span>
                                    <span>{formatPrice(cartTotal)}</span>
                                </div>

                                <button
                                    onClick={placeOrder}
                                    disabled={cart.length === 0 || isProcessing}
                                    className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold rounded-lg transition-colors flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isProcessing ? "Validation..." : "ENVOYER EN CUISINE"}
                                    {!isProcessing && <ArrowRight size={20} />}
                                </button>
                            </div>
                        </aside>
                    </div>

                    {/* Order Success Overlay for Dashboard */}
                    <AnimatePresence>
                        {orderSuccess && (
                            <motion.div
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                className="absolute inset-0 z-50 bg-slate-900/90 backdrop-blur flex items-center justify-center"
                            >
                                <div className="bg-slate-800 p-8 rounded-2xl border border-emerald-500/30 text-center">
                                    <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-500">
                                        <Check size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Commande Envoyée !</h3>
                                    <p className="text-slate-400">Les équipes en cuisine sont sur le coup.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}

            {/* --- Specialized Modals/Overlays Common logic (if needed) --- */}
            {/* Customizer Mock for Soft/Brutalist if needed */}
            <AnimatePresence>
                {selectedDish && (variant === 'soft' || variant === 'brutalist') && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                            className={cn(
                                "max-w-md w-full overflow-hidden relative",
                                variant === 'brutalist' ? "bg-white border-4 border-black p-6" : "bg-white rounded-3xl p-6 shadow-2xl"
                            )}
                        >
                            <button
                                onClick={() => setSelectedDish(null)}
                                className={cn(
                                    "absolute top-4 right-4 p-2",
                                    variant === 'brutalist' ? "bg-black text-white hover:bg-yellow-400 hover:text-black" : "bg-gray-100 rounded-full"
                                )}
                            >
                                <X size={20} />
                            </button>

                            <div className="text-center mb-6">
                                <div className="text-6xl mb-4">{selectedDish.image}</div>
                                <h2 className={cn("text-2xl font-bold uppercase", variant === 'brutalist' ? "text-4xl" : "")}>{selectedDish.name}</h2>
                                <p className="text-gray-500 mt-2">{selectedDish.description}</p>
                            </div>

                            <div className="space-y-3 mb-8">
                                <h3 className="font-bold border-b pb-2">Suppléments (Demo)</h3>
                                {['Extra Fromage (+1€)', 'Bacon (+2€)', 'Sauce Magic (+0.5€)'].map((opt, i) => (
                                    <label key={i} className={cn("flex items-center gap-3 p-3 cursor-pointer", variant === 'brutalist' ? "border-2 border-black hover:bg-yellow-200" : "bg-gray-50 rounded-xl hover:bg-gray-100")}>
                                        <input type="checkbox" className={cn("w-5 h-5", variant === 'brutalist' ? "accent-black" : "accent-orange-500")} />
                                        <span>{opt}</span>
                                    </label>
                                ))}
                            </div>

                            <button
                                onClick={() => {
                                    addToCart(selectedDish);
                                    setSelectedDish(null);
                                }}
                                className={cn(
                                    "w-full py-4 font-bold text-lg transition-transform active:scale-95",
                                    variant === 'brutalist' ? "bg-black text-white hover:bg-yellow-400 hover:text-black border-4 border-transparent hover:border-black" : "bg-black text-white rounded-xl shadow-lg shadow-black/20"
                                )}
                            >
                                Ajouter au panier • {formatPrice(selectedDish.price)}
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toast for success in non-dashboard modes */}
            <AnimatePresence>
                {orderSuccess && variant !== 'dashboard' && (
                    <motion.div
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -100, opacity: 0 }}
                        className={cn(
                            "fixed top-20 left-1/2 -translate-x-1/2 z-[60] px-8 py-4 flex items-center gap-4",
                            variant === 'brutalist' ? "bg-black text-white border-4 border-yellow-400" : "bg-green-500 text-white rounded-full shadow-lg"
                        )}
                    >
                        <Check size={24} />
                        <span className="font-bold text-lg">Commande envoyée en cuisine !</span>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}

// --- Helpers for Brutalist ---
function cartTypeReceipt(cart: CartItem[], total: number, onRemove: (id: string) => void, onOrder: () => void, processing: boolean, success: boolean) {
    if (cart.length === 0) return <div className="text-center py-8 font-mono italic opacity-50">TICKET VIDE<br />...</div>;

    return (
        <div className="font-mono text-sm space-y-4">
            <div className="text-center border-b-2 border-black border-dashed pb-4 mb-4">
                <p>VITEFAIT SARL</p>
                <p>123 RUE DU BURGER</p>
                <p>{new Date().toLocaleString()}</p>
            </div>

            <div className="space-y-2">
                {cart.map(item => (
                    <div key={item.cartId} className="flex justify-between items-start group">
                        <div className="flex gap-2">
                            <button onClick={() => onRemove(item.cartId)} className="opacity-0 group-hover:opacity-100 hover:bg-black hover:text-white px-1">[x]</button>
                            <span>{item.quantity}x {item.dish.name.toUpperCase()}</span>
                        </div>
                        <span>{(item.totalPrice / 100).toFixed(2)}</span>
                    </div>
                ))}
            </div>

            <div className="border-t-2 border-black border-dashed pt-4 flex justify-between font-black text-xl">
                <span>TOTAL</span>
                <span>{(total / 100).toFixed(2)}€</span>
            </div>

            <button
                onClick={onOrder}
                disabled={processing}
                className="w-full block bg-black text-white text-center py-3 font-bold uppercase mt-8 hover:bg-transparent hover:text-black border-4 border-black transition-colors"
            >
                {processing ? "IMPRESSION..." : "PAYER MAITENANT"}
            </button>

            <div className="text-center text-xs mt-4">
                <p>MERCI DE VOTRE VISITE</p>
                <p className="overflow-hidden whitespace-nowrap">****************************************</p>
            </div>

            {success && <div className="absolute inset-0 bg-white/90 flex items-center justify-center font-black text-4xl rotate-12 text-red-600 border-4 border-red-600 p-4">PAYÉ</div>}
        </div>
    );
}

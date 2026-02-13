import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useState } from 'react';
import type { Id } from "../../convex/_generated/dataModel";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    const { items, removeItem, updateQuantity, clearCart } = useCartStore();
    const createOrder = useMutation(api.orders.create);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const formatPrice = (cents: number) => (cents / 100).toFixed(2) + "€";

    const handleCheckout = async () => {
        if (items.length === 0) return;

        setIsSubmitting(true);
        try {
            await createOrder({
                items: items.map(item => ({
                    dishId: item.dishId as Id<"dishes">,
                    name: item.name,
                    quantity: item.quantity,
                    options: item.options
                })),
                totalPrice: total,
            });
            clearCart();
            onClose();
            alert("Commande validée !");
        } catch (error) {
            console.error("Erreur commande:", error);
            alert("Erreur lors de la commande.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />

            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                <div className="p-4 flex items-center justify-between border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-800">Votre Panier</h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-5 h-5 text-gray-600" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-2">
                            <span className="text-4xl">🛒</span>
                            <p>Votre panier est vide</p>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                                {item.image && (
                                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                                )}
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                                        <p className="font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                                    </div>
                                    <div className="text-xs text-gray-500 mb-2 space-y-0.5">
                                        {item.options.map((opt, i) => (
                                            <p key={i}>{opt}</p>
                                        ))}
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3 bg-white rounded-lg border border-gray-200 p-1">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="p-1 hover:bg-gray-100 rounded-md disabled:opacity-50"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus className="w-3 h-3" />
                                            </button>
                                            <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="p-1 hover:bg-gray-100 rounded-md"
                                            >
                                                <Plus className="w-3 h-3" />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className="p-4 border-t border-gray-100 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                        <div className="flex justify-between items-center mb-4 text-lg font-bold">
                            <span>Total</span>
                            <span>{formatPrice(total)}</span>
                        </div>
                        <button
                            onClick={handleCheckout}
                            disabled={isSubmitting}
                            className="w-full py-4 bg-black text-white rounded-xl font-bold shadow-lg hover:bg-gray-800 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transition-all active:scale-95"
                        >
                            {isSubmitting ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <span>Commander</span>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

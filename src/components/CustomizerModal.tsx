import { useState } from 'react';
import { X, Check } from 'lucide-react';

interface CustomizerModalProps {
    isOpen: boolean;
    onClose: () => void;
    dish: {
        name: string;
        price: string;
    } | null;
    onConfirm: (options: string[]) => void;
}

const SAUCES = ["Ketchup", "Mayonnaise", "Burger Sauce", "Barbecue", "Samouraï", "Algérienne"];
const EXTRAS = ["Fromage (+1.00€)", "Bacon (+1.50€)", "Oignons Frits (+0.50€)"];

export function CustomizerModal({ isOpen, onClose, dish, onConfirm }: CustomizerModalProps) {
    const [selectedSauce, setSelectedSauce] = useState<string>("");
    const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

    if (!isOpen || !dish) return null;

    const toggleExtra = (extra: string) => {
        setSelectedExtras(prev =>
            prev.includes(extra)
                ? prev.filter(e => e !== extra)
                : [...prev, extra]
        );
    };

    const handleConfirm = () => {
        const options = [];
        if (selectedSauce) options.push(`Sauce: ${selectedSauce}`);
        options.push(...selectedExtras);
        onConfirm(options);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />

            <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                    <X className="w-5 h-5 text-gray-600" />
                </button>

                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">{dish.name}</h2>
                    <p className="text-gray-500 font-medium">Personnalisez votre commande</p>
                </div>

                <div className="space-y-6">
                    {/* Sauces */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Choix de la sauce</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {SAUCES.map((sauce) => (
                                <label key={sauce} className={`flex items-center space-x-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${selectedSauce === sauce ? 'border-black bg-gray-50' : 'border-transparent hover:bg-gray-50'}`}>
                                    <input
                                        type="radio"
                                        name="sauce"
                                        className="w-4 h-4 accent-black"
                                        checked={selectedSauce === sauce}
                                        onChange={() => setSelectedSauce(sauce)}
                                    />
                                    <span className="font-medium text-gray-700">{sauce}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Extras */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Suppléments</h3>
                        <div className="space-y-2">
                            {EXTRAS.map((extra) => (
                                <label key={extra} className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${selectedExtras.includes(extra) ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-gray-300'}`}>
                                    <div className="flex items-center space-x-3">
                                        <div className="relative flex items-center">
                                            <input
                                                type="checkbox"
                                                className="peer w-5 h-5 appearance-none border-2 border-gray-300 rounded-md checked:bg-black checked:border-black transition-colors"
                                                checked={selectedExtras.includes(extra)}
                                                onChange={() => toggleExtra(extra)}
                                            />
                                            <Check className={`w-3.5 h-3.5 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity pointer-events-none ${selectedExtras.includes(extra) ? 'opacity-100' : 'opacity-0'}`} />
                                        </div>
                                        <span className="font-medium text-gray-700">{extra}</span>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="text-lg font-bold text-gray-900">Total: {dish.price}</div>
                    <button
                        onClick={handleConfirm}
                        className="px-8 py-3 bg-black text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:bg-gray-800 transform active:scale-95 transition-all"
                    >
                        Valider
                    </button>
                </div>
            </div>
        </div>
    );
}

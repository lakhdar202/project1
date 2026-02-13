import { create } from 'zustand';

export interface CartItem {
    id: string;
    dishId: string;
    name: string;
    price: number;
    quantity: number;
    options: string[];
    image?: string;
}

interface CartState {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'id'>) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
    items: [],
    addItem: (newItem) => set((state) => {
        const existingItemIndex = state.items.findIndex(
            (item) => item.dishId === newItem.dishId &&
                JSON.stringify(item.options.sort()) === JSON.stringify(newItem.options.sort())
        );

        if (existingItemIndex > -1) {
            const newItems = [...state.items];
            newItems[existingItemIndex].quantity += newItem.quantity;
            return { items: newItems };
        }

        return {
            items: [...state.items, { ...newItem, id: crypto.randomUUID() }]
        };
    }),
    removeItem: (id) => set((state) => ({
        items: state.items.filter((item) => item.id !== id),
    })),
    updateQuantity: (id, quantity) => set((state) => {
        if (quantity <= 0) {
            return { items: state.items.filter((item) => item.id !== id) };
        }
        return {
            items: state.items.map((item) =>
                item.id === id ? { ...item, quantity } : item
            )
        };
    }),
    clearCart: () => set({ items: [] }),
}));

import { Layout } from './components/Layout';
import { Plus } from 'lucide-react';

const MOCK_DISHES = [
  { id: 1, name: "Le Classic", price: "12.50€", category: "Burgers", image: "🍔" },
  { id: 2, name: "Double Cheese", price: "14.00€", category: "Burgers", image: "🍔" },
  { id: 3, name: "Spicy Chicken", price: "11.50€", category: "Burgers", image: "🍗" },
  { id: 4, name: "Veggie Supreme", price: "13.00€", category: "Burgers", image: "🥗" },
  { id: 5, name: "Tacos Poulet", price: "8.50€", category: "Tacos", image: "🌮" },
  { id: 6, name: "Tacos Boeuf", price: "9.50€", category: "Tacos", image: "🌮" },
];

function App() {
  return (
    <Layout>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_DISHES.map((dish) => (
          <div key={dish.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-4 border border-gray-100 group">
            <div className="aspect-[4/3] bg-gray-100 rounded-xl mb-4 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300">
              {dish.image}
            </div>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-lg text-gray-800">{dish.name}</h3>
                <p className="text-sm text-gray-500 font-medium">{dish.category}</p>
              </div>
              <span className="font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded-lg text-sm">
                {dish.price}
              </span>
            </div>
            <button className="w-full mt-2 bg-black text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-95 transition-all hover:bg-gray-800">
              <Plus className="w-5 h-5" />
              Ajouter
            </button>
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default App;


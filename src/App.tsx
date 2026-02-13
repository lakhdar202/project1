import { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../convex/_generated/api';
import { Layout } from './components/Layout';
import { ProductCard } from './components/ProductCard';
import { CustomizerModal } from './components/CustomizerModal';
import { useCartStore } from './store/cartStore';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { KitchenDashboard } from './components/KitchenDashboard';
import ViteFaitShowcase from './components/ViteFaitShowcase';
import { Helmet } from 'react-helmet-async';

interface Dish {
  _id: string;
  name: string;
  price: number;
  description?: string;
  category: string;
  imageUrl?: string;
  available: boolean;
}

function HomePage() {
  const dishes = useQuery(api.dishes.get) as Dish[] | undefined;
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const addItem = useCartStore((state) => state.addItem);

  const handleCustomization = (options: string[], finalPrice: number) => {
    if (selectedDish) {
      addItem({
        dishId: selectedDish._id,
        name: selectedDish.name,
        price: finalPrice,
        quantity: 1,
        options: options,
        image: selectedDish.imageUrl
      });
      setSelectedDish(null);
    }
  };

  const formatPrice = (priceInCents: number) => {
    return (priceInCents / 100).toFixed(2) + "€";
  };

  return (
    <Layout>
      <Helmet>
        <title>ViteFait - Commandez vos Burgers & Tacos en ligne</title>
        <meta name="description" content="Les meilleurs burgers et tacos de la ville, livrés chez vous en quelques minutes." />
      </Helmet>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {dishes ? (
          dishes.map((dish) => (
            <ProductCard
              key={dish._id}
              dish={{
                id: dish._id,
                name: dish.name,
                price: formatPrice(dish.price),
                category: dish.category,
                image: dish.imageUrl,
              }}
              onAdd={() => setSelectedDish(dish)}
            />
          ))
        ) : (
          <div className="col-span-full flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          </div>
        )}
      </div>

      {selectedDish && (
        <CustomizerModal
          isOpen={!!selectedDish}
          onClose={() => setSelectedDish(null)}
          dish={selectedDish}
          onConfirm={handleCustomization}
        />
      )}
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/kitchen" element={<KitchenDashboard />} />
        <Route path="/showcase" element={<ViteFaitShowcase />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

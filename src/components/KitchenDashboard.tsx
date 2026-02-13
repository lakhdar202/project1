import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Check, Clock } from "lucide-react";
import { Helmet } from "react-helmet-async";

export function KitchenDashboard() {
    const pendingOrders = useQuery(api.orders.getPending);
    const markAsReady = useMutation(api.orders.markAsReady);

    if (!pendingOrders) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <Helmet>
                <title>Cuisine - ViteFait</title>
                <meta name="robots" content="noindex" />
            </Helmet>
            <h1 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-3">
                <span className="text-4xl">👨‍🍳</span> Cuisine - Commandes en cours
            </h1>

            {pendingOrders.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                    <p className="text-xl">Aucune commande en attente.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pendingOrders.map((order) => (
                        <div key={order._id} className="bg-white rounded-xl shadow-md border-l-4 border-yellow-400 overflow-hidden">
                            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-yellow-50/50">
                                <span className="font-mono text-sm text-gray-500">#{order._id.slice(-4)}</span>
                                <span className="flex items-center gap-1 text-sm text-gray-600">
                                    <Clock className="w-4 h-4" />
                                    {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>

                            <div className="p-4 space-y-4">
                                <ul className="space-y-3">
                                    {order.items.map((item: any, idx: number) => (
                                        <li key={idx} className="flex justify-between items-start">
                                            <div className="flex gap-2">
                                                <span className="font-bold bg-gray-100 px-2 py-0.5 rounded text-gray-800 h-fit">
                                                    {item.quantity}x
                                                </span>
                                                <div>
                                                    <p className="font-medium text-gray-800">{item.name}</p>
                                                    {item.options && item.options.length > 0 && (
                                                        <p className="text-sm text-gray-500">
                                                            + {item.options.join(", ")}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-4 bg-gray-50 border-t border-gray-100">
                                <button
                                    onClick={() => markAsReady({ orderId: order._id })}
                                    className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                                >
                                    <Check className="w-5 h-5" />
                                    Marquer comme Prêt
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

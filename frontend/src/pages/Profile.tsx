import { useEffect, useState } from 'react';
import api from '@/api/axios';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Shield, Package, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Define Order type locally or in types
interface Order {
    _id: string;
    car: {
        _id: string;
        brand: string;
        model: string;
        price: number;
        images?: string[];
    };
    status: string;
    createdAt: string;
}

const Profile = () => {
    const { user, logout } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders');
                setOrders(res.data);
            } catch (err) {
                console.error("Failed to fetch orders", err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (!user) return null;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid gap-6 md:grid-cols-4">
                {/* Sidebar / User Info */}
                <div className="md:col-span-1 space-y-6">
                    <Card>
                        <CardHeader className="text-center">
                            <div className="mx-auto bg-brand-100 h-20 w-20 rounded-full flex items-center justify-center mb-4">
                                <UserIcon className="h-10 w-10 text-brand-600" />
                            </div>
                            <CardTitle>{user.name}</CardTitle>
                            <p className="text-sm text-gray-500">{user.email}</p>
                        </CardHeader>
                        <CardContent>
                            <Button variant="outline" className="w-full justify-start mb-2">
                                <Shield className="mr-2 h-4 w-4" /> Account Settings
                            </Button>
                            <Button variant="destructive" className="w-full justify-start" onClick={logout}>
                                Log Out
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content / Orders */}
                <div className="md:col-span-3">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Package className="mr-2 h-5 w-5" /> Order History
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <div className="text-center py-8">Loading orders...</div>
                            ) : orders.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    You haven't placed any orders yet.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {orders.map((order) => (
                                        <div key={order._id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                            <div className="flex items-center space-x-4">
                                                <div className="h-16 w-16 bg-gray-100 rounded-md overflow-hidden">
                                                    {order.car?.images && order.car.images[0] ? (
                                                        <img src={order.car.images[0]} alt="Car" className="h-full w-full object-cover" />
                                                    ) : (
                                                        <div className="h-full w-full flex items-center justify-center text-gray-400 text-xs">No Img</div>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900">{order.car?.brand} {order.car?.model}</p>
                                                    <p className="text-sm text-gray-500">Order ID: {order._id.slice(-6).toUpperCase()}</p>
                                                    <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                        order.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                            'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                                </span>
                                                <p className="mt-1 font-semibold text-brand-600">${order.car?.price?.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Profile;

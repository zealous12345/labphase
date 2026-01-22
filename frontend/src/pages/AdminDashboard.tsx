import { useEffect, useState } from 'react';
import api from '@/api/axios';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

import { Plus, Trash2, Edit } from 'lucide-react';
import { Car } from '@/types';

// Mock Tabs component since I didn't create it in UI yet (will implement inline for now to save tool calls or create it)
// I'll stick to a simple state-based tab system for simplicity and robustness.

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('cars');
    const [cars, setCars] = useState<Car[]>([]);
    const [orders, setOrders] = useState<any[]>([]); // Type properly later
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [carsRes, ordersRes] = await Promise.all([
                api.get('/cars'),
                api.get('/orders')
            ]);
            setCars(Array.isArray(carsRes.data) ? carsRes.data : carsRes.data.cars || []);
            setOrders(ordersRes.data);
        } catch (err) {
            console.error("Failed to fetch admin data", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDeleteCar = async (id: string) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await api.delete(`/cars/${id}`);
            setCars(cars.filter(c => c._id !== id));
        } catch (err) {
            console.error(err);
            alert("Failed to delete car");
        }
    };

    const handleStatusUpdate = async (orderId: string, status: string) => {
        try {
            await api.put(`/orders/${orderId}`, { status });
            setOrders(orders.map(o => o._id === orderId ? { ...o, status } : o));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            {loading && <div className="fixed inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div></div>}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
                <Button onClick={fetchData}>Refresh Data</Button>
            </div>

            <div className="flex space-x-4 mb-6 border-b">
                <button
                    className={`pb-2 px-4 ${activeTab === 'cars' ? 'border-b-2 border-brand-600 font-semibold text-brand-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('cars')}
                >
                    Inventory Management
                </button>
                <button
                    className={`pb-2 px-4 ${activeTab === 'orders' ? 'border-b-2 border-brand-600 font-semibold text-brand-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('orders')}
                >
                    Order Requests
                </button>
            </div>

            {activeTab === 'cars' && (
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Car Inventory</CardTitle>
                        <Button size="sm" className="gap-2">
                            <Plus className="h-4 w-4" /> Add New Car
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-3">Model</th>
                                        <th className="p-3">Price</th>
                                        <th className="p-3">Category</th>
                                        <th className="p-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cars.map(car => (
                                        <tr key={car._id} className="border-b">
                                            <td className="p-3 font-medium">{car.brand} {car.model} ({car.year})</td>
                                            <td className="p-3">${car.price.toLocaleString()}</td>
                                            <td className="p-3 capitalize">{car.category}</td>
                                            <td className="p-3 flex gap-2">
                                                <Button variant="outline" size="sm" className="h-8 w-8 p-0"><Edit className="h-4 w-4" /></Button>
                                                <Button variant="destructive" size="sm" className="h-8 w-8 p-0" onClick={() => handleDeleteCar(car._id)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            )}

            {activeTab === 'orders' && (
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-3">Order ID</th>
                                        <th className="p-3">User</th>
                                        <th className="p-3">Car</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order._id} className="border-b">
                                            <td className="p-3 font-mono text-xs">{order._id.slice(-6)}</td>
                                            <td className="p-3">{order.user?.name || 'Unknown'}</td>
                                            <td className="p-3">{order.car?.brand} {order.car?.model}</td>
                                            <td className="p-3">
                                                <span className={`px-2 py-1 rounded-full text-xs bg-gray-100 ${order.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : ''
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="p-3 flex gap-2">
                                                {order.status === 'pending' && (
                                                    <>
                                                        <Button size="sm" className="bg-green-600 hover:bg-green-700 h-7 text-xs" onClick={() => handleStatusUpdate(order._id, 'approved')}>Approve</Button>
                                                        <Button size="sm" variant="destructive" className="h-7 text-xs" onClick={() => handleStatusUpdate(order._id, 'rejected')}>Reject</Button>
                                                    </>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default AdminDashboard;

import React, { useState, useEffect } from 'react';
import api from './api';
import ThreeDScene from './ThreeDScene';

const OrderPage = () => {
    const [orders, setOrders] = useState([]);
    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        productName: '',
        quantity: 1,
        price: 0
    });

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders');
            setOrders(response.data);
        } catch (error) {
            console.error("Error fetching orders:", error);
        }
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 3000); // Poll every 3 seconds
        return () => clearInterval(interval);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const order = {
            customerName: formData.customerName,
            customerEmail: formData.customerEmail,
            items: [
                {
                    productId: "P" + Math.floor(Math.random() * 1000),
                    productName: formData.productName,
                    quantity: parseInt(formData.quantity),
                    price: parseFloat(formData.price)
                }
            ],
            totalAmount: parseFloat(formData.price) * parseInt(formData.quantity)
        };

        try {
            await api.post('/orders', order);
            setFormData({
                customerName: '',
                customerEmail: '',
                productName: '',
                quantity: 1,
                price: 0
            });
            fetchOrders();
        } catch (error) {
            console.error("Error creating order:", error);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'CREATED': return 'bg-blue-100 text-blue-800';
            case 'CONFIRMED': return 'bg-yellow-100 text-yellow-800';
            case 'SHIPPED': return 'bg-purple-100 text-purple-800';
            case 'DELIVERED': return 'bg-green-100 text-green-800';
            case 'CANCELLED': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-4 relative z-10">
            <ThreeDScene />
            <h1 className="text-3xl font-bold mb-8 text-center text-white drop-shadow-md">B2B Order Management</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Form */}
                <div className="bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Create New Order</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                            <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Customer Email</label>
                            <input type="email" name="customerEmail" value={formData.customerEmail} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Product Name</label>
                            <input type="text" name="productName" value={formData.productName} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Quantity</label>
                                <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2" required min="1" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Price</label>
                                <input type="number" name="price" value={formData.price} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2" required min="0" step="0.01" />
                            </div>
                        </div>
                        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            Place Order
                        </button>
                    </form>
                </div>

                {/* Order List */}
                <div className="bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
                    <div className="overflow-y-auto h-96">
                        {orders.length === 0 ? (
                            <p className="text-gray-500">No orders found.</p>
                        ) : (
                            <ul className="divide-y divide-gray-200">
                                {orders.map((order) => (
                                    <li key={order.id} className="py-4">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{order.customerName}</p>
                                                <p className="text-sm text-gray-500">{order.items[0]?.productName} (x{order.items[0]?.quantity})</p>
                                                <p className="text-xs text-gray-400">ID: {order.id}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </span>
                                                <p className="text-sm text-gray-900 mt-1">${order.totalAmount}</p>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderPage;

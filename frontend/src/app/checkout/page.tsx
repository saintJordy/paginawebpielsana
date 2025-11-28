'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/lib/cart';
import { useAuth } from '@/lib/auth';
import { createOrder } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function Checkout() {
    const { cart, fetchCart } = useCart();
    const { isAuthenticated, user, loading } = useAuth();
    const router = useRouter();
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('credit_card');
    const [loadingOrder, setLoadingOrder] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (!loading && !isAuthenticated) {
            router.push('/login?redirect=/checkout');
        }
    }, [isAuthenticated, loading, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoadingOrder(true);

        const token = localStorage.getItem('access_token');
        if (!token) {
            setError('No estás autenticado');
            setLoading(false);
            return;
        }

        try {
            await createOrder(token, {
                shipping_address: address,
                payment_method: paymentMethod
            });
            setSuccess(true);
            fetchCart(); // Refresh cart (should be empty now)
            setTimeout(() => {
                router.push('/'); // Redirect to home after success
            }, 3000);
        } catch (err: any) {
            setError(err.message || 'Error al procesar el pedido');
        } finally {
            setLoadingOrder(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-green-50">
                <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
                    <div className="text-6xl mb-4">✅</div>
                    <h1 className="text-3xl font-bold text-green-600 mb-4">¡Pedido Realizado con Éxito!</h1>
                    <p className="text-gray-600">Gracias por tu compra. Te redirigiremos al inicio en breve...</p>
                </div>
            </div>
        );
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Tu carrito está vacío</h1>
                    <button
                        onClick={() => router.push('/products')}
                        className="text-purple-600 hover:underline"
                    >
                        Volver a la tienda
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4">
                <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                    Finalizar Compra
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Order Summary */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg h-fit">
                        <h2 className="text-xl font-bold mb-4 text-gray-800">Resumen del Pedido</h2>
                        <div className="space-y-4 mb-4 max-h-60 overflow-y-auto">
                            {cart.items.map((item) => (
                                <div key={item.id} className="flex justify-between items-center border-b pb-2">
                                    <div>
                                        <p className="font-semibold">{item.product.name}</p>
                                        <p className="text-sm text-gray-500">Cant: {item.quantity}</p>
                                    </div>
                                    <p className="font-bold text-purple-600">
                                        ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                            <span className="text-xl font-bold">Total</span>
                            <span className="text-2xl font-bold text-purple-600">${cart.total_price.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Checkout Form */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg">
                        <form onSubmit={handleSubmit}>
                            {error && (
                                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                                    {error}
                                </div>
                            )}

                            <div className="mb-6">
                                <label className="block text-gray-700 font-semibold mb-2">Dirección de Envío</label>
                                <textarea
                                    className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                                    rows={3}
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    required
                                    placeholder="Calle, Número, Ciudad, Código Postal..."
                                ></textarea>
                            </div>

                            <div className="mb-8">
                                <label className="block text-gray-700 font-semibold mb-2">Método de Pago</label>
                                <select
                                    className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                                    value={paymentMethod}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
    );
}

'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity } = useCart();
    const { isAuthenticated } = useAuth();
    const router = useRouter();

    if (!isAuthenticated) {
        return (
            <div className="p-8">
                <h1 className="text-3xl font-bold mb-6">Carrito de Compras</h1>
                <p className="mb-4">Debes iniciar sesión para ver tu carrito.</p>
                <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
                    Iniciar Sesión
                </Link>
            </div>
        );
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="p-8">
                <h1 className="text-3xl font-bold mb-6">Carrito de Compras</h1>
                <div className="border p-4 rounded mb-4">
                    <p>Tu carrito está vacío actualmente.</p>
                </div>
                <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
                    Continuar Comprando
                </Link>
            </div>
        );
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Carrito de Compras</h1>
            <div className="space-y-4 mb-6">
                {cart.items.map((item) => (
                    <div key={item.id} className="border p-4 rounded flex justify-between items-center">
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold">{item.product.name}</h3>
                            <p className="text-gray-600">${item.product.price}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                                className="border p-2 rounded w-20"
                            />
                            <p className="font-semibold w-24 text-right">
                                ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                            </p>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total:</span>
                    <span>${cart.total_price.toFixed(2)}</span>
                </div>
            </div>
            <div className="flex gap-4">
                <Link href="/products" className="bg-gray-600 text-white px-6 py-3 rounded hover:bg-gray-700 transition">
                    Continuar Comprando
                </Link>
                <Link href="/checkout" className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition">
                    Proceder al Pago
                </Link>
            </div>
        </div>
    );
}

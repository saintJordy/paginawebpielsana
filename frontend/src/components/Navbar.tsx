'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { useCart } from '@/lib/cart';

export default function Navbar() {
    const { user, logout, isAuthenticated } = useAuth();
    const { cart } = useCart();

    const cartItemCount = cart?.items.reduce((acc, item) => acc + item.quantity, 0) || 0;

    return (
        <nav className="bg-white shadow-md p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold text-blue-600">Piel Sana</Link>
                <div className="flex gap-4 items-center">
                    <Link href="/products" className="text-gray-600 hover:text-blue-600">Productos</Link>
                    {isAuthenticated ? (
                        <>
                            <Link href="/cart" className="text-gray-600 hover:text-blue-600">
                                Carrito ({cartItemCount})
                            </Link>
                            <span className="text-gray-600">Hola, {user?.username}</span>
                            <button onClick={logout} className="text-red-600 hover:text-red-800">Cerrar Sesión</button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="text-blue-600 hover:text-blue-800">Iniciar Sesión</Link>
                            <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Registrarse</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

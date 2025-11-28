'use client';

import { useCart } from '@/lib/cart';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface AddToCartButtonProps {
    productId: number;
}

export default function AddToCartButton({ productId }: AddToCartButtonProps) {
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const router = useRouter();
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            router.push('/login');
            return;
        }
        await addToCart(productId, quantity);
        alert('Producto añadido al carrito');
    };

    return (
        <div className="flex gap-4 items-center">
            <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="border p-2 rounded w-20"
            />
            <button
                onClick={handleAddToCart}
                className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
            >
                Añadir al Carrito
            </button>
        </div>
    );
}

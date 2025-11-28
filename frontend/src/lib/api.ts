export const API_URL = 'http://localhost:8000/api';

export interface Product {
    id: number;
    name: string;
    description: string;
    price: string;
    stock: number;
    image: string | null;
}

export async function getProducts(): Promise<Product[]> {
    const res = await fetch(`${API_URL}/products/`, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Failed to fetch products');
    }
    return res.json();
}

export async function getProduct(id: string): Promise<Product> {
    const res = await fetch(`${API_URL}/products/${id}/`, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Failed to fetch product');
    }
    return res.json();
}

export async function createOrder(token: string, data: { shipping_address: string, payment_method: string }) {
    const res = await fetch(`${API_URL}/orders/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });

    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to create order');
    }

    return res.json();
}

import { getProduct } from '@/lib/api';
import AddToCartButton from '@/components/AddToCartButton';

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await getProduct(id);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">Detalle del Producto</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/2 bg-gray-200 h-64 flex items-center justify-center">
                    <span>{product.image ? 'Imagen del Producto' : 'Imagen Referencial'}</span>
                </div>
                <div className="w-full md:w-1/2">
                    <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
                    <p className="text-xl text-blue-600 mb-4">${product.price}</p>
                    <p className="mb-4">{product.description}</p>
                    <p className="text-sm text-gray-500 mb-4">Stock: {product.stock}</p>
                    <AddToCartButton productId={product.id} />
                </div>
            </div>
        </div>
    );
}

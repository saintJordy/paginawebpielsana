import Link from 'next/link';
import { getProducts } from '@/lib/api';

export default async function ProductCatalog() {
    const products = await getProducts();

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16 fade-in-up">
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                        Catálogo de Productos
                    </h1>
                    <p className="text-lg text-gray-600">
                        Explora nuestra colección completa de productos para el cuidado de la piel
                    </p>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <Link
                            href={`/products/${product.id}`}
                            key={product.id}
                            className="block"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <div className="card-hover bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-white/50 fade-in-up group">
                                {/* Product Image Placeholder */}
                                <div className="aspect-square bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center relative overflow-hidden">
                                    <span className="text-8xl group-hover:scale-110 transition-transform duration-300">🧴</span>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>

                                {/* Product Info */}
                                <div className="p-6">
                                    <h2 className="text-2xl font-bold mb-2 text-gray-800 group-hover:text-purple-600 transition-colors">
                                        {product.name}
                                    </h2>

                                    <p className="text-3xl font-bold text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text mb-3">
                                        ${product.price}
                                    </p>

                                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                                        {product.description}
                                    </p>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                        <span className="text-sm text-gray-500 flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                            Stock: {product.stock}
                                        </span>
                                        <span className="text-purple-600 font-semibold group-hover:translate-x-2 transition-transform inline-flex items-center gap-1">
                                            Ver Detalles
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Empty State */}
                {products.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-2xl text-gray-500">No hay productos disponibles</p>
                    </div>
                )}
            </div>
        </div>
    );
}

import Link from 'next/link';
import { getProducts } from '@/lib/api';

export default async function Home() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center fade-in-up">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
            Bienvenido a Piel Sana
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Descubre nuestra colección exclusiva de productos para el cuidado de tu piel.
            Calidad premium, resultados visibles.
          </p>
          <Link
            href="/products"
            className="inline-block glass-button px-8 py-4 rounded-full text-lg font-semibold text-gray-800 hover:scale-105"
          >
            Explorar Productos ✨
          </Link>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">
          Productos Destacados
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="block"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-hover bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 fade-in-up">
                <div className="aspect-square bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-6xl">🧴</span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{product.name}</h3>
                <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text mb-3">
                  ${product.price}
                </p>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                  <span className="text-purple-600 font-semibold hover:text-purple-700">
                    Ver Detalles →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass-button rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            ¿Listo para transformar tu rutina de cuidado?
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Únete a miles de clientes satisfechos
          </p>
          <Link
            href="/products"
            className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full font-semibold hover:scale-105 shadow-lg"
          >
            Ver Todos los Productos
          </Link>
        </div>
      </div>
    </div>
  );
}

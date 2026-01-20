import Link from 'next/link';
import { ProductGrid } from '@/components/products/ProductGrid';
import { mockProducts } from '@/lib/mock-products';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'Promociones - Auto Repuestos Blessing',
  description: 'Descubre nuestras mejores ofertas y promociones en autopartes. Descuentos especiales en repuestos de calidad.',
};

export default function PromocionesPage() {
  const promociones = mockProducts.filter((product) => product.onSale);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blessing-red-600 to-blessing-red-700 py-16 text-white">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-5xl font-black md:text-6xl">
            <span className="block">Promociones</span>
            <span className="text-blessing-red-100">Especiales</span>
          </h1>
          <p className="text-xl opacity-90">
            Aprovecha nuestras mejores ofertas en repuestos de calidad
          </p>
        </div>
      </section>

      {/* Promociones */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {promociones.length === 0 ? (
            <Card className="border-blessing-gray-200">
              <CardContent className="p-12 text-center">
                <p className="mb-4 text-lg font-semibold text-blessing-gray-900">
                  No hay promociones activas en este momento
                </p>
                <p className="mb-6 text-blessing-gray-600">
                  Visita nuestro catálogo para ver todos nuestros productos disponibles
                </p>
                <Link
                  href="/catalogo"
                  className="inline-block rounded-lg bg-blessing-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blessing-red-700"
                >
                  Ver Catálogo Completo
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div>
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="mb-2 text-3xl font-black text-blessing-gray-900">
                    Ofertas <span className="text-blessing-red-600">Destacadas</span>
                  </h2>
                  <p className="text-blessing-gray-600">
                    {promociones.length} producto(s) en promoción
                  </p>
                </div>
                <Badge className="bg-blessing-red-600 text-white text-lg px-4 py-2">
                  Hasta {Math.max(...promociones.map((p) => p.discount || 0))}% OFF
                </Badge>
              </div>
              <ProductGrid products={promociones} />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

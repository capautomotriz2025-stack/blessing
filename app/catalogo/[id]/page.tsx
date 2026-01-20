import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, MessageCircle, ArrowLeft, Check } from 'lucide-react';
import { mockProducts } from '@/lib/mock-products';
import { AddToCartButton } from '@/components/products/AddToCartButton';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = mockProducts.find((p) => p.id === params.id);
  
  if (!product) {
    return {
      title: 'Producto no encontrado',
    };
  }

  return {
    title: `${product.name} - ${product.brand} | Auto Repuestos Blessing`,
    description: product.description,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = mockProducts.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const price = product.onSale && product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-HN', {
      style: 'currency',
      currency: 'HNL',
      minimumFractionDigits: 2,
    }).format(price);
  };

  const whatsappNumber = '50492507107';
  const whatsappMessage = encodeURIComponent(
    `Hola, me interesa cotizar: ${product.name} (${product.brand})`
  );

  return (
    <div className="min-h-screen bg-blessing-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/catalogo"
          className="mb-6 inline-flex items-center gap-2 text-blessing-gray-600 hover:text-blessing-red-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al catálogo
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Imagen */}
          <div className="rounded-lg border border-blessing-gray-200 bg-white p-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-blessing-gray-100">
              {product.images && product.images.length > 0 && product.images[0] ? (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <div className="flex h-full items-center justify-center text-blessing-gray-400">
                  Sin imagen disponible
                </div>
              )}
              {product.onSale && product.discount && (
                <Badge className="absolute right-4 top-4 bg-blessing-red-600 text-white">
                  -{product.discount}%
                </Badge>
              )}
            </div>
          </div>

          {/* Información */}
          <div className="space-y-6">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Badge variant="outline">{product.category}</Badge>
                <Badge variant="outline">{product.brand}</Badge>
              </div>
              <h1 className="mb-4 text-4xl font-black text-blessing-gray-900">
                {product.name}
              </h1>
              <p className="text-lg text-blessing-gray-600">
                {product.description}
              </p>
            </div>

            {/* Precio */}
            <Card className="border-blessing-gray-200">
              <CardContent className="p-6">
                <div className="mb-4">
                  <p className="mb-2 text-sm text-blessing-gray-600">Precio</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-blessing-red-600">
                      {formatPrice(price)}
                    </span>
                    {product.onSale && product.discount && (
                      <span className="text-xl text-blessing-gray-500 line-through">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </div>
                  {product.onSale && product.discount && (
                    <p className="mt-2 text-sm font-semibold text-blessing-red-600">
                      Ahorras {formatPrice(product.price - price)} ({product.discount}% OFF)
                    </p>
                  )}
                </div>

                <div className="mb-6 space-y-2">
                  <div className="flex items-center gap-2">
                    {product.stock > 0 ? (
                      <>
                        <Check className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-600">Disponible en stock</span>
                      </>
                    ) : (
                      <>
                        <span className="font-semibold text-blessing-red-600">Agotado</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-blessing-gray-600">SKU: {product.sku || 'N/A'}</p>
                </div>

                <div className="space-y-3">
                  <AddToCartButton product={product} className="w-full" size="lg" />
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full"
                    asChild
                  >
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Cotizar por WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Compatibilidad */}
            <Card className="border-blessing-gray-200">
              <CardContent className="p-6">
                <h3 className="mb-4 font-bold text-blessing-gray-900">Compatibilidad</h3>
                <div className="space-y-3">
                  <div>
                    <p className="mb-1 text-sm font-semibold text-blessing-gray-700">Tipo de Vehículo:</p>
                    <div className="flex flex-wrap gap-2">
                      {product.vehicleType.map((type) => (
                        <Badge key={type} variant="secondary">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-semibold text-blessing-gray-700">Marcas Compatibles:</p>
                    <div className="flex flex-wrap gap-2">
                      {product.compatibility.map((brand) => (
                        <Badge key={brand} variant="secondary">
                          {brand}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Descripción y Beneficios */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {product.fullDescription && (
            <Card className="border-blessing-gray-200">
              <CardContent className="p-6">
                <h2 className="mb-4 text-2xl font-bold text-blessing-gray-900">
                  Descripción Completa
                </h2>
                <p className="leading-relaxed text-blessing-gray-700">
                  {product.fullDescription}
                </p>
              </CardContent>
            </Card>
          )}

          {product.benefits && product.benefits.length > 0 && (
            <Card className="border-blessing-gray-200">
              <CardContent className="p-6">
                <h2 className="mb-4 text-2xl font-bold text-blessing-gray-900">
                  Beneficios
                </h2>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blessing-red-600" />
                      <span className="text-blessing-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

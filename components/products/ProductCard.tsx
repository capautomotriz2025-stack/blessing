'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types/product';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, MessageCircle } from 'lucide-react';
import { useCart } from '@/components/cart/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, setIsOpen } = useCart();
  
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

  const handleAddToCart = () => {
    addItem(product, 1);
    setIsOpen(true);
  };

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <Link href={`/catalogo/${product.id}`}>
        <div className="relative aspect-square w-full overflow-hidden bg-blessing-gray-100">
          {product.images && product.images.length > 0 && product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center text-blessing-gray-400">
              Sin imagen
            </div>
          )}
          {product.onSale && product.discount && (
            <Badge className="absolute right-2 top-2 bg-blessing-red-600 text-white">
              -{product.discount}%
            </Badge>
          )}
        </div>
      </Link>

      <CardContent className="p-4">
        <div className="mb-2">
          <Badge variant="outline" className="mb-2 text-xs">
            {product.brand}
          </Badge>
          <Link href={`/catalogo/${product.id}`}>
            <h3 className="font-bold text-blessing-gray-900 hover:text-blessing-red-600 transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-sm text-blessing-gray-600 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-blessing-red-600">
              {formatPrice(price)}
            </span>
            {product.onSale && product.discount && (
              <span className="text-sm text-blessing-gray-500 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          {product.stock > 0 ? (
            <p className="text-xs text-green-600 font-semibold">En stock</p>
          ) : (
            <p className="text-xs text-blessing-red-600 font-semibold">Agotado</p>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 p-4 pt-0">
        <Button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="flex-1"
          size="sm"
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Agregar
        </Button>
        <Button
          variant="outline"
          size="sm"
          asChild
          className="flex-1"
        >
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            WhatsApp
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}

'use client';

import { useCart } from './CartContext';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2, ShoppingCart, X } from 'lucide-react';
import Link from 'next/link';

export function CartDrawer() {
  const { items, updateQuantity, removeItem, getTotalPrice, isOpen, setIsOpen } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-HN', {
      style: 'currency',
      currency: 'HNL',
      minimumFractionDigits: 2,
    }).format(price);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />
      
      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b px-6 py-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-blessing-red-600" />
              <h2 className="text-xl font-bold text-blessing-gray-900">Carrito</h2>
              <span className="ml-2 rounded-full bg-blessing-red-600 px-2 py-0.5 text-xs font-semibold text-white">
                {items.length}
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-2 hover:bg-blessing-gray-100"
            >
              <X className="h-5 w-5 text-blessing-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ShoppingCart className="h-16 w-16 text-blessing-gray-300 mb-4" />
                <p className="text-lg font-semibold text-blessing-gray-900 mb-2">
                  Tu carrito está vacío
                </p>
                <p className="text-blessing-gray-600 mb-6">
                  Agrega productos para comenzar
                </p>
                <Button onClick={() => setIsOpen(false)} asChild>
                  <Link href="/catalogo">Ver Catálogo</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => {
                  const price = item.product.onSale && item.product.discount
                    ? item.product.price * (1 - item.product.discount / 100)
                    : item.product.price;
                  const total = price * item.quantity;

                  return (
                    <div key={item.product.id} className="rounded-lg border border-blessing-gray-200 p-4">
                      <div className="flex gap-4">
                        <div className="h-20 w-20 flex-shrink-0 rounded-lg bg-blessing-gray-100" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-blessing-gray-900 mb-1">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-blessing-gray-600 mb-2">
                            {item.product.brand}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="rounded-lg border border-blessing-gray-300 p-1 hover:bg-blessing-gray-100"
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="w-8 text-center font-semibold">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="rounded-lg border border-blessing-gray-300 p-1 hover:bg-blessing-gray-100"
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-blessing-gray-900">
                                {formatPrice(total)}
                              </p>
                              {item.product.onSale && (
                                <p className="text-xs text-blessing-red-600">
                                  {item.product.discount}% OFF
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="self-start rounded-lg p-2 text-blessing-red-600 hover:bg-blessing-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t bg-blessing-gray-50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-lg font-semibold text-blessing-gray-900">Total:</span>
                <span className="text-2xl font-bold text-blessing-red-600">
                  {formatPrice(getTotalPrice())}
                </span>
              </div>
              <Separator className="mb-4" />
              <div className="space-y-2">
                <Button className="w-full" size="lg" asChild>
                  <Link href="/cotizacion" onClick={() => setIsOpen(false)}>
                    Finalizar Compra
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setIsOpen(false)}
                  asChild
                >
                  <Link href="/catalogo">Seguir Comprando</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';
import { useCart } from '@/components/cart/CartContext';
import { CartDrawer } from '@/components/cart/CartDrawer';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getTotalItems, setIsOpen } = useCart();

  const navigation = [
    { name: 'Inicio', href: '/' },
    { name: 'Quiénes Somos', href: '/quienes-somos' },
    { name: 'Catálogo', href: '/catalogo' },
    { name: 'Promociones', href: '/promociones' },
    { name: 'Cotización', href: '/cotizacion' },
  ];

  const whatsappNumber = '+50492507107';
  const whatsappMessage = encodeURIComponent('Hola, me interesa obtener más información sobre sus productos.');

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-blessing-gray-200 bg-white shadow-sm">
        <nav className="container mx-auto px-4">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blessing-red-600 text-2xl font-black text-white">
                B
              </div>
              <div>
                <h1 className="text-xl font-black text-blessing-gray-900">
                  Auto Repuestos <span className="text-blessing-red-600">Blessing</span>
                </h1>
                <p className="text-xs text-blessing-gray-600">
                  Porque la calidad no es cara
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-semibold text-blessing-gray-700 transition-colors hover:text-blessing-red-600"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-600"
              >
                <Phone className="h-4 w-4" />
                WhatsApp
              </a>

              {/* Cart Button */}
              <button
                onClick={() => setIsOpen(true)}
                className="relative rounded-lg border border-blessing-gray-300 p-2 transition-colors hover:bg-blessing-gray-100"
              >
                <ShoppingCart className="h-5 w-5 text-blessing-gray-700" />
                {getTotalItems() > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blessing-red-600 text-xs font-bold text-white">
                    {getTotalItems()}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden rounded-lg p-2 text-blessing-gray-700 hover:bg-blessing-gray-100"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-blessing-gray-200 py-4">
              <div className="space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-4 py-2 text-sm font-semibold text-blessing-gray-700 transition-colors hover:bg-blessing-gray-100 hover:text-blessing-red-600"
                  >
                    {item.name}
                  </Link>
                ))}
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-600"
                >
                  <Phone className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>
      <CartDrawer />
    </>
  );
}

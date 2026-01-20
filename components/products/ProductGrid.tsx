'use client';

import { Product, ProductFilters } from '@/types/product';
import { ProductCard } from './ProductCard';
import { ProductFilters as FiltersComponent } from './ProductFilters';
import { useState } from 'react';

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  const [filters, setFilters] = useState<ProductFilters>({});

  const filteredProducts = products.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.brand && product.brand !== filters.brand) return false;
    if (filters.vehicleType && !product.vehicleType.includes(filters.vehicleType)) return false;
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.brand.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }
    return true;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-black text-blessing-gray-900">
          Catálogo de <span className="text-blessing-red-600">Repuestos</span>
        </h1>
        <p className="text-blessing-gray-600">
          Encuentra el repuesto que necesitas para tu vehículo
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Filtros */}
        <div className="lg:col-span-1">
          <FiltersComponent filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Grid de Productos */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="rounded-lg border border-blessing-gray-200 bg-white p-12 text-center">
              <p className="text-lg font-semibold text-blessing-gray-900 mb-2">
                No se encontraron productos
              </p>
              <p className="text-blessing-gray-600">
                Intenta ajustar tus filtros de búsqueda
              </p>
            </div>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-blessing-gray-600">
                  Mostrando {filteredProducts.length} producto(s)
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

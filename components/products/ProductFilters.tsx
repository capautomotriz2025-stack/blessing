'use client';

import { useState } from 'react';
import { ProductFilters as Filters } from '@/types/product';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { categories, brands, vehicleTypes } from '@/lib/mock-products';
import { X } from 'lucide-react';

interface ProductFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

export function ProductFilters({ filters, onFiltersChange }: ProductFiltersProps) {
  const [localSearch, setLocalSearch] = useState(filters.search || '');

  const handleFilterChange = (key: keyof Filters, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value === 'Todos' || value === '' ? undefined : value,
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onFiltersChange({
      ...filters,
      search: localSearch || undefined,
    });
  };

  const clearFilters = () => {
    setLocalSearch('');
    onFiltersChange({});
  };

  const hasActiveFilters = filters.category || filters.brand || filters.vehicleType || filters.search;

  return (
    <div className="space-y-4 rounded-lg border border-blessing-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-blessing-gray-900">Filtros</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-xs"
          >
            <X className="mr-1 h-3 w-3" />
            Limpiar
          </Button>
        )}
      </div>

      <form onSubmit={handleSearch} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-semibold text-blessing-gray-700">
            Buscar
          </label>
          <div className="flex gap-2">
            <Input
              placeholder="Buscar productos..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="sm">
              Buscar
            </Button>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-blessing-gray-700">
            Categoría
          </label>
          <Select
            value={filters.category || 'Todos'}
            onValueChange={(value) => handleFilterChange('category', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-blessing-gray-700">
            Marca
          </label>
          <Select
            value={filters.brand || 'Todas'}
            onValueChange={(value) => handleFilterChange('brand', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Todas">Todas las marcas</SelectItem>
              {brands.map((brand) => (
                <SelectItem key={brand} value={brand}>
                  {brand}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-blessing-gray-700">
            Tipo de Vehículo
          </label>
          <Select
            value={filters.vehicleType || 'Todos'}
            onValueChange={(value) => handleFilterChange('vehicleType', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Todos">Todos</SelectItem>
              {vehicleTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </form>
    </div>
  );
}

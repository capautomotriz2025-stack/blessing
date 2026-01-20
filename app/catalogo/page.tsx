import { ProductGrid } from '@/components/products/ProductGrid';
import { mockProducts } from '@/lib/mock-products';

export const metadata = {
  title: 'Catálogo de Repuestos - Auto Repuestos Blessing',
  description: 'Explora nuestro catálogo completo de autopartes. Filtra por categoría, marca y tipo de vehículo. Repuestos de calidad en Honduras.',
};

export default function CatalogoPage() {
  return <ProductGrid products={mockProducts} />;
}

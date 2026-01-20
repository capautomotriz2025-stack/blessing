import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package } from 'lucide-react';

export default function ProductosDashboardPage() {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">
            Gestión de <span className="text-cap-red">Productos</span>
          </h1>
          <p className="text-cap-gray-lightest">
            Administra el catálogo de repuestos
          </p>
        </div>
        <Button className="bg-racing-gradient hover:scale-105 transition-transform shadow-racing">
          <Package className="mr-2 h-4 w-4" />
          Nuevo Producto
        </Button>
      </div>

      <Card className="bg-cap-gray-dark/80 border-cap-gray backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-cap-gray-lightest">Productos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Package className="h-16 w-16 mx-auto mb-4 text-cap-gray" />
            <p className="text-cap-gray-lightest text-lg mb-2">
              Gestión de Productos
            </p>
            <p className="text-cap-gray text-sm">
              Esta sección estará disponible próximamente para gestionar el catálogo de productos.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

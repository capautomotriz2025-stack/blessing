import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tag } from 'lucide-react';

export default function PromocionesDashboardPage() {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">
            Gestión de <span className="text-cap-red">Promociones</span>
          </h1>
          <p className="text-cap-gray-lightest">
            Crea y administra ofertas especiales
          </p>
        </div>
        <Button className="bg-racing-gradient hover:scale-105 transition-transform shadow-racing">
          <Tag className="mr-2 h-4 w-4" />
          Nueva Promoción
        </Button>
      </div>

      <Card className="bg-cap-gray-dark/80 border-cap-gray backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-cap-gray-lightest">Promociones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Tag className="h-16 w-16 mx-auto mb-4 text-cap-gray" />
            <p className="text-cap-gray-lightest text-lg mb-2">
              Gestión de Promociones
            </p>
            <p className="text-cap-gray text-sm">
              Esta sección estará disponible próximamente para crear y gestionar promociones especiales.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

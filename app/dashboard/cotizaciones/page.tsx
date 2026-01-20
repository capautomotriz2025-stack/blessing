import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function CotizacionesDashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white mb-2">
          Cotizaciones <span className="text-cap-red">Recibidas</span>
        </h1>
        <p className="text-cap-gray-lightest">
          Revisa y gestiona las solicitudes de cotización
        </p>
      </div>

      <Card className="bg-cap-gray-dark/80 border-cap-gray backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-cap-gray-lightest">Cotizaciones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <FileText className="h-16 w-16 mx-auto mb-4 text-cap-gray" />
            <p className="text-cap-gray-lightest text-lg mb-2">
              Gestión de Cotizaciones
            </p>
            <p className="text-cap-gray text-sm">
              Esta sección estará disponible próximamente para revisar y gestionar las cotizaciones recibidas.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

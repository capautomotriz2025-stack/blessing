import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function ConfiguracionDashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white mb-2">
          Configuración del <span className="text-cap-red">Sitio</span>
        </h1>
        <p className="text-cap-gray-lightest">
          Ajusta las configuraciones generales del sitio web
        </p>
      </div>

      <Card className="bg-cap-gray-dark/80 border-cap-gray backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-cap-gray-lightest">Configuración</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Settings className="h-16 w-16 mx-auto mb-4 text-cap-gray" />
            <p className="text-cap-gray-lightest text-lg mb-2">
              Configuración del Sitio
            </p>
            <p className="text-cap-gray text-sm">
              Esta sección estará disponible próximamente para configurar opciones generales del sitio.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

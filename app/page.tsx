import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Package, 
  Award, 
  Truck, 
  DollarSign,
  CheckCircle2,
  ArrowRight,
  Phone,
  MapPin
} from 'lucide-react';
import { mockProducts } from '@/lib/mock-products';
import { ProductCard } from '@/components/products/ProductCard';

export const metadata = {
  title: 'Inicio - Auto Repuestos Blessing | Repuestos en Honduras',
  description: 'Líderes en la venta de autopartes en Honduras. Calidad, variedad y precios accesibles. Envío a domicilio en Tegucigalpa.',
};

export default function Home() {
  const featuredProducts = mockProducts.slice(0, 4);
  const whatsappNumber = '+50492507107';
  const whatsappMessage = encodeURIComponent('Hola, me interesa obtener más información sobre sus productos.');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blessing-red-600 to-blessing-red-700 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container relative mx-auto px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-black md:text-6xl lg:text-7xl">
              Auto Repuestos <span className="block">Blessing</span>
            </h1>
            <p className="mb-8 text-xl leading-relaxed md:text-2xl">
              Líderes en la venta de autopartes en Honduras
            </p>
            <p className="mb-8 text-lg opacity-90">
              Calidad, variedad y precios accesibles para todos nuestros clientes
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-blessing-red-600 hover:bg-blessing-gray-100" asChild>
                <Link href="/catalogo">
                  Ver Catálogo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white/10"
                asChild
              >
                <a 
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Contactar por WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-black text-blessing-gray-900">
              ¿Por qué elegirnos?
            </h2>
            <div className="mx-auto h-1 w-24 bg-blessing-red-600"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Package,
                title: 'Amplio Stock',
                description: 'Extensa variedad de repuestos siempre disponibles',
              },
              {
                icon: Award,
                title: 'Calidad Garantizada',
                description: 'Productos de marcas reconocidas y confiables',
              },
              {
                icon: Truck,
                title: 'Servicio a Domicilio',
                description: 'Llevamos las autopartes a tu taller de preferencia',
              },
              {
                icon: DollarSign,
                title: 'Precios Accesibles',
                description: 'Calidad superior a precios justos para todos',
              },
            ].map((feature, idx) => (
              <Card key={idx} className="border-blessing-gray-200 text-center transition-shadow hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex justify-center">
                    <div className="rounded-full bg-blessing-red-50 p-4">
                      <feature.icon className="h-8 w-8 text-blessing-red-600" />
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-blessing-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-blessing-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-blessing-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-black text-blessing-gray-900">
              Nuestros Valores
            </h2>
            <div className="mx-auto h-1 w-24 bg-blessing-red-600"></div>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {[
              'Colaboración',
              'Calidad',
              'Integridad',
              'Innovación',
              'Compromiso con el Cliente',
            ].map((value) => (
              <Card key={value} className="border-blessing-gray-200 bg-white text-center">
                <CardContent className="p-6">
                  <CheckCircle2 className="mx-auto mb-3 h-8 w-8 text-blessing-red-600" />
                  <h3 className="font-bold text-blessing-gray-900">{value}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="mb-2 text-4xl font-black text-blessing-gray-900">
                Productos <span className="text-blessing-red-600">Destacados</span>
              </h2>
              <p className="text-blessing-gray-600">
                Algunos de nuestros productos más populares
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/catalogo">
                Ver todos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Ubicación y Contacto */}
      <section className="bg-blessing-gray-900 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-black">
                Visítanos en <span className="text-blessing-red-500">Nuestras Sucursales</span>
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-blessing-red-500" />
                  <div>
                    <h3 className="mb-1 font-bold">Sucursal Principal</h3>
                    <p className="text-blessing-gray-300">
                      Col. Kennedy primera entrada frente al Instituto Técnico Honduras, Tegucigalpa, Honduras
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-blessing-red-500" />
                  <div>
                    <h3 className="mb-1 font-bold">Tornillos y Componentes Eléctricos</h3>
                    <p className="text-blessing-gray-300">
                      Anillo periférico, colonia villa nueva sector, entrada a la Kennedy
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-black">
                Horario de <span className="text-blessing-red-500">Atención</span>
              </h2>
              <div className="space-y-2 text-lg">
                <p className="font-semibold">Lunes a Viernes: 8:00 am - 5:00 pm</p>
                <p className="font-semibold">Sábado: 8:00 am – 4:00 pm</p>
                <p className="mt-6 text-blessing-gray-300">
                  Estamos aquí para ayudarte cuando lo necesites
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-blessing-red-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-4xl font-black">
            ¿Necesitas un repuesto específico?
          </h2>
          <p className="mb-8 text-xl opacity-90">
            Contáctanos y te ayudamos a encontrarlo
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="outline" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blessing-red-600" asChild>
              <Link href="/cotizacion">
                Solicitar Cotización
              </Link>
            </Button>
            <Button 
              size="lg" 
              className="bg-white text-blessing-red-600 hover:bg-blessing-gray-100"
              asChild
            >
              <a 
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="mr-2 h-5 w-5" />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Users, Heart, Award, TrendingUp } from 'lucide-react';

export const metadata = {
  title: 'Quiénes Somos - Auto Repuestos Blessing',
  description: 'Conoce la historia, misión, visión y valores de Auto Repuestos Blessing. Líderes en la venta de autopartes en Honduras.',
};

export default function QuienesSomos() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blessing-red-600 to-blessing-red-700 py-16 text-white">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-5xl font-black md:text-6xl">
            Quiénes <span className="block">Somos</span>
          </h1>
          <p className="text-xl opacity-90">
            Conoce nuestra historia y compromiso con la excelencia
          </p>
        </div>
      </section>

      {/* Historia */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-4xl font-black text-blessing-gray-900">
              Nuestra <span className="text-blessing-red-600">Historia</span>
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-blessing-gray-700">
              <p>
                Autorepuestos Blessing es el resultado de la visión y el esfuerzo incansable de un joven emprendedor, 
                cuya historia es un testimonio de valentía, determinación y fe. Desde muy joven, este visionario soñaba 
                con crear un negocio exitoso de autopartes. Con una mezcla de determinación y convicción, decidió adentrarse 
                en el competitivo mundo de la venta de repuestos, un sector que conocía bien y en el que veía una oportunidad 
                para marcar la diferencia.
              </p>
              <p>
                El nombre «Blessing», que en español significa «bendición», fue elegido por el fundador para su empresa. 
                Este nombre no solo simboliza la gratitud por las oportunidades y desafíos superados en su camino hacia el 
                emprendimiento, sino que también refleja su creencia en el poder de la fe y el trabajo duro. Para él, 
                Autorepuestos Blessing es mucho más que un negocio; es una manifestación tangible de la providencia divina 
                y un recordatorio constante de que, con determinación y confianza en Dios, se pueden alcanzar los sueños.
              </p>
              <p className="text-xl font-bold text-blessing-red-600 italic">
                &ldquo;Porque en Autorepuestos Blessing la calidad no es cara&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="bg-blessing-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-blessing-gray-200">
              <CardContent className="p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-full bg-blessing-red-50 p-3">
                    <Target className="h-8 w-8 text-blessing-red-600" />
                  </div>
                  <h2 className="text-3xl font-black text-blessing-gray-900">Misión</h2>
                </div>
                <p className="leading-relaxed text-blessing-gray-700">
                  Nuestra misión es ser la empresa líder en la venta de autopartes en Honduras, garantizando la satisfacción 
                  de nuestros clientes a través de productos de alta calidad y precios justos. Trabajamos día a día para brindar 
                  un servicio excepcional, apoyados en un equipo experto y apasionado por el sector automotriz, con el objetivo 
                  de mantener la confianza y fidelidad de nuestros clientes mientras contribuimos al correcto funcionamiento y 
                  seguridad de sus vehículos.
                </p>
                <p className="mt-4 leading-relaxed text-blessing-gray-700">
                  Trabajamos arduamente para mantener un amplio inventario que incluya las marcas más destacadas del mercado, 
                  asegurando así la plena satisfacción y lealtad de nuestra clientela.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blessing-gray-200">
              <CardContent className="p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-full bg-blessing-red-50 p-3">
                    <Eye className="h-8 w-8 text-blessing-red-600" />
                  </div>
                  <h2 className="text-3xl font-black text-blessing-gray-900">Visión</h2>
                </div>
                <p className="mb-4 leading-relaxed text-blessing-gray-700">
                  Destacarnos como líderes en el sector automotriz en Honduras, brindando a través de nuestra cadena de tiendas 
                  a nivel nacional una extensa gama de repuestos de calidad garantizada y precios equitativos. Nos esforzamos por 
                  ser la opción preferida de quienes valoran tanto la calidad como la economía al buscar repuestos para sus vehículos.
                </p>
                <p className="leading-relaxed text-blessing-gray-700">
                  Nuestra visión es convertirnos como la empresa más reconocida en la venta de autopartes en toda Centroamérica, 
                  expandiendo nuestra presencia y ofreciendo a nuestros clientes un acceso inigualable a una amplia gama de repuestos 
                  de alta calidad. Nos proponemos liderar el sector automotriz mediante la expansión de nuestra presencia en el mercado.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-black text-blessing-gray-900">
              Nuestros <span className="text-blessing-red-600">Valores</span>
            </h2>
            <div className="mx-auto h-1 w-24 bg-blessing-red-600"></div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Heart,
                title: 'Compromiso con el Cliente',
                description: 'La satisfacción del cliente es nuestra prioridad. Nos dedicamos a entender y atender sus necesidades con un enfoque personalizado.',
              },
              {
                icon: Award,
                title: 'Calidad, Ante Todo',
                description: 'Ofrecemos autopartes de la más alta calidad, garantizando que cada producto cumpla con los estándares más exigentes.',
              },
              {
                icon: Users,
                title: 'Honestidad y Transparencia',
                description: 'Fomentamos relaciones abiertas y sinceras, proporcionando información clara sobre nuestros productos y precios.',
              },
              {
                icon: TrendingUp,
                title: 'Trabajo en Equipo',
                description: 'Creemos en la fuerza del trabajo colaborativo. Nuestro equipo está unido y comprometido en brindar un servicio excepcional.',
              },
              {
                icon: Target,
                title: 'Responsabilidad Social',
                description: 'Nos comprometemos a operar de manera responsable, cuidando el medio ambiente y contribuyendo positivamente a nuestras comunidades.',
              },
              {
                icon: Heart,
                title: 'Pasión por lo que Hacemos',
                description: 'Nos impulsa una verdadera pasión por el sector automotriz. Cada miembro comparte el compromiso por brindar la mejor experiencia.',
              },
            ].map((value, idx) => (
              <Card key={idx} className="border-blessing-gray-200 transition-shadow hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="rounded-full bg-blessing-red-50 p-3 inline-block">
                      <value.icon className="h-6 w-6 text-blessing-red-600" />
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-blessing-gray-900">
                    {value.title}
                  </h3>
                  <p className="text-blessing-gray-600">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciadores */}
      <section className="bg-blessing-red-600 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-8 text-4xl font-black">
              ¿Por qué trabajar con nosotros?
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                'Compromiso con la excelencia',
                'Amplia variedad de marcas',
                'Servicio al cliente excepcional',
                'Innovación constante',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-center gap-3 rounded-lg bg-white/10 p-4 backdrop-blur-sm">
                  <Award className="h-6 w-6" />
                  <span className="text-lg font-semibold">{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xl">
              Trabajar con Auto Repuestos Blessing significa tener acceso a repuestos de alta calidad, 
              una amplia variedad de marcas, un servicio al cliente excepcional y una empresa que está 
              constantemente innovando para satisfacer tus necesidades.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

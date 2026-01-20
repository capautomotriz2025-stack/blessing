import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export function Footer() {
  const whatsappNumber = '+50492507107';
  const email = 'gerencia@inversionessymhn.com';
  const phone = '+50422305466';

  const vendedores = [
    { nombre: 'Allan Palma', telefono: '+50496151932' },
    { nombre: 'Hernán Montoya', telefono: '+50496153437' },
    { nombre: 'Gustavo Solorzano', telefono: '+50496151780' },
    { nombre: 'Gerson Raudales', telefono: '+50495095106' },
    { nombre: 'Marvin Martínez', telefono: '+50495095454' },
    { nombre: 'Nolvin Mondragón', telefono: '+50495094935' },
    { nombre: 'Heber Cerrato', telefono: '+50497626848' },
  ];

  return (
    <footer className="border-t border-blessing-gray-200 bg-blessing-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Información de la Empresa */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blessing-red-600 text-lg font-black text-white">
                B
              </div>
              <div>
                <h3 className="font-black text-blessing-gray-900">
                  Auto Repuestos <span className="text-blessing-red-600">Blessing</span>
                </h3>
              </div>
            </div>
            <p className="mb-4 text-sm text-blessing-gray-600">
              Líderes en la venta de autopartes en Honduras. Calidad, variedad y precios accesibles.
            </p>
            <p className="text-xs font-semibold text-blessing-red-600">
              &ldquo;Porque la calidad no es cara&rdquo;
            </p>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="mb-4 font-bold text-blessing-gray-900">Contacto</h4>
            <div className="space-y-3">
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\+/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-blessing-gray-600 hover:text-blessing-red-600"
              >
                <Phone className="h-4 w-4" />
                <span>{whatsappNumber}</span>
              </a>
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-2 text-sm text-blessing-gray-600 hover:text-blessing-red-600"
              >
                <Phone className="h-4 w-4" />
                <span>{phone}</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 text-sm text-blessing-gray-600 hover:text-blessing-red-600"
              >
                <Mail className="h-4 w-4" />
                <span>{email}</span>
              </a>
            </div>
          </div>

          {/* Ubicación */}
          <div>
            <h4 className="mb-4 font-bold text-blessing-gray-900">Ubicación</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm text-blessing-gray-600">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Sucursal Principal</p>
                  <p>Col. Kennedy primera entrada frente al Instituto Técnico Honduras, Tegucigalpa, Honduras</p>
                </div>
              </div>
              <div className="flex items-start gap-2 text-sm text-blessing-gray-600">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Sucursal Tornillos y Componentes Eléctricos</p>
                  <p>Anillo periférico, colonia villa nueva sector, entrada a la Kennedy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Horarios y Enlaces */}
          <div>
            <h4 className="mb-4 font-bold text-blessing-gray-900">Horario</h4>
            <div className="mb-4 flex items-start gap-2 text-sm text-blessing-gray-600">
              <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <div>
                <p>Lunes a Viernes: 8:00 am - 5:00 pm</p>
                <p>Sábado: 8:00 am – 4:00 pm</p>
              </div>
            </div>
            <div>
              <h5 className="mb-2 text-sm font-semibold text-blessing-gray-900">Enlaces</h5>
              <div className="space-y-1">
                <Link href="/" className="block text-sm text-blessing-gray-600 hover:text-blessing-red-600">
                  Inicio
                </Link>
                <Link href="/quienes-somos" className="block text-sm text-blessing-gray-600 hover:text-blessing-red-600">
                  Quiénes Somos
                </Link>
                <Link href="/catalogo" className="block text-sm text-blessing-gray-600 hover:text-blessing-red-600">
                  Catálogo
                </Link>
                <Link href="/promociones" className="block text-sm text-blessing-gray-600 hover:text-blessing-red-600">
                  Promociones
                </Link>
                <Link href="/cotizacion" className="block text-sm text-blessing-gray-600 hover:text-blessing-red-600">
                  Cotización
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Vendedores */}
        <div className="mt-8 border-t border-blessing-gray-200 pt-8">
          <h4 className="mb-4 text-center font-bold text-blessing-gray-900">Vendedores</h4>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            {vendedores.map((vendedor) => (
              <a
                key={vendedor.telefono}
                href={`https://wa.me/${vendedor.telefono.replace(/\+/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-sm text-blessing-gray-600 hover:text-blessing-red-600"
              >
                <p className="font-semibold">{vendedor.nombre}</p>
                <p className="text-xs">{vendedor.telefono}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-blessing-gray-200 pt-6 text-center">
          <p className="text-sm text-blessing-gray-600">
            © {new Date().getFullYear()} Auto Repuestos Blessing. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

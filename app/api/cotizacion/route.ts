import { NextRequest, NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validar datos requeridos
    if (!data.nombre || !data.email || !data.celular || !data.direccion) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // Formatear productos
    const productosTexto = data.productos && data.productos.length > 0
      ? data.productos.map((p: any) => `- ${p.nombre} x ${p.cantidad} (${new Intl.NumberFormat('es-HN', { style: 'currency', currency: 'HNL' }).format(p.precio)})`).join('\n')
      : 'Ningún producto en el carrito';

    const formasPago: Record<string, string> = {
      efectivo: 'Efectivo',
      transferencia: 'Transferencia',
      'mi-pos': 'Mi Pos',
      'compra-click': 'Compra Click',
    };

    const opciones: Record<string, string> = {
      repuesto: 'Repuesto',
      servicio: 'Servicio',
      ambos: 'Ambos',
    };

    // Crear contenido del email
    const emailContent = `
Nueva Solicitud de Cotización

INFORMACIÓN DE CONTACTO:
Nombre: ${data.nombre}
Email: ${data.email}
Celular: ${data.celular}
RTN: ${data.rtn || 'No proporcionado'}
Dirección: ${data.direccion}
${data.detallarISV ? '✓ Solicita detalle de I.S.V.' : ''}

FORMA DE PAGO:
${formasPago[data.formaPago] || data.formaPago}

INFORMACIÓN DEL VEHÍCULO:
Marca: ${data.marca}
Modelo: ${data.modelo}
Año: ${data.ano}
Opción: ${opciones[data.opcion] || data.opcion}

PRODUCTOS EN EL CARRITO:
${productosTexto}

${data.productos && data.productos.length > 0 ? `TOTAL: ${new Intl.NumberFormat('es-HN', { style: 'currency', currency: 'HNL' }).format(data.total)}` : ''}

DESCRIPCIÓN:
${data.descripcion}

---
Este email fue enviado desde el formulario de cotización de Auto Repuestos Blessing.
`;

    // Enviar email
    await sendEmail({
      to: 'gerencia@inversionessymhn.com',
      subject: `Nueva Cotización - ${data.nombre}`,
      html: emailContent.replace(/\n/g, '<br>'),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error al procesar cotización:', error);
    return NextResponse.json(
      { error: 'Error al procesar la cotización' },
      { status: 500 }
    );
  }
}

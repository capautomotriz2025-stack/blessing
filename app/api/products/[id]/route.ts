import { NextResponse } from 'next/server';
import { mockProducts } from '@/lib/mock-products';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const product = mockProducts.find((p) => p.id === params.id);
    
    if (!product) {
      return NextResponse.json(
        { error: 'Producto no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener el producto' },
      { status: 500 }
    );
  }
}

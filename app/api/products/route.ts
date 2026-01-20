import { NextResponse } from 'next/server';
import { mockProducts } from '@/lib/mock-products';

export async function GET() {
  try {
    return NextResponse.json(mockProducts);
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener productos' },
      { status: 500 }
    );
  }
}

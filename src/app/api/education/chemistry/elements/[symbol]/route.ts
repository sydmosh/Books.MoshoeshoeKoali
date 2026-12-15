import { NextRequest, NextResponse } from 'next/server';
import { getElementBySymbol, getElementByAtomicNumber } from '@/lib/chemistry-db';

interface Context {
  params: Promise<{ symbol: string }>;
}

export async function GET(request: NextRequest, { params }: Context) {
  try {
    const { symbol } = await params;
    
    // Check if symbol is an atomic number
    const num = parseInt(symbol, 10);
    const element = !isNaN(num) ? getElementByAtomicNumber(num) : getElementBySymbol(symbol);

    if (!element) {
      return NextResponse.json(
        { success: false, error: `Element '${symbol}' not found` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: element,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch element details', message: error?.message },
      { status: 500 }
    );
  }
}

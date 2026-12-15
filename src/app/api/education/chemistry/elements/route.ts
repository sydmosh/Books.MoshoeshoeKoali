import { NextRequest, NextResponse } from 'next/server';
import { getAllElements, searchElements, getElementsByCategory } from '@/lib/chemistry-db';
import { ElementCategory } from '@/types/chemistry';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const category = searchParams.get('category');
    const period = searchParams.get('period');

    let elements = getAllElements();

    if (query) {
      elements = searchElements(query);
    } else if (category && category !== 'all') {
      elements = getElementsByCategory(category as ElementCategory);
    }

    if (period) {
      const periodNum = parseInt(period, 10);
      if (!isNaN(periodNum)) {
        elements = elements.filter(e => e.period === periodNum);
      }
    }

    return NextResponse.json({
      success: true,
      count: elements.length,
      data: elements,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch elements', message: error?.message },
      { status: 500 }
    );
  }
}

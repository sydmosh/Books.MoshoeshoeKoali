import { NextRequest, NextResponse } from 'next/server';
import { getAllMathFormulas, getGeometryShapes } from '@/lib/mathematics-db';

export async function GET(request: NextRequest) {
  try {
    const formulas = getAllMathFormulas();
    const shapes = getGeometryShapes();

    return NextResponse.json({
      success: true,
      data: {
        formulas,
        shapes,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch math formulas', message: error?.message },
      { status: 500 }
    );
  }
}

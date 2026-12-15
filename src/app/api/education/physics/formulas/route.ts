import { NextRequest, NextResponse } from 'next/server';
import { getAllFormulas, getAllConstants } from '@/lib/physics-db';

export async function GET(request: NextRequest) {
  try {
    const formulas = getAllFormulas();
    const constants = getAllConstants();

    return NextResponse.json({
      success: true,
      data: {
        formulas,
        constants,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch physics formulas', message: error?.message },
      { status: 500 }
    );
  }
}

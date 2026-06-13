import { NextResponse } from 'next/server';
import { clickStation } from '@/lib/radio-browser';

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ uuid: string }> }
) {
  const { uuid } = await params;

  if (!uuid || uuid.length < 10) {
    return NextResponse.json(
      { success: false, error: 'معرف المحطة غير صالح' },
      { status: 400 }
    );
  }

  try {
    const result = await clickStation(uuid);

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'فشل تسجيل التشغيل' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        url: result.url,
        name: result.name,
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'فشل تسجيل التشغيل' },
      { status: 500 }
    );
  }
}

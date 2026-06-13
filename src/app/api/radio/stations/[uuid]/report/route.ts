import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const reportSchema = z.object({
  reason: z.enum(['broken-stream', 'wrong-category', 'inappropriate', 'wrong-info', 'other']),
  details: z.string().max(500).optional(),
});

export async function POST(
  request: NextRequest,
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
    const body = await request.json();
    const validated = reportSchema.parse(body);

    // في الإنتاج: حفظ البلاغ في قاعدة البيانات
    console.log('Station report:', { uuid, ...validated });

    return NextResponse.json({
      success: true,
      message: 'تم استلام البلاغ بنجاح، شكرًا لك',
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'بيانات البلاغ غير صالحة' },
      { status: 400 }
    );
  }
}

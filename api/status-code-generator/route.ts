import { NextRequest, NextResponse } from 'next/server';

export default function handler(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  const status = Number(code);
  if (code && Number.isInteger(status) && status >= 100 && status <= 599) {
    return new NextResponse(`Status ${code}`, { status });
  }
  return new NextResponse('Provide ?code=XX', { status: 200 });
}

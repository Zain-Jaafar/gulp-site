import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const EMAILS_FILE = path.join(process.cwd(), 'emails.txt');

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  const token = authHeader.slice(7);
  const adminToken = process.env.ADMIN_TOKEN;

  if (!adminToken || token !== adminToken) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  try {
    const content = await fs.readFile(EMAILS_FILE, 'utf-8');
    return new NextResponse(content, {
      headers: { 'Content-Type': 'text/plain' },
    });
  } catch {
    return new NextResponse('No emails found', { status: 404 });
  }
}

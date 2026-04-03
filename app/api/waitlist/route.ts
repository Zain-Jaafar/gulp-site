import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const EMAILS_FILE = path.join(process.cwd(), 'emails.txt');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = body.email?.toLowerCase().trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    let existingEmails: string[] = [];
    try {
      const content = await fs.readFile(EMAILS_FILE, 'utf-8');
      existingEmails = content.split('\n').filter(e => e.trim());
    } catch {
      existingEmails = [];
    }

    if (existingEmails.includes(email)) {
      return NextResponse.json(
        { error: 'This email is already on the waitlist' },
        { status: 409 }
      );
    }

    await fs.appendFile(EMAILS_FILE, email + '\n');

    return NextResponse.json({ message: 'Successfully joined the waitlist!' });
  } catch {
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

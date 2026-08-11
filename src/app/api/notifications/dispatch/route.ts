import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, channel, subscriptionName, amount, currency } = body;

    // Simulate robust dispatch logging
    console.log(`[DISPATCH] Sent ${channel} alert for ${subscriptionName} (${currency} ${amount}) to ${email || 'user'}`);

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      message: `Alert dispatched to ${email || 'channel'} successfully.`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to process notification dispatch request' },
      { status: 500 }
    );
  }
}

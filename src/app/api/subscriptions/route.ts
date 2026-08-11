import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { INITIAL_SUBSCRIPTIONS } from '@/lib/mock-data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const status = searchParams.get('status');

    let results = [...INITIAL_SUBSCRIPTIONS];

    // Try fetching from Prisma SQLite DB if records exist
    try {
      const dbSubs = await prisma.subscription.findMany({
        include: { category: true, paymentMethod: true },
      });
      if (dbSubs && dbSubs.length > 0) {
        results = dbSubs.map((s: any) => ({
          id: s.id,
          name: s.name,
          description: s.description || undefined,
          amount: s.amount,
          currency: s.currency,
          billingCycle: s.billingCycle as any,
          startDate: s.startDate.toISOString().split('T')[0],
          nextPaymentDate: s.nextPaymentDate.toISOString().split('T')[0],
          status: s.status as any,
          autoRenew: s.autoRenew,
          logoUrl: s.logoUrl || undefined,
          notes: s.notes || undefined,
          categoryId: s.categoryId,
          categoryName: s.category?.name || 'General',
          paymentMethodId: s.paymentMethodId || undefined,
          reminderDays: [7, 1],
          createdAt: s.createdAt.toISOString(),
          updatedAt: s.updatedAt.toISOString(),
        }));
      }
    } catch (dbErr) {
      console.warn('Prisma DB fallback to initial dataset');
    }

    if (category) {
      results = results.filter(s => s.categoryId === category);
    }
    if (status) {
      results = results.filter(s => s.status === status);
    }
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(s => s.name.toLowerCase().includes(q) || s.notes?.toLowerCase().includes(q));
    }

    return NextResponse.json({
      success: true,
      total: results.length,
      data: results,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.amount) {
      return NextResponse.json({ success: false, error: 'Subscription name and amount are required' }, { status: 400 });
    }

    const newSub = {
      id: 'sub-' + Date.now(),
      name: body.name,
      amount: parseFloat(body.amount),
      currency: body.currency || 'INR',
      billingCycle: body.billingCycle || 'MONTHLY',
      startDate: body.startDate || new Date().toISOString().split('T')[0],
      nextPaymentDate: body.nextPaymentDate || new Date().toISOString().split('T')[0],
      status: 'ACTIVE',
      autoRenew: body.autoRenew ?? true,
      categoryId: body.categoryId || 'cat-1',
      reminderDays: body.reminderDays || [7, 1],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, data: newSub }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

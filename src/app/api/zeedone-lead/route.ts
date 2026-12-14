import { NextRequest, NextResponse } from 'next/server';

const ZEEDONE_URL = (process.env.ZEEDONE_URL || process.env.ZEEDONE_BASE_URL || 'https://app.zeedone.com').replace(
  /\/+$/,
  ''
);
const ZEEDONE_API_KEY = process.env.ZEEDONE_API_KEY || '444|4beo44AHtWZ2UfUNQc8IFrjpeLLDiBvKP2STLZGw';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = String(body.name || '').trim();
    const rawMobile = String(body.mobile || body.phone || '').trim();
    const mobile = rawMobile ? rawMobile.replace(/\D/g, '') : '';
    const email = String(body.email || '').trim();
    const category = String(body.category || '').trim();
    const currentChannel = String(body.currentChannel || '').trim();
    const callTime = String(body.callTime || '').trim();
    const identifier = 'website:landing_page';
    const source = 'Caartzee Landing';

    if (!name && !mobile && !email) {
      return NextResponse.json(
        { success: false, message: 'Please provide your name and a 10-digit mobile number or email.' },
        { status: 400 }
      );
    }

    if (rawMobile && !/^\d{10}$/.test(mobile)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    const leadName = name || (email ? email.split('@')[0] : `Caartzee Lead (${mobile})`);

    const summaryParts = [
      category ? `Category: ${category}` : '',
      currentChannel ? `Current Channel: ${currentChannel}` : '',
      callTime ? `Best Time: ${callTime}` : '',
      `Source Page: /landing (${identifier})`,
    ].filter(Boolean);

    const customFields: Record<string, string> = {};
    if (category) customFields.field_74 = category;
    if (currentChannel) customFields.field_75 = currentChannel;
    if (callTime) customFields.field_76 = callTime;

    const payload: Record<string, unknown> = {
      name: leadName,
      ...(mobile ? { mobile } : {}),
      ...(email ? { email } : {}),
      ...(category ? { category } : {}),
      ...(currentChannel ? { currentChannel } : {}),
      ...(callTime ? { callTime } : {}),
      source,
      identifier,
      state: 'Tamil Nadu',
      country: 'India',
      category_id: 19, // Caartzee
      message: summaryParts.join(' | '),
      ...customFields,
      ...(Object.keys(customFields).length > 0 ? { custom_fields_data: customFields } : {}),
    };

    const res = await fetch(`${ZEEDONE_URL}/api/v1/integration/lead`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-API-Key': ZEEDONE_API_KEY,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    const createdId = data?.data?.id ?? data?.id;

    if (!res.ok || !createdId) {
      return NextResponse.json(
        {
          success: false,
          message: data?.message || 'Could not submit your request right now. Please try again.',
          errors: data?.errors || null,
        },
        { status: res.ok ? 502 : res.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Your demo request has been received! Our Tamil Nadu team will reach out shortly.',
      data,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Network error while submitting your request. Please try again.' },
      { status: 500 }
    );
  }
}

// src/call/call.api.ts
import { http } from '@/apis/client';

interface TokenResponse {
  success: boolean;
  token: string;
  identity: string;
}

export async function fetchTwilioToken(signal?: AbortSignal): Promise<string> {
  console.log('[Twilio] → Fetching browser token...');

  try {
    const { data: body } = await http.get<TokenResponse>(
      '/admin/calls/browser-token',
      { signal, skipSuccessToast: true, skipErrorToast: true },
    );

    console.log('[Twilio] ← Token response received', {
      success: body?.success,
      hasToken: !!body?.token,
      tokenLength: body?.token?.length ?? 0,
      identity: body?.identity,
    });

    if (!body?.token) {
      console.error('[Twilio] ✗ Token missing in response', body);
      throw new Error('Token not received in response');
    }

    return body.token;
  } catch (err) {
    console.error('[Twilio] ✗ Token fetch failed', err);
    throw err;
  }
}
import { http as mock, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import type { Session } from '@/auth/auth.types';
import { useSessionStore } from '@/auth/session-store';
import { server } from '@/mocks/server';
import { apiUrl } from '@/mocks/utils';

import { ApiError } from './api-error';
import { http } from './http';

const session: Session = {
  token: 'secret-token',
  admin: {} as Session['admin'],
  isSuperadmin: true,
  permissions: [],
};

/** The ApiError a request rejects with. */
async function rejectionOf(request: Promise<unknown>): Promise<ApiError> {
  try {
    await request;
  } catch (error) {
    if (error instanceof ApiError) return error;
    throw error;
  }
  throw new Error('Expected the request to fail');
}

describe('http', () => {
  it("sends the signed-in admin's token", async () => {
    useSessionStore.setState({ session });
    let authorization: string | null = null;
    server.use(
      mock.get(apiUrl('/probe'), ({ request }) => {
        authorization = request.headers.get('Authorization');
        return HttpResponse.json({ data: null });
      }),
    );

    await http.get('/probe');

    expect(authorization).toBe('Bearer secret-token');
  });

  it('rejects an HTTP 200 refusal as a business error', async () => {
    server.use(
      mock.post(apiUrl('/probe'), () =>
        HttpResponse.json({ message: 'Incorrect password', status: 'failure', statusCode: '400' }),
      ),
    );

    expect(await rejectionOf(http.post('/probe'))).toMatchObject({
      kind: 'business',
      status: 200,
      message: 'Incorrect password',
    });
  });

  it('collects validation messages from `data` or `errors`', async () => {
    server.use(
      mock.post(apiUrl('/data-bag'), () =>
        HttpResponse.json(
          {
            message: 'Validation failed',
            status: 'failure',
            statusCode: '400',
            data: { email: ['Taken.', 'Other.'] },
          },
          { status: 400 },
        ),
      ),
      mock.post(apiUrl('/errors-bag'), () =>
        HttpResponse.json(
          { message: 'Validation failed', errors: { amount: ['Too small.'] } },
          { status: 422 },
        ),
      ),
    );

    expect(await rejectionOf(http.post('/data-bag'))).toMatchObject({
      kind: 'http',
      status: 400,
      message: 'Validation failed',
      fieldErrors: { email: 'Taken.' },
    });
    expect(await rejectionOf(http.post('/errors-bag'))).toMatchObject({
      status: 422,
      fieldErrors: { amount: 'Too small.' },
    });
  });

  it('ends the session when the API rejects the token', async () => {
    useSessionStore.setState({ session });
    server.use(
      mock.get(apiUrl('/probe'), () => HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })),
    );

    expect(await rejectionOf(http.get('/probe'))).toMatchObject({ kind: 'http', status: 401 });
    expect(useSessionStore.getState().session).toBeNull();
  });

  it('keeps the session when a 401 refuses one action rather than the token', async () => {
    useSessionStore.setState({ session });
    server.use(
      mock.get(apiUrl('/probe'), () =>
        HttpResponse.json(
          { message: "You don't have required permission.", status: 'failure', statusCode: '401' },
          { status: 401 },
        ),
      ),
    );

    await rejectionOf(http.get('/probe'));

    expect(useSessionStore.getState().session).toEqual(session);
  });

  it('reports a request that got no response', async () => {
    server.use(mock.get(apiUrl('/probe'), () => HttpResponse.error()));

    expect(await rejectionOf(http.get('/probe'))).toMatchObject({ kind: 'network', status: undefined });
  });
});

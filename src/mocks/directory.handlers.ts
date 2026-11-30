// src/mocks/directory.handlers.ts
import { http, HttpResponse } from 'msw';
import {
  USERS_FIXTURE,
  RIDES_FIXTURE,
  SUMMARY_FIXTURE,
  FUNNEL_FIXTURE,
  GROWTH_FIXTURE,
  RECENT_USERS_FIXTURE,
  RECENT_ACTIVITIES_FIXTURE,
} from './fixtures/directory.fixtures';

export const directoryHandlers = [
  // ==========================================
  // 1. User Analytics Endpoints
  // ==========================================

  // Summary
  http.get('*/admin/rider-analytics/summary', () => {
    return HttpResponse.json({ data: SUMMARY_FIXTURE });
  }),

  // Funnel
  http.get('*/admin/rider-analytics/funnel', () => {
    return HttpResponse.json({ data: FUNNEL_FIXTURE });
  }),

  // Growth
  http.get('*/admin/rider-analytics/growth', () => {
    return HttpResponse.json({ data: GROWTH_FIXTURE });
  }),

  // Recent Users
  http.get('*/admin/rider-analytics/recent-users', () => {
    return HttpResponse.json({ data: { users: RECENT_USERS_FIXTURE } });
  }),

  // Recent Activities
  http.get('*/admin/rider-analytics/activities', () => {
    return HttpResponse.json({ data: { activities: RECENT_ACTIVITIES_FIXTURE } });
  }),

  // ==========================================
  // 2. Directory (Users) Endpoints
  // ==========================================

  // Users List (with filters)
  http.get('*/admin/riders/directory', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const perPage = parseInt(url.searchParams.get('per_page') || '10', 10);
    const query = url.searchParams.get('search_key')?.toLowerCase();
    const device = url.searchParams.get('device_type');
    const statuses = url.searchParams.getAll('status[]');
    const statusSingle = url.searchParams.get('status');

    let filtered = [...USERS_FIXTURE];

    if (query) {
      filtered = filtered.filter(
        (u) =>
          u.first_name?.toLowerCase().includes(query) ||
          u.last_name?.toLowerCase().includes(query) ||
          u.email?.toLowerCase().includes(query) ||
          u.unique_id?.toLowerCase().includes(query)
      );
    }

    if (device) {
      filtered = filtered.filter((u) => u.device_type === device);
    }

    if (statusSingle) {
      filtered = filtered.filter((u) => u.status_key === statusSingle);
    } else if (statuses.length > 0) {
      filtered = filtered.filter((u) => statuses.includes(u.status_key));
    }

    const total = filtered.length;
    const startIndex = (page - 1) * perPage;
    const paginated = filtered.slice(startIndex, startIndex + perPage);

    return HttpResponse.json({
      data: paginated,
      total_records: total,
      total_android_users: USERS_FIXTURE.filter((u) => u.device_type === 'android').length,
      total_ios_users: USERS_FIXTURE.filter((u) => u.device_type === 'ios').length,
      current_page: page,
      last_page: Math.ceil(total / perPage),
      has_more_pages: startIndex + perPage < total,
    });
  }),

  // Single User Details
  http.get('*/admin/riders/:userId/personal-details', ({ params }) => {
    const user = USERS_FIXTURE.find((u) => u.id.toString() === params.userId);
    if (!user) return new HttpResponse(null, { status: 404 });

    // Adding mock stats for details page
    return HttpResponse.json({
      data: {
        ...user,
        referral_code: 'XVIHT04',
        wallet_balance: user.wallet_balance,
        activity: {
          last_app_open_at: user.last_app_open_at,
          last_ride_booked_at: '2026-11-28T10:00:00Z',
          last_ride_completed_at: '2026-11-28T11:00:00Z',
          last_wallet_top_up_at: '2026-11-20T09:00:00Z',
          last_notification_opened_at: '2026-11-29T15:00:00Z',
          total_rides: 75,
          completed_rides: 70,
          cancelled_rides: 5,
          monthly_ride_count: 6,
        },
      },
    });
  }),

  // ==========================================
  // 3. Ride History Endpoints
  // ==========================================

  // Ride Bookings list
  http.get('*/admin/riders/:riderId/ride-bookings', ({ request }) => {
    const url = new URL(request.url);
    const tab = url.searchParams.get('tab') || 'all';
    const search = url.searchParams.get('search')?.toLowerCase();

    let filtered = [...RIDES_FIXTURE];

    if (tab !== 'all') {
      const statusMap: Record<string, string> = {
        completed: 'Complete',
        cancelled: 'Cancelled',
        refunded: 'Refunded',
        no_show: 'No-show',
      };
      const targetStatus = statusMap[tab];
      if (targetStatus) {
        filtered = filtered.filter((r) => r.status === targetStatus);
      }
    }

    if (search) {
      filtered = filtered.filter(
        (r) =>
          r.id.toLowerCase().includes(search) ||
          r.pickupLocation.toLowerCase().includes(search) ||
          r.dropoffLocation.toLowerCase().includes(search)
      );
    }

    return HttpResponse.json({
      data: filtered,
      has_more_pages: false,
    });
  }),

  // Ride Details single
  http.get('*/admin/riders/:riderId/ride-bookings/:rideId/details', ({ params }) => {
    const ride = RIDES_FIXTURE.find((r) => r.id === params.rideId);
    if (!ride) return new HttpResponse(null, { status: 404 });

    // Return in the structure expected by mapRideDetails
    return HttpResponse.json({
      data: {
        ride: {
          distance_km: 20,
          fare_total: ride.fare.total,
        },
        payment: {
          method: ride.paidVia,
          base_fare_before_discount: ride.fare.baseFare,
          waiting_charge: ride.fare.waitingCharges,
          discount_amount: ride.fare.discounts,
          hst: ride.fare.hst,
          amount_paid: ride.fare.total,
          transaction_ref: ride.transactionId,
          hst_percent: 0,
        },
        timeline: [
          { kind: 'pickup', arrived_at: '2026-10-22T13:55:00Z', completed_at: '2026-10-22T14:00:00Z' },
          { kind: 'dropoff', completed_at: '2026-10-22T14:45:00Z' },
        ],
        cancellation: ride.cancellation
          ? {
              cancelled_by: ride.cancellation.cancelledBy?.toLowerCase(),
              cancelled_at: '2026-10-22T14:00:00Z',
              cancellation_fee: ride.cancellation.cancellationFee,
              refund_amount: ride.cancellation.refundAmount,
              refund_to: ride.cancellation.refundMethod,
              refund_status: ride.cancellation.refundStatus,
              refund_ref: ride.cancellation.refundId,
              note: ride.cancellation.message,
            }
          : undefined,
      },
    });
  }),

  // Wallet endpoints (mock for modal)
  http.get('*/admin/riders/:riderId/wallet/summary', () => {
    return HttpResponse.json({
      data: {
        balance: '340.50',
        currency: 'CAD',
        pending_top_up: null,
      },
    });
  }),

  http.get('*/admin/riders/:riderId/wallet/transactions', () => {
    return HttpResponse.json({
      data: {
        items: [
          {
            id: 'TXN-0001',
            kind: 'topup',
            title: 'Wallet Top-up',
            status: 'completed',
            amount: '100.00',
            display_amount: '100.00',
            method: 'Card',
            booking_reference: null,
            occurred_at: '2026-11-20T09:00:00Z',
            memo: null,
          },
        ],
        page: 1,
        limit: 20,
        has_more: false,
      },
    });
  }),

  // Account status mutation
  http.patch('*/admin/riders/:riderId/account-status', async ({ request }) => {
    const formData = await request.formData();
    return HttpResponse.json({
      message: 'User status updated successfully',
      status: 'success',
      statusCode: '200',
      data: {
        user_id: 162,
        status: formData.get('status'),
        blocked_till: null,
        status_reason: null,
      },
    });
  }),

  // Adjust funds mutation
  http.post('*/admin/wallet-adjustments/rider/:riderId', async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({
      message: 'Funds adjusted successfully',
      data: body,
    });
  }),
];
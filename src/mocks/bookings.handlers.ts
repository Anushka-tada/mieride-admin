// src/mocks/bookings.handlers.ts
import { delay, http, HttpResponse } from 'msw';

import type { BookingGroup } from '@/types/booking-group.types';

import { authError } from './auth.handlers';
import { generateBookingGroups, torontoDate } from './fixtures/booking-groups';
import { apiUrl, readBody } from './utils';

/**
 * Mock of the group endpoints, answering as the real ones do (BookingApiController@
 * getAllBookingsGroupedByGroup / getUpcomingBookingGroupDates, ported 1:1): Laravel's validation,
 * its paging keys, groups sorted by their earliest booking — and, like the real API, no search and a
 * `booking_city` that is validated but not applied.
 */

let groups: BookingGroup[] | undefined;

function allGroups(): BookingGroup[] {
  groups ??= generateBookingGroups();
  return groups;
}

function groupsOfType(groupType: unknown): BookingGroup[] {
  const today = torontoDate(0);
  const tomorrow = torontoDate(1);
  return allGroups().filter((group) => {
    const date = group[0]?.booking_date ?? '';
    if (groupType === 'current') return date >= today && date <= tomorrow;
    if (groupType === 'upcoming') return date > tomorrow;
    return date >= today;
  });
}

function validationFail(errors: Record<string, string[]>) {
  return HttpResponse.json(
    { message: 'Validation Fail', status: 'failure', statusCode: '400', data: errors },
    { status: 400 },
  );
}

const isBlank = (value: unknown) => value === undefined || value === null || value === '';

/** Carbon's format('j M Y'): "2026-09-05" → "5 Sep 2026". */
function laravelViewDate(payloadDate: string): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
      .formatToParts(new Date(`${payloadDate}T00:00:00Z`))
      .map((part) => [part.type, part.value]),
  );
  return `${parts.day} ${parts.month} ${parts.year}`;
}

export const bookingHandlers = [
  http.post(apiUrl('/admin/groups/search'), async ({ request }) => {
    await delay();
    const authFailure = authError(request);
    if (authFailure) return authFailure;

    const body = await readBody(request);
    const errors: Record<string, string[]> = {};
    const pageNo = isBlank(body.page_no) ? 1 : Number(body.page_no);
    const perPage = isBlank(body.per_page) ? 10 : Number(body.per_page);
    if (!Number.isInteger(pageNo) || pageNo < 1) errors.page_no = ['The page no field must be an integer.'];
    if (!Number.isInteger(perPage) || perPage < 1 || perPage > 100) {
      errors.per_page = ['The per page field must be between 1 and 100.'];
    }
    if (!isBlank(body.group_type) && !['current', 'upcoming'].includes(String(body.group_type))) {
      errors.group_type = ['The selected group type is invalid.'];
    }
    if (!isBlank(body.booking_city) && !['thunder_bay', 'ontario'].includes(String(body.booking_city))) {
      errors.booking_city = ['The selected booking city is invalid.'];
    }
    if (Object.keys(errors).length > 0) return validationFail(errors);

    const date = isBlank(body.booking_date) ? null : String(body.booking_date);
    const matching = groupsOfType(body.group_type)
      .filter((group) => date === null || group[0]?.booking_date === date)
      .sort((a, b) => {
        const earliest = (group: BookingGroup) =>
          Math.min(
            ...group.map((booking) => Date.parse(`${booking.booking_date}T${booking.booking_time}:00Z`)),
          );
        return earliest(a) - earliest(b);
      });

    const lastPage = Math.max(Math.ceil(matching.length / perPage), 1);
    return HttpResponse.json({
      message: 'Bookings groups fetched successfully',
      status: 'success',
      statusCode: '200',
      data: {
        total_records: matching.length,
        current_page: pageNo,
        total_pages: lastPage,
        last_page: lastPage,
        has_more_pages: pageNo < lastPage,
        data: matching.slice((pageNo - 1) * perPage, pageNo * perPage),
      },
    });
  }),

  http.post(apiUrl('/admin/groups/upcoming-dates'), async ({ request }) => {
    await delay();
    const authFailure = authError(request);
    if (authFailure) return authFailure;

    const { group_type: groupType } = await readBody(request);
    if (!isBlank(groupType) && !['current', 'upcoming'].includes(String(groupType))) {
      return validationFail({ group_type: ['The selected group type is invalid.'] });
    }
    const dates = [...new Set(groupsOfType(groupType).map((group) => group[0]?.booking_date ?? ''))].sort();
    return HttpResponse.json({
      message: 'Booking group dates fetched successfully',
      status: 'success',
      statusCode: '200',
      data: dates.map((payloadDate) => ({ viewDate: laravelViewDate(payloadDate), payloadDate })),
    });
  }),
];

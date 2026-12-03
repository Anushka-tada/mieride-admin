import type { RequestHandler } from 'msw';

import { authHandlers } from './auth.handlers';
import { bookingHandlers } from './bookings.handlers';
import { provinceHandlers } from './provinces.handlers';
import { rideCategoryHandlers } from './ride-categories.handlers';
import { pricingModelHandlers } from './pricing-model.handlers';
import { serviceAreaHandlers } from './service-areas.handlers';
import { driverSettingsHandlers } from './driver-settings.handlers';
import { currentGroupHandlers } from './current-group.handlers';
import { assignedHandlers } from './assigned.handlers';
import { acceptedHandlers } from './accepted.handlers';
import { dispatchHandlers } from './dispatch.handlers';
import { cancellationHandlers } from './cancellation.handlers';
import { interacETransferHandlers } from './interac-e-transfer.handlers';
import { quickDepositHandlers } from './quick-deposit.handlers';
import { emailHandlers } from './email.handlers';
import { geoDealsHandlers } from './geo-deals.handlers';
import { supportHandlers } from './support.handlers';
import { aiHandlers } from './ai.handlers';
import { directoryHandlers } from './directory.handlers';
import { driverAvailabilityHandlers } from './driver-availability.handlers';
import { outOfAreaHandlers } from './out-of-area.handlers';
import { driverPayoutsHandlers } from './driver-payouts.handlers';
import { driverDirectoryHandlers } from './driver-directory.handlers';

/**
 * Every mock API handler. They answer in the browser when VITE_API_MOCKING=enabled, and in tests.
 *
 * The mocks imitate the backend, so they are grouped like the backend's endpoints, one file per
 * resource (not per page). To mock an endpoint that isn't ready: add `<resource>.handlers.ts` here,
 * answer with exactly the body the real API will send, and list its handlers below.
 */
export const handlers: RequestHandler[] = [
  ...authHandlers,
  ...provinceHandlers,
  ...rideCategoryHandlers,
  ...pricingModelHandlers,
  ...serviceAreaHandlers,
  ...driverSettingsHandlers,
  ...currentGroupHandlers,
  ...bookingHandlers,
  ...assignedHandlers,
  ...acceptedHandlers,
  ...dispatchHandlers,
  ...cancellationHandlers,
  ...interacETransferHandlers,
  ...quickDepositHandlers,
  ...emailHandlers,
  ...geoDealsHandlers,
  ...supportHandlers,
  ...aiHandlers,
  ...directoryHandlers,
  ...driverAvailabilityHandlers,
  ...outOfAreaHandlers,
  ...driverPayoutsHandlers,
  ...driverDirectoryHandlers,
];

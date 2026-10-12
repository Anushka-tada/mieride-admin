# Backend work the Workspace → Bookings screens still need

Written for: the NestJS backend team working on `mieride-backend`.

Everything in Workspace → Bookings is now drawn and wired against the new dispatch
(`/admin/ride-routes/**`, `/admin/ride-bookings/**`). This is the list of places where the design
asks for something the API does not send or cannot do, with what each one blocks and what the
frontend does in the meantime. Nothing below was worked around by inventing data: where a figure is
missing, the screen prints `--` or leaves the control out.

Ordered by how much of the design each one blocks.

---

## 1. The driver picker on Manual Ride Assignment is empty

**Endpoint** `GET /admin/ride-routes/:id/assignment`
**Today** `route.presenter.ts:401` returns `drivers: []`, hard-coded.

The design's left pane has three tabs over different column sets:

| Tab               | Columns the design draws                                                          |
| ----------------- | --------------------------------------------------------------------------------- |
| ELAYA Matches     | Driver · Vehicle No. · **Pickup Proximity** (`4.1 Km • 9 min`) · Total Rides      |
| Available Drivers | Driver · **Start City** · **Ride Preferences** · **Distance Range** · Total Rides |
| All Drivers       | Driver · Vehicle No. · …                                                          |

None of it arrives. **Blocks**: the two ELAYA tabs entirely, and the proximity/preference columns on
all three.

**Meantime**: the picker's All Drivers tab reads the ported `POST /admin/drivers/search` with
`status: 'approved'` and shows Driver / Vehicle No. / **Vehicle Capacity** / Start City — the
capacity comes from `drivers.vehicle_size`, which that search already returns. **Total Rides is
the one column of that tab still missing**, because it is not on the driver row. The route can be
assigned today. The other two tabs say so in plain words instead of showing an empty table.

**Asked for**: `drivers` on the assignment panel, as a page, with `proximity_km`, `proximity_minutes`,
`start_city`, `ride_preferences[]`, `distance_range_km` and `total_rides` — the first two relative to
the route's first pickup. The tables behind them exist (`ride_driver_availabilities`,
`driver_preferences`).

## 2. A route's stops carry no rider and no ride type

**Endpoint** `GET /admin/ride-routes` and `GET /admin/ride-routes/:id` → `toStop()`
**Today** a stop is `{id, booking_id, kind, position, address, scheduled_at, driver_state,
rider_state, arrived_at, completed_at}`.

Three screens print the rider's avatar, unique id and name on every stop row, plus that booking's
ride-type chip and seat count:

- Manual / Assigned / Accepted / Missed — the expanded route
- Enroute Details — the stop table
- Add to Route — the stop list

**Meantime**: those rows show the booking id, the address and the time. No empty avatars.

**Asked for**: on each stop, `rider: {name, unique_id, image}`, `ride_type`, `accent`, `passengers`.
It is one join per route the list already loads.

## 3. The Completed tab has no Earning Status

**Endpoint** `GET /admin/ride-routes?state=completed`
**Today** `Route` carries `driver_pay` and the driver's extras, but not the rider total, so no
profit verdict can be computed from a row.

The design's column is `Profit Ride +$10.00` / `Loss Ride -$10.00` / `Break-even Ride`. The verdict
exists on `GET /admin/ride-routes/:id/settlement` (`score`), one route at a time.

**Meantime**: the column shows the driver payout, and the verdict appears on Complete Ride Details.

**Asked for**: `score: {verdict, margin}` on a completed route in the list, or a `rider_total` on
the route so the client can derive it the way the assignment screen does.

## 4. The attempt ceiling is not on a route

**Endpoint** `GET /admin/ride-routes?state=offered`
The Assigned tab's Schedule badge reads `Attempt 2 of 3` in the design. `attempts_of` is on the
assignment panel (per route), not on the list row.

**Meantime**: the badge prints `Attempt 2`. A hard-coded `of 3` would be believed.

**Asked for**: `attempts_of` on the route, or a settings endpoint the client can read once.

## 5. Nothing notifies a driver about a route change

**Endpoints** `PATCH /admin/ride-routes/:id`, `POST /admin/ride-routes/:id/stops`
Both Edit Route and Add to Route have a **Notify driver about route changes** checkbox. `RideRouteService.edit` emits no event and neither DTO takes a flag.

**Meantime**: the checkbox is not drawn. An unwired one promises the desk something that does not
happen.

**Asked for**: a `notify_driver?: boolean` on both DTOs, and the event behind it.

## 6. A cancellation records neither the driver nor the refund time

**Endpoint** `GET /admin/ride-bookings/cancellations`
Rider Cancellation Details asks for the driver's card when one was assigned, and **Refunded On**.

**Meantime**: the Cancellation Summary omits both.

**Corrected 12 October:** this note used to ask for a `driver_assigned` flag as well. It is not
needed — `cancellation_stage` is "the route's state where it had one, otherwise the booking's
`driver_state`", and `offered` / `accepted` / `enroute` are exactly the states a route reaches
only once a driver has been offered it. The screen now derives **Assigned / Not Assigned** from
the column that already exists.

**Asked for**: a `driver` (id and the card's fields) and `refunded_at` on the cancellation row.

Also missing from the list row, which the design's table prints: the rider's name and avatar, the
ride **category** and the scheduled pickup. The Cancelled table shows the fare and the cancellation
time in their place; the detail screen fills the rest with a second call to
`GET /admin/ride-bookings/:id`.

**Asked for**: `rider: {name, image, unique_id}`, `category` and `depart_at` on the row, and
`GET /admin/ride-bookings/cancellations/:id` so the detail screen can be a linkable page rather than
a dialog over the list.

## 7. The cancellations list takes no filters

**Endpoint** `GET /admin/ride-bookings/cancellations` takes `page` only.
Every other tab has Search and Region. The Cancelled tab therefore draws neither, rather than
drawing controls that do nothing.

**Asked for**: `q` and `region`, matched the way `RouteListQueryDto` matches them.

## 8. Routes cannot be listed across states

**Endpoint** `GET /admin/ride-routes` — `state` is **required** (`RouteListQueryDto`).
Add to Route's design opens with a _Select or Enter Group ID_ combobox. Filling that dropdown would
take one request per state.

**Meantime**: the field accepts a typed `GRP00012` or `12` and `Fetch Route` loads it by id.

**Asked for**: `state` optional, or a `states[]` parameter.

## 9. Hold and AI Console have nothing behind them

- **Hold** — `hold` is in `ROUTE_STATES` and the backend will list it, but nothing moves a route
  there, and the design screen is blank. Both ends agree it is empty; the tab shows "coming soon".
- **AI Console** — no endpoint, no design.

Nothing is asked for here. Listed so neither reads as an oversight.

## 10. Realtime, chat, calls and the live map

The design has `Trip Chat` on every enroute stop, `Call` / `Message` on the driver card, and expects
the enroute board to move on its own.

- `ride-routes.sockets.ts` exists on the backend; the frontend has **no socket client**, so Enroute
  refreshes only when the desk acts.
- There is no admin calling, messaging or trip-chat endpoint. The driver card links `tel:` and
  `mailto:` instead, which is honest about what the desk can actually do.

**Asked for**, in order of value: the socket contract documented so the client can subscribe; then
trip chat.

---

## One deliberate deviation from the design

**Enroute Details has stop controls the design does not draw.** `Mark near` / `Mark arrived` /
`Mark picked up` call the existing `POST /admin/ride-routes/:id/stops/:stopId/{near,arrived,complete}`.
The design treats the page as read-only tracking because the driver app drives those transitions —
but the driver app does not ship yet, and without them a route can never reach settlement, so
Enroute and Completed would both be untestable. Remove them once the driver app moves stops.

## Not a gap

- **`acceptance_rate` and `routes_completed` are null/0 for most drivers.** They count THIS flow
  only. A driver who has worked the retired dispatch for a year still reads zero here, and that is
  the truth about those columns.
- **`mie_reserve` is null until it is configured.** The assignment screen then shows no margin and
  no break-even suggestion rather than a figure that omits the fixed cost, which would read high.
- **`ai_confidence` is always null.** The queue prints `--`.
- **The Missed tab is empty.** `RouteOfferExpiryJob` is off by default
  (`jobs.bookings.route-offer-expiry.enabled`). Nothing lands in `missed` until it runs.

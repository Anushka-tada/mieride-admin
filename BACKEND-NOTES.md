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

---

# Backend work the Helpdesk screens still need

Written for: the NestJS backend team working on `mieride-backend`.

All seven Helpdesk routes in `docs/Support-Helpdesk-Design.pdf` are now drawn and wired —
Conversations (four tabs), one conversation, Quick replies, and Settings (Categories & routing,
Teams, SLA rules), with the eight dialogs and the member sheet. Phases 0 to 2 of
`docs/support-desk-plan.md` are live and the panel calls them as they are. Everything below is
either an endpoint that does not exist yet or a place where the shipped shape cannot carry what
the design asks for.

**Precondition for all of it:** `20261101000001_ride_support` has not been applied. Until it is,
every `/admin/support/**` route answers an error, and the panel shows its own error state with a
retry.

Ordered by how much of the design each one blocks.

## 1. The conversation screen has no endpoints at all

**Design** pages 10 to 16 — the whole of part 3. **Plan** §6, build phase 3.

Nine calls, none of which exists. The panel is written against the shapes in §6 and
`src/types/support.types.ts`, and `src/mocks/support.handlers.ts` answers them in development:

| Call                                   | Serves                                          | Shape the panel expects                                                                                                                                                                                                                                                                       |
| -------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /admin/support/conversations/:id` | the case header and the seven states on page 16 | `ConversationDetail` — the row, plus `requester_full_name`, `opened_at`, `opened_by`, `category_id`, `quick_reply_category_id`, `assigned_at`, `elaya_started_at`, `first_response_at`, `resolution_amount`, `resolution_ref`, `resolved_by_name`, `resolved_at`, `reopened_at`, `booking_id` |
| `GET .../:id/thread`                   | page 11 — the merge in plan §5                  | `ThreadPart[]`, ordered, each tagged `rider \| driver \| agent \| elaya \| note \| system`, with `media_type`/`media_url` and an optional `trace`                                                                                                                                             |
| `GET .../:id/context/:card`            | page 13 — `booking \| person \| case`           | one card per call; `null` for `booking` when the conversation has none                                                                                                                                                                                                                        |
| `POST .../:id/messages`                | the composer                                    | `{ body, internal, quick_reply_id? }` → the new `ThreadPart`                                                                                                                                                                                                                                  |
| `POST .../:id/assign`                  | D2                                              | `{ assignee_id, reason }`                                                                                                                                                                                                                                                                     |
| `POST .../:id/ask-for-more`            | D3                                              | `{ body }` — sets `action_required`, pauses the clock                                                                                                                                                                                                                                         |
| `POST .../:id/resolve`                 | D1                                              | `{ resolution, amount?, ref? }`                                                                                                                                                                                                                                                               |
| `POST .../:id/reopen`                  | page 16 H4-c                                    | no body                                                                                                                                                                                                                                                                                       |
| `POST .../:id/take-over`               | page 14 C1, phase 4                             | no body; cancels the run, then claims                                                                                                                                                                                                                                                         |

**`GET /admin/support/conversations/:id` must accept a reference as well as an id.** The URL is
`/helpdesk/conversations/SR-010428`, because a quotable reference is the whole reason that column
exists — a rider reads it out over the phone. `conversationId()` in
`admin-support-conversations.controller.ts` rejects anything non-numeric today, so the detail read
is the one place the panel needs `WHERE id = ? OR reference = ?`. Every WRITE uses the numeric id
the row already carries, so `claim` works against the deployed API unchanged.

**Three context calls, not one.** Design page 13: "Each card is one call and they resolve
independently… each renders its own 3-row skeleton and fails to its own one-line 'could not load'
without taking the rail with it." A slow money query must not hold up the booking card. Plan §6
folds the cards into the detail read; one endpoint with a `:card` segment satisfies both.

## 2. `use_count` is not on the quick-reply read

**Endpoint** `POST /admin/quick-replies/search` and `.../grouped/search`
**Today** `quick-reply.service.ts` maps each row to `{id, message, category_id, category_name,
category_user_type}`.

The migration adds `support_quick_replies.use_count`, and design page 17 draws it as a column:
"A desk with 51 quick replies needs to know which six carry the traffic and which were written
once in March." The ported response shape is frozen by PORT.md, so the column has no source.

**Meantime**: the Used column prints an em dash. A hard-coded or derived figure would be believed.

**Asked for**: `use_count` on both reply reads — either as an exception to the frozen shape (it is
an added key, not a changed one), or on a new desk read. Also the increment: `POST
.../:id/messages` takes `quick_reply_id` so the counter can move on insert, which is what the
design says it counts.

## 3. A quick-reply category cannot be visible to both desks

**Endpoint** `POST /admin/quick-reply-categories`
**Today** `user_type` is required and one of `user | driver | website | ticket | admin`.

Design page 18 draws "Visible to: **Both desks** / Rider cases only / Driver cases only", with
Both as the default. There is no column value for it.

**Meantime**: D5 offers Rider cases and Driver cases, and defaults to Rider.

**Asked for**: either a `both` value, or the composer reading two categories — but the first is
one enum entry and the second is a second query on every conversation.

## 4. A quick reply cannot change category

**Endpoint** `PATCH /admin/quick-replies` takes `quick_reply_id` and `message`.

**Meantime**: D4 shows the category and disables it when editing, with one line saying to
duplicate instead. Duplicate is a create and may pick any category.

**Asked for**: `category_id` on the update, optional.

## 5. The refund reference on D1 has to be typed

**Design** page 15: "They are not free text — the reference is picked from the refunds this case
already links to, so support cannot invent one."

Nothing lists the refunds a conversation links to, in either direction.

**Meantime**: the field is an input with the format enforced (`RFN-…`), and the amount is
validated as a decimal. Support can still mistype a reference.

**Asked for**: `GET /admin/support/conversations/:id/refunds`, or the refunds on the booking
context card, so the field can become a select.

## 6. D2 can only offer the case's own team

**Endpoint** `GET /admin/support/teams/:id/members` is per team; `.../directory` needs a team id.

Design page 15 draws "Refunds — Priya Sharma", which is a team and a person, so the panel lists
the conversation's own team. A conversation with no team has nobody to offer, and a desk lead
cannot assign across teams from the dialog.

**Meantime**: the select lists the conversation's team; "This case has no team" when it has none.
Assigning to oneself is the header's Assign to me and needs no team.

**Asked for**: `GET /admin/support/assignees?conversation=:id` — the admins who may take this
case, their team on each row.

## 7. "Request it" has no endpoint

**Design** page 16 H4-b: a case somebody else owns offers **Request it**.

Nothing asks a colleague to hand a case over. What exists is a forced reassign, which is
`POST .../:id/assign`.

**Meantime**: with `support.conversation.assign` the button reads **Reassign** and opens D2 —
which is what it will actually do, and the dialog requires a reason. Without the permission it
reads Request it and is disabled, with the reason on hover.

**Asked for**: either an endpoint that notifies the assignee, or a decision that a forced reassign
is the whole feature — in which case the design's label should change.

## 8. The ELAYA run lifecycle does not publish

**Today** `SUPPORT_CONVERSATION_SOCKET_MAP` publishes two events to `desk:support`:
`support.conversation.opened` and `support.conversation.claimed`. The panel subscribes to both and
re-reads the queue; the payload is a nudge, as designed.

Design page 8's live rows — tinted, counting in seconds, "answering…" — need a run-started and a
run-finished event, and the five state writes of phase 3 need theirs.

**Meantime**: the queue re-reads every 30 s, so a live row appears within half a minute and its
own elapsed counter ticks locally from `last_activity_at`.

**Asked for**: `support.conversation.run.started` / `.finished`, and one event per state write,
all carrying the same `{conversation_id, reference, team_id}` nudge.

## 9. The six `support.*` permissions must exist as rows

`@RequirePermission` is a label on the backend — every authenticated admin passes. **The panel's
check is real**: `requirePermission()` reads the session's `permissions` and shows the 403 screen
without a match, and `<Can>` hides the sub-menu row.

The routes are gated on the names in plan §10 and design page 23:

```
support.conversation.view      Conversations, and one conversation
support.conversation.reply     the composer
support.conversation.assign    Claim, Assign to me, Take over, Reassign
support.conversation.resolve   Resolve, Reopen
support.quick_reply.manage     Quick replies
support.settings.manage        Categories & routing, Teams, SLA rules
```

**If those rows are not in the `permissions` table, every non-superadmin sees "You don't have
access to this page" on the whole section** — while the API would have served them. The ported
quick-reply routes use different names (`support.quick-replies.read` and friends), which is why
this is worth checking rather than assuming.

## 10. Two rail actions have nowhere to go

**Design** page 10: "Issue refund · $11.40" opens the refund panel the money module already owns,
with the amount in it. Page 13: "Raise with driver ops".

There is no admin refund screen in this panel and no driver-ops endpoint.

**Meantime**: both are drawn and disabled, with the reason on hover — the design's own treatment
for an action an agent may not take (page 21: "an agent without it sees Issue refund greyed with a
reason"). Reassign, beside them, is wired.

**Asked for**: nothing from the backend yet. It is a frontend route in Payments, and the
conversation then stores the reference through `POST .../:id/resolve`.

## 11. Nothing auto-resolves a stale case

**Design** page 15: "Three days with no reply auto-resolves the case." The panel's D3 says
"Send and pause" and the SLA screen states the pause rule, so the desk is told this happens.

`support.auto-resolve-stale` is in plan §9 and is not built.

**Asked for**: the job, at the cadence in §9.

## 12. The Resolved tab has no date range

**Design** page 9 H3-3 draws the first filter control reading **Last 7 days** on the Resolved tab,
where the other three tabs show a Handled by value.

`GET /admin/support/conversations` takes `tab`, `handled`, `reason`, `team`, `sla`, `q` and `page`.
There is no date parameter, so a desk lead cannot ask for last week — and on a tab whose rows only
grow, that is the filter that matters most.

**Meantime**: the Resolved tab shows the same Handled by control as the others, set to Everything.
A date control that filtered nothing would be read as working.

The same page draws **Open only** on Assigned to me. That one needs nothing: the tab's own preset
is already `assigned_to = me AND status != resolved`, so the chip would restate what the tab does.

**Asked for**: `from` and `to` on the list, as dates, applied to `resolved_at` on the Resolved tab
and to `last_activity_at` elsewhere.

## Not a gap

- **The forbidden state (design page 7 H1-d) is the route's, not the panel's.** The design draws
  the tabs above the message; `requirePermission` throws before any call is made, so the route
  ErrorBoundary answers with the app's own 403 screen inside the frame. Same screen every other
  gated page in this panel shows.
- **References are `SR-010428`, not `SR-10428`.** The design's examples are five digits; the
  column is `CHAR(12)` and `referenceFor` pads to six. The panel prints what the API sends.
- **The desk starts empty.** No backfill, by the owner's decision of 31 October 2026: a chat case
  open before the hook shipped has no conversation and never appears in the Inbox.

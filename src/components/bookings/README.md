# Workspace → Bookings

Two generations of dispatch live here. Only one of them is mounted.

## Where things go

The page follows the repo's layout: a screen's own components sit in
`components/<screen>/`, and anything two or more screens share sits at this level, beside
`apis/`, `config/`, `hooks/` and `utils/`. That is why `bookings-search.tsx` and
`user-region-select.tsx` are already here rather than inside a tab.

```
bookings/
  apis/                     ride-routes.api.ts · drivers.api.ts · upcoming-groups.api.ts
  config/                   booking-tabs.ts
  hooks/                    use-route-filters.ts · use-upcoming-group-filters.ts
  utils/                    route-labels.ts (ids, counts, durations) · booking-groups.ts
  route-cells.tsx           pins, the city pair, the accent-tinted ride-type chip
  region-select.tsx         the province filter every tab shares
  receipt-dialog.tsx        behind every Payment button
  booking-detail-dialog.tsx the three panes: ride · profile · history
  route-overview-sheet.tsx  View Route, and the stop timeline the sheets reuse
  edit-route-dialog.tsx     Edit Route
  add-to-route-dialog.tsx   Add to Route
  route-summary-bar.tsx     the bar and driver card both detail screens open with
  components/
    ride-queue/             Current Group · Upcoming Group
    ride-routes/            Manual · Assigned · Accepted · Missed
    enroute/                Enroute
    completed/              Completed
    cancelled/              Cancelled, and its details screen
    assign-driver/          Manual Ride Assignment
    enroute-details/        Enroute Details
    complete-details/       Complete Ride Details
    current-group/          RETIRED — see below
    upcoming-group/         RETIRED — see below
```

`ride-queue/` and `ride-routes/` each hold ONE panel serving several tabs, because those tabs are
one endpoint with one parameter and the design draws one row for all of them. Splitting them per
tab would be two and four copies of the same expand, filter and pagination code.

`route-labels.ts` (text) and `route-cells.tsx` (components) are split on purpose: a file that
exports both breaks Fast Refresh.

## The tabs

| Tab                                   | Component                | Reads                                    |
| ------------------------------------- | ------------------------ | ---------------------------------------- |
| Current Group · Upcoming Group        | `components/ride-queue`  | `GET /admin/ride-routes/queue?horizon=`  |
| Manual · Assigned · Accepted · Missed | `components/ride-routes` | `GET /admin/ride-routes?state=`          |
| Enroute                               | `components/enroute`     | `GET /admin/ride-routes?state=enroute`   |
| Completed                             | `components/completed`   | `GET /admin/ride-routes?state=completed` |
| Cancelled                             | `components/cancelled`   | `GET /admin/ride-bookings/cancellations` |
| AI Console · Hold                     | —                        | nothing behind them yet                  |

The tab called **Assigned** lists routes whose own state is `offered`: the route is out with a
driver and the offer has not been answered. The name is the desk's, the state is the machine's.

Three screens are routes of their own rather than tabs, because the design gives each a full page
with its own Back: `routes/:routeId/assign`, `routes/:routeId/enroute` and
`routes/:routeId/complete`.

## The retired desk

`components/current-group/`, `components/upcoming-group/` and `apis/upcoming-groups.api.ts` read
`POST /admin/groups/search`, the Laravel port. They are kept, unmounted and compiling, because the
rule for this migration is that nothing already running breaks until the new flow has been tested
end to end. Delete them after the data conversion, not before.

## What the screens cannot do yet

`BACKEND-NOTES.md` at the repo root lists every place the design asks for something the API does not
send, what it blocks, and what the screen does instead. Nothing is faked: a figure that is not known
prints `--`, and a control with no endpoint behind it is not drawn.

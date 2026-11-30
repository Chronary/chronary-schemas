# Changelog

All notable changes to `@chronary/schemas` will be documented in this file starting with the soft-launch release.

## 0.8.6 — unreleased

- The package entry point now exports `normalizeDisplayName()`, which the changelog announced but 0.8.3 to 0.8.5 did not export (#3034). The announcement sat under 0.8.2, which did not have it; it is now under 0.8.3, the first version that shipped name normalisation. It also exports `ProposalSlotSchema`, `AgentStatusEnum`, `HOLD_TTL_MIN_SECONDS` and `HOLD_TTL_MAX_SECONDS`, which were defined but unreachable.

## 0.8.5 — 2026-11-27

- `CreateCalendarSchema` and `UpdateCalendarSchema` accept an optional boolean `prevent_overlaps`: the double-booking guarantee, under which the calendar refuses any event that would overlap an active event on it (#595).

## 0.8.4 — 2026-11-26

- `EventCreatedPayloadSchema` and `EventUpdatedPayloadSchema` now declare the top-level `calendar_id` that every `event.created` and `event.updated` delivery carries (#2796), so the inferred types expose it without a cast. A payload without `calendar_id` now fails `parseWebhookEvent`. Every real delivery has always carried it; the sample that `POST /v1/webhooks/:id/test` sends carries it from this API release on, so a test delivery from an older API fails the new schema.

## 0.8.3 — 2026-11-25

- Fix the temporal-hold webhook payload schemas to match what the API sends (#2784). `parseWebhookEvent` rejected every real `event.hold_created` and `event.hold_confirmed` delivery. `EventHoldCreatedPayloadSchema` and `EventHoldConfirmedPayloadSchema` are now `{ calendar_id, event }` (the full event row, like `event.created`), no longer the lifecycle fields or a bare `event_id`. `EventHoldExpiredPayloadSchema` and `EventHoldReleasedPayloadSchema` now also require `calendar_id`, which every delivery carries, next to `event_id`.
- Calendar and agent `name` fields are normalised the way the API now stores them (#2500): format characters (Unicode Cf: zero-width space, bidi controls, soft hyphen; zero-width joiner and non-joiner are kept for emoji, Persian and Indic scripts) removed, then Unicode NFC, every whitespace run (tabs, newlines, non-breaking spaces) replaced by one space, ends trimmed. The 255-character limit applies to the normalised value; a name with no visible character (whitespace only, only zero-width joiners, braille blank, Hangul filler) or with a control character fails. New export `normalizeDisplayName()`.

## 0.8.2 — 2026-11-22

- All-day events are normalised to whole UTC days, matching the API (#2566). With `all_day: true`, `CreateEventSchema` outputs `start_time` as midnight UTC of the date written in `start_time` (in its own offset, so `2026-07-04T00:00:00+09:00` is 4 July) and `end_time` as midnight UTC after the last day the end touches (exclusive; `T23:59:59` covers that whole day), at least one day. `UpdateEventSchema` does the same when the body sets `all_day: true`, snapping only the bounds that were sent. Timed events are unchanged. The API's availability and conflict checks treat an all-day event as busy for those whole UTC days.
- `UpdateEventSchema` rejects a body whose `end_time` is not after its `start_time`, as the API does.
- `CreateCalendarSchema.timezone`, `UpdateCalendarSchema.timezone` and `UpdateAvailabilityRulesSchema.timezone` reject a time zone name the API does not accept (it accepts an IANA name such as `America/New_York` or a UTC offset like `+05:00`; `America/New York` and `GMT+5` fail), matching the API (#2512).

## 0.8.1 — 2026-11-22

- `ProposalSlotSchema` (and so `CreateProposalSchema.slots` and `RespondToProposalSchema.counter_slots`) rejects a slot whose `end_time` is not after its `start_time`, matching the API (#2538).

## 0.8.0 — 2026-11-16

- Time-zone-aware recurrence (#2276): `CreateEventSchema` gains an optional `timezone` and `UpdateEventSchema` an optional, nullable `timezone` (an IANA name such as `America/Los_Angeles`; `null` on update returns the series to UTC). An unknown zone fails validation.

## 0.7.1 — 2026-11-12

- Request date-times accept an RFC 3339 numeric offset (`+00:00`, `-08:00`, `+05:30`) as well as `Z`, matching the API. An offset value is normalised to the same instant in UTC (`2026-11-20T09:00:00-08:00` → `2026-11-20T17:00:00.000Z`); a `Z` value is unchanged. Applies to `CreateEventSchema`, `UpdateEventSchema`, `ListEventsQuerySchema`, `AvailabilityQuerySchema`, `CrossAgentAvailabilityQuerySchema`, `ListDeliveriesQuerySchema`, `ProposalSlotSchema` and `CreateProposalSchema` (#1989).

## 0.7.0 — 2026-11-04

- `WEBHOOK_DELIVERY_STATUSES` gains `dropped`: a Free-plan delivery the monthly limit stopped, recorded with `last_error_code: 'quota_exceeded'` instead of disappearing. `ListDeliveriesQuerySchema` gains `event_type` (exact, or a prefix ending in a dot such as `event.`), `created_after`, `created_before`, `delivery_id`, `is_test` and `cursor`, and rejects a cursor combined with a non-zero offset (#1200).
- Request schemas gain length limits: event `description` at most 10,000 characters, agent `description` at most 5,000, webhook and iCal subscription `url` at most 2,048, and calendar `timezone` at most 64 (#1672).

## 0.6.1 — 2026-11-04

- Fix `WebhookDeactivatedPayloadSchema`: real `webhook.deactivated` deliveries carry `webhook_origin` and `webhook_path` (the endpoint with its query string removed), not `url`, so `parseWebhookEvent` rejected every one. `webhook_origin` and `webhook_path` are now optional fields, and `url` is optional and deprecated (#1200).

## 0.6.0 — 2026-11-01

- Add the `calendar_connection.reauthorization_required` webhook event type and `CalendarConnectionReauthorizationRequiredPayloadSchema` (`connection_id`, `provider`, `reauthorization_reason`, `impacted_agent_count`, `occurred_at`). It fires once when a connected human calendar stops accepting access, so agents learn their availability now fails closed (#1196).

## 0.5.0 — 2026-10-20

- Add the `org.plan_changed` webhook event type and `OrgPlanChangedPayloadSchema` (`org_id`, `previous_plan`, `plan`, `source`, `subscription_status`, `interval`, `upgrade_request_id`) (#1130).

## 0.4.1 — 2026-10-18

- `CreateICalSubscriptionSchema.url` and `UpdateICalSubscriptionSchema.url` emit `format: "uri"` in JSON Schema again. Under zod 4, the HTTPS `.startsWith()` check had overwritten the format with a non-standard `starts_with`. HTTPS is now enforced with `.refine`, with the same validation and the same `URL must use HTTPS` message (#1117).

## 0.4.0 — 2026-07-14

- Add optional `booking_page_id` to the `event.created` webhook payload so consumers can correlate an inbound booking to the public booking page that produced it (#1036).

## 0.1.3 — 2026-05-20

- First OIDC + Sigstore provenance release. Published via npm Trusted Publishing from `Chronary/chronary-schemas`'s `release-artifact.yml`. No behavioral change vs 0.1.2 — bootstrap 0.1.2 was published manually with a classic token before Trusted Publisher could be registered (npm has no Pending Publisher flow).

## 0.1.2 — 2026-05-18

- Add `CONTRIBUTING.md` to the public mirror documenting that this repo is generated from a private monorepo; PRs are welcome as proof-of-concept but can't be merged directly. No behavioral change.

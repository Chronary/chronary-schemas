/**
 * `@chronary/schemas` — Zod schemas + types for the Chronary calendar API.
 *
 * Self-contained public schemas for external consumers, plus per-event-type
 * webhook payload schemas for runtime validation of incoming webhooks.
 *
 * See {@link ./events | `./events`} for webhook-specific exports.
 */

// Webhook payload schemas + discriminator.
export * from './events';

export {
  // Calendars
  CreateCalendarSchema,
  UpdateCalendarSchema,
  ListCalendarsQuerySchema,
  type CreateCalendarInput,
  type UpdateCalendarInput,
  type ListCalendarsQuery,

  // Events
  EVENT_STATUSES,
  CreateEventSchema,
  UpdateEventSchema,
  ListEventsQuerySchema,
  RemindersSchema,
  REMINDER_MIN_MINUTES,
  REMINDER_MAX_MINUTES,
  REMINDER_MAX_COUNT,
  DEFAULT_EVENT_REMINDERS,
  type EventStatus,
  type CreateEventInput,
  type UpdateEventInput,
  type ListEventsQuery,

  // Availability
  WorkingHoursSchema,
  UpdateAvailabilityRulesSchema,
  AvailabilityQuerySchema,
  CrossAgentAvailabilityQuerySchema,
  type WorkingHours,
  type UpdateAvailabilityRules,
  type AvailabilityQuery,
  type CrossAgentAvailabilityQuery,

  // Webhook subscriptions (management) — event payload schemas are in ./events
  CreateWebhookSchema,
  UpdateWebhookSchema,
  ListWebhooksQuerySchema,
  ListDeliveriesQuerySchema,
  WebhookDeliveryStatusSchema,
  WEBHOOK_DELIVERY_STATUSES,
  type CreateWebhookInput,
  type UpdateWebhookInput,
  type ListWebhooksQuery,
  type ListDeliveriesQuery,
  type WebhookDeliveryStatus,

  // iCal subscriptions
  CreateICalSubscriptionSchema,
  UpdateICalSubscriptionSchema,
  ListICalSubscriptionsQuerySchema,
  type CreateICalSubscriptionInput,
  type UpdateICalSubscriptionInput,
  type ListICalSubscriptionsQuery,

  // Agents
  CreateAgentSchema,
  UpdateAgentSchema,
  ListAgentsQuerySchema,
  type CreateAgentInput,
  type UpdateAgentInput,
  type ListAgentsQuery,

  // Scheduling / proposals
  ProposalSlotSchema,
  CreateProposalSchema,
  RespondToProposalSchema,
  type CreateProposalInput,
  type RespondToProposalInput,

  // Agent status and hold lifetime
  AgentStatusEnum,
  HOLD_TTL_MIN_SECONDS,
  HOLD_TTL_MAX_SECONDS,

  // Display names (calendar and agent `name`), normalised as the API stores them
  normalizeDisplayName,
} from './shared';

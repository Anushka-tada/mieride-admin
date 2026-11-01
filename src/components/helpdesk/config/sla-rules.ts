/**
 * The four SLA rules, as the read-only screen on page 20 prints them.
 *
 * ============================================================================================
 * THEY ARE NOT CONFIGURABLE, AND THAT IS THE POINT
 * ============================================================================================
 *
 * They define the number rather than express a preference — a desk that can switch off the pause
 * can make its own SLA look like whatever it wants. Only the per-category target is editable,
 * and that is on the Categories tab.
 *
 * This is copy, so it lives in config rather than in the component: the screen renders a list and
 * the words are reviewed as content.
 */
export interface SlaRule {
  rule: string;
  why: string;
}

export const SLA_RULES: readonly SlaRule[] = [
  {
    rule: 'It starts at escalation, not at the first message',
    why: 'A conversation ELAYA answers in nine seconds never had an SLA to breach. Starting at the first message makes the desk’s number a measure of how much traffic the agent absorbed.',
  },
  {
    rule: 'It pauses on Waiting on requester',
    why: 'A rider who takes two days to reply has not been failed by the desk. Without the pause, asking a question is punished and agents stop asking.',
  },
  {
    rule: 'It measures first response, not resolution',
    why: 'A refund that needs finance cannot be promised in four hours. An acknowledgement can, and that is the thing a rider is actually waiting on.',
  },
  {
    rule: 'Safety ignores the category target',
    why: 'Five minutes, every time, and it sorts above everything regardless of age. A safety case that is third in a queue is a policy failure, not a slow one.',
  },
];

/** The targets a category may be set to. Selects, not free text: "4 hrs" computes no due date. */
export const SLA_TARGETS: readonly { minutes: number; label: string }[] = [
  { minutes: 5, label: '5 minutes' },
  { minutes: 15, label: '15 minutes' },
  { minutes: 30, label: '30 minutes' },
  { minutes: 60, label: '1 hour' },
  { minutes: 120, label: '2 hours' },
  { minutes: 240, label: '4 hours' },
  { minutes: 480, label: '8 hours' },
  { minutes: 1440, label: '1 day' },
];

/** The gate's three values, with the words the screen says. */
export const ELAYA_GATES = [
  { value: 'yes', label: 'On', hint: 'answers, escalates when unsure' },
  { value: 'not_yet', label: 'Classify only', hint: 'always hands off' },
  { value: 'never', label: 'Off', hint: 'straight to a person' },
] as const;

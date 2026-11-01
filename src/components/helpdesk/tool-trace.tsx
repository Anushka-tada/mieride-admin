/**
 * The tool trace — page 12. What ELAYA actually looked at, under the message it wrote.
 *
 * ============================================================================================
 * COLLAPSED BY DEFAULT, AND THAT IS A REAL DECISION
 * ============================================================================================
 *
 * Most cases do not need it. The ones that do are the ones where ELAYA said something an agent
 * does not believe. Open-by-default turns every ELAYA message into a wall of JSON and trains
 * agents to scroll past it — which costs the feature exactly when it matters.
 *
 * IT IS NOT A DEBUG PANEL AND IT CARRIES NO JSON. One line per call, arguments inline, the result
 * summarised. The raw payload belongs in ELAYA's own console, behind a different permission, for
 * a different reader.
 *
 * A FAILED CALL IS SHOWN IN RED AND IS NEVER HIDDEN. "getBooking(10428) — timed out" is exactly
 * why the reply that followed was vague, and hiding it leaves an agent blaming the model for an
 * outage.
 */
import { ChevronDown } from 'lucide-react';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/common/ui/collapsible';

import type { ToolTrace as Trace } from '@/types/support.types';
import { costLabel, latencyLabel, tokenLabel } from './utils/conversation-format';

export function ToolTrace({ trace }: { trace: Trace }) {
  // A run that called no tools shows NO trace at all — not an empty box saying "0 tools". The
  // absence is the information: ELAYA answered from the prompt alone.
  if (trace.tools.length === 0) return null;

  return (
    <Collapsible className="mt-2.5 ml-[38px] rounded-lg border border-border bg-background">
      <CollapsibleTrigger className="group flex h-8 w-full items-center gap-2 px-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        <ChevronDown
          aria-hidden
          className="size-3.5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
        />
        <span className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          Tools called
        </span>
        <span className="text-[11px] text-muted-foreground tabular-nums">
          {trace.tools.length}
          {'   ·   '}
          {tokenLabel(trace.tokens)} tokens
          {'   ·   '}
          {latencyLabel(trace.latency_ms)}
          {'   ·   '}
          {costLabel(trace.cost_micro)}
        </span>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <ul className="space-y-3 border-t border-border px-3 py-3">
          {trace.tools.map((tool, index) => (
            <li key={`${tool.name}-${index}`} className="space-y-0.5">
              <p className={`font-mono text-[11px] ${tool.failed ? 'text-danger' : 'text-foreground'}`}>
                {tool.name}({tool.args})
              </p>
              <p className={`text-[11px] ${tool.failed ? 'text-danger' : 'text-muted-foreground'}`}>
                {tool.result}
              </p>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}

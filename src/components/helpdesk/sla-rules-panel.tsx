/**
 * Helpdesk → Settings → SLA rules — page 20. Read-only, and that is the whole screen.
 *
 * THE FOUR RULES ARE NOT CONFIGURABLE. They define the number rather than express a preference —
 * a desk that can switch off the pause can make its own SLA look like whatever it wants. The one
 * editable figure, the per-category target, is on the Categories tab.
 *
 * It is one state. There is nothing to load and nothing to fail.
 */
import { SLA_RULES } from './config/sla-rules';

export function SlaRulesPanel() {
  return (
    <div className="overflow-hidden rounded-xl bg-surface">
      <table className="w-full border-collapse">
        <colgroup>
          <col style={{ width: '38%' }} />
          <col />
        </colgroup>
        <thead>
          <tr className="h-11 bg-muted text-left">
            <th scope="col" className="px-4 text-xs font-semibold">
              Rule
            </th>
            <th scope="col" className="px-4 text-xs font-semibold">
              Why the obvious alternative is wrong
            </th>
          </tr>
        </thead>
        <tbody>
          {SLA_RULES.map((rule) => (
            <tr key={rule.rule} className="border-b border-border align-top">
              <th scope="row" className="px-4 py-3 text-left text-sm font-semibold">
                {rule.rule}
              </th>
              <td className="px-4 py-3 text-sm text-muted-foreground">{rule.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
        Only the per-category first-response target is editable. It is on the Categories &amp; routing tab.
      </p>
    </div>
  );
}

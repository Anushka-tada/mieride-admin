import { Hourglass } from 'lucide-react';

import { StatusScreen } from './status-screen';

interface ComingSoonProps {
  /** What is coming, e.g. "Helpdesk" or "Assigned". */
  title: string;
  embedded?: boolean;
}

/** The placeholder for every screen that isn't built yet. */
export function ComingSoon({ title, embedded }: ComingSoonProps) {
  return (
    <StatusScreen
      icon={Hourglass}
      title={title}
      description="This screen is coming soon. It will appear here as soon as it's ready."
      embedded={embedded}
    />
  );
}

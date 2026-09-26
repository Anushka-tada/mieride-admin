import { FileQuestion } from 'lucide-react';
import { Link } from 'react-router';

import { Button } from '@/components/common/ui/button';
import { paths } from '@/config/paths';

import { StatusScreen } from './status-screen';

/** "Page not found", for the router's catch-all and for pages given an id or key they don't know. */
export function NotFound() {
  return (
    <StatusScreen
      icon={FileQuestion}
      title="Page not found"
      description="The page may have moved, or the link is wrong."
      actions={
        <Button asChild variant="outline">
          <Link to={paths.root}>Go to the start page</Link>
        </Button>
      }
    />
  );
}

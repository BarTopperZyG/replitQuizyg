/**
 * Dashboard route - Main dashboard page with JSON file upload functionality
 */

import type { LoaderFunctionArgs } from '@remix-run/node';
import { Dashboard } from '../dashboard/components/Dashboard';
import { authenticate } from '../shopify.server';

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request);
  return null;
};

export default function DashboardRoute() {
  return <Dashboard />;
}

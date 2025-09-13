/**
 * Application route constants
 */

export const ROUTE_HOME = '/app';
export const ROUTE_DASHBOARD = '/app/dashboard';
export const ROUTE_EDITOR = '/app/editor';
export const ROUTE_STYLE_EDITOR = '/app/style-editor';
export const ROUTE_ADDITIONAL = '/app/additional';

// Optional: Keep the ROUTES object for cases where you need all routes
export const ROUTES = {
  HOME: ROUTE_HOME,
  DASHBOARD: ROUTE_DASHBOARD,
  EDITOR: ROUTE_EDITOR,
  STYLE_EDITOR: ROUTE_STYLE_EDITOR,
  ADDITIONAL: ROUTE_ADDITIONAL,
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RouteValue = (typeof ROUTES)[RouteKey];

/**
 * Small function to simulate a logging service.
 * Only used during development.
 * Can't run in production build.
 * @param report takes ErrorReport from global rejection handler in errors/globalErrors.ts.
 * With npm run dev import.meta.env.DEV becomes true.
 * The error message is logged to console.
 */
export function logError(report: unknown): void {
  if (import.meta.env.DEV) {
    console.error(report);
  }
}

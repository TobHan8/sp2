import type { ErrorReport } from '../types/errors.ts';
import { logError } from '../utils/logger.ts';

/**
 * Global listener for unhandled promise rejections.
 * TypeScript recognizes this event as PromiseRejectionEvent.
 * In a real-world scenario, the event would be sent to a logging service.
 * A simple logging function is created in utils/logger.ts to simulate this further.
 */
window.addEventListener(
  'unhandledrejection',
  (event: PromiseRejectionEvent) => {
    event.preventDefault();
    logError('--- GLOBAL ERROR HANDLER ---');
    logError('An unexpected error occurred. Sending report to logger...');

    const reason = event.reason;
    const errorReport: ErrorReport = {
      message:
        reason instanceof Error ? reason.message : 'No error message provided.',
      stack:
        reason instanceof Error
          ? reason.stack || 'No stack trace available.'
          : 'No stack trace available.',
      timestamp: new Date().toISOString(),
      url: window.location.href,
    };

    logError(errorReport);
  },
);

// TODO: Add generic toast

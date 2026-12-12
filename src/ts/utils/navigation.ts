import { logError } from './logger.ts';

// Limited support for older browsers with navigation API, supported on every major browser
export async function navigateTo(path: string): Promise<void> {
  const BASE_URL = import.meta.env.BASE_URL;
  try {
    await navigation.navigate(BASE_URL + path).finished;
  } catch (error) {
    logError(error);
  }
}

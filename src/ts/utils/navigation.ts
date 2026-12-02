import { logError } from './logger.ts';
import { displayToast } from '../components/toast.ts';

// Limited support for older browsers with navigation API
// Might change this later
export async function navigateTo(path: string): Promise<void> {
  const BASE_URL = import.meta.env.BASE_URL;
  try {
    await navigation.navigate(BASE_URL + path).finished;
  } catch (error) {
    logError(error);
  }
}

export async function navigateBack(): Promise<void> {
  try {
    if (navigation.canGoBack) {
      await navigation.back().finished;
    } else {
      displayToast('Error!', 'You cannot go back from here', 'error');
    }
  } catch (error) {
    logError(error);
  }
}

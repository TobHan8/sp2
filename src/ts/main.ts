// Shared imports and setup for page entry files
import { hydrateState, getCredits } from './state/manageState.ts';
import './errors/globalErrors.ts';
import './components/toast.ts';
import '../scss/main.scss';
import {
  displayHeader,
  hydrateHeaderCredits,
} from '../ts/components/header.ts';
import { logError } from './utils/logger.ts';

async function hydrateCredits() {
  try {
    await getCredits();
    hydrateHeaderCredits();
  } catch (error) {
    logError(error);
  }
}

hydrateState();
window.addEventListener('storage', (event) => {
  if (event.key === 'accessToken' || event.key === 'currentUser') {
    hydrateState();
  }
});

displayHeader();
hydrateCredits();

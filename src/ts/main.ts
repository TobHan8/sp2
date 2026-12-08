// Shared imports and setup for page entry files
import { hydrateState } from './state/manageState.ts';
import './errors/globalErrors.ts';
import './components/toast.ts';
import '../scss/main.scss';
import { displayHeader } from '../ts/components/header.ts';

hydrateState();
window.addEventListener('storage', (event) => {
  if (event.key === 'accessToken' || event.key === 'currentUser') {
    hydrateState();
  }
});

displayHeader();

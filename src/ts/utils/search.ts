import { navigateTo } from '../utils/navigation.ts';
import { displayToast } from '../components/toast.ts';

export function initSearch(input: HTMLInputElement): void {
  input.form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) {
      displayToast(
        'Error!',
        'Please try to search for something else',
        'error',
      );
      return;
    }
    navigateTo(`index.html?${new URLSearchParams({ q: query })}`);
  });
}

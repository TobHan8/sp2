export function displayLoading(state: string): void {
  if (state === 'on') {
    const loadingContainer = document.createElement('div');
    const appendElement =
      document.querySelector('dialog[open]') ?? document.body;

    appendElement.appendChild(loadingContainer);
    loadingContainer.style.display = 'block';
    loadingContainer.classList.add('loading-container');
    loadingContainer.setAttribute('role', 'status');

    const loadingText = document.createElement('span');
    loadingText.textContent = 'Loading...';
    loadingContainer.appendChild(loadingText);
  }

  if (state === 'off') {
    document.querySelector('.loading-container')?.remove();
  }
}

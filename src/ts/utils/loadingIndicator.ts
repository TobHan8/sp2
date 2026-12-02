export function displayLoading(state: string): void {
  if (state === 'on') {
    const loadingContainer = document.createElement('div');
    loadingContainer.style.display = 'block';
    loadingContainer.classList.add('loading-container');
    loadingContainer.setAttribute('role', 'status');
    document.body.appendChild(loadingContainer);

    const loadingText = document.createElement('span');
    loadingText.textContent = 'Loading...';
    loadingContainer.appendChild(loadingText);
  }

  if (state === 'off') {
    document.querySelector('.loading-container')?.remove();
  }
}

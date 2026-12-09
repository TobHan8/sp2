import closeIconSvg from '../../assets/icons/xmark-solid-full.svg?raw';
import errorIconSvg from '../../assets/icons/circle-xmark-solid-full.svg?raw';
import successIconSvg from '../../assets/icons/circle-check-solid-full.svg?raw';
import infoIconSvg from '../../assets/icons/circle-exclamation-solid-full.svg?raw';

const toastContainer = document.createElement('div');

let timeout: number | undefined;

export function displayToast(
  title: string,
  message: string,
  type: string,
): void {
  if (timeout) {
    clearTimeout(timeout);
  }

  const appendElement = document.querySelector('dialog[open]') ?? document.body;
  appendElement.appendChild(toastContainer);

  toastContainer.innerHTML = '';
  toastContainer.classList.add('custom-toast-container');
  toastContainer.style.display = 'block';

  const toastElement = document.createElement('div');
  toastElement.classList.add('toast-element', type);
  toastContainer.appendChild(toastElement);

  if (type === 'error') {
    toastElement.setAttribute('role', 'alert');
  } else {
    toastElement.setAttribute('role', 'status');
  }

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = closeIconSvg;
  closeBtn.classList.add('close-btn', type);
  closeBtn.ariaLabel = 'Close notification';
  toastElement.appendChild(closeBtn);

  const toastLeft = document.createElement('div');
  toastLeft.classList.add('toast-left');
  toastElement.appendChild(toastLeft);

  const toastRight = document.createElement('div');
  toastRight.classList.add('toast-right');
  toastElement.appendChild(toastRight);

  const toastIcon = document.createElement('span');
  toastIcon.classList.add('toast-icon', type);
  if (toastIcon && type === 'error') {
    toastIcon.innerHTML = errorIconSvg;
  } else if (type === 'success') {
    toastIcon.innerHTML = successIconSvg;
  } else {
    toastIcon.innerHTML = infoIconSvg;
  }
  toastLeft.appendChild(toastIcon);

  const toastTitle = document.createElement('span');
  toastTitle.classList.add('toast-title', type);
  toastTitle.textContent = title;
  toastRight.appendChild(toastTitle);

  const toastMessage = document.createElement('span');
  toastMessage.classList.add('toast-message', type);
  toastMessage.textContent = message;
  toastRight.appendChild(toastMessage);

  closeBtn.addEventListener('click', () => {
    clearTimeout(timeout) as void;
    toastContainer.innerHTML = '';
    toastContainer.style.display = 'none';
  });

  timeout = setTimeout(() => {
    toastContainer.innerHTML = '';
    toastContainer.style.display = 'none';
  }, 5000) as number;
}

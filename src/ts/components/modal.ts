// REMEMBER: z-index: 30
import xmarkSvg from '../../assets/icons/xmark-solid-full.svg?raw';

export function openModal(content: HTMLElement): HTMLDialogElement {
  const modal = document.createElement('dialog');
  modal.classList.add('custom-modal');

  const closeBtn = document.createElement('button');
  closeBtn.classList.add('close-modal');
  closeBtn.innerHTML = xmarkSvg;
  closeBtn.ariaLabel = 'Close';
  closeBtn.addEventListener('click', () => modal.close());

  modal.append(closeBtn, content);
  document.body.appendChild(modal);

  modal.addEventListener('close', () => modal.remove());
  modal.showModal();

  return modal;
}

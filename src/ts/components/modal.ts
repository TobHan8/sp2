import xmarkSvg from '../../assets/icons/xmark-solid-full.svg?raw';
import checkmarkSvg from '../../assets/icons/check-solid-full.svg?raw';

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

export function openConfirmModal(
  title: string,
  message: string,
  call: () => void,
): HTMLDialogElement {
  const modal = document.createElement('dialog');
  modal.classList.add('confirm-modal');
  document.body.appendChild(modal);

  const closeBtn = document.createElement('button');
  closeBtn.classList.add('close-modal', 'close-confirm');
  closeBtn.innerHTML = xmarkSvg;
  closeBtn.ariaLabel = 'Close';
  closeBtn.addEventListener('click', () => modal.close());

  const content = document.createElement('div');
  content.classList.add('confirm-content');

  const confirmTitle = document.createElement('span');
  confirmTitle.classList.add('confirm-title');
  confirmTitle.textContent = title;
  content.appendChild(confirmTitle);

  const confirmMsg = document.createElement('p');
  confirmMsg.classList.add('confirm-msg');
  confirmMsg.textContent = message;
  content.appendChild(confirmMsg);

  const btnContainer = document.createElement('div');
  btnContainer.classList.add('confirm-btn-container');
  content.appendChild(btnContainer);

  const left = document.createElement('div');
  left.classList.add('confirm-left-right');
  btnContainer.appendChild(left);

  const declineBtn = document.createElement('button');
  declineBtn.classList.add('confirm-btns', 'decline-btn');
  declineBtn.ariaLabel = 'Decline';
  declineBtn.innerHTML = xmarkSvg;
  left.appendChild(declineBtn);
  declineBtn.addEventListener('click', () => modal.close());

  const declineText = document.createElement('span');
  declineText.textContent = 'Decline';
  declineText.classList.add('decline-span');
  left.appendChild(declineText);

  const right = document.createElement('div');
  right.classList.add('confirm-left-right');
  btnContainer.appendChild(right);

  const confirmBtn = document.createElement('button');
  confirmBtn.classList.add('confirm-btns', 'confirm-btn');
  confirmBtn.innerHTML = checkmarkSvg;
  confirmBtn.ariaLabel = 'Confirm';
  right.appendChild(confirmBtn);
  confirmBtn.addEventListener('click', () => {
    modal.close();
    call();
  });

  const confirmText = document.createElement('span');
  confirmText.textContent = 'Confirm';
  confirmText.classList.add('confirm-span');
  right.appendChild(confirmText);

  modal.append(closeBtn, content);

  modal.addEventListener('close', () => modal.remove());
  modal.showModal();

  return modal;
}

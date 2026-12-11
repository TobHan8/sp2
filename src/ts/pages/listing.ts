import '../main.ts';
import { displayToast } from '../components/toast.ts';
import { state } from '../state/manageState.ts';
import {
  deleteListing,
  getListing,
  placeBid,
} from '../services/listingService.ts';
import { appContainer } from '../constants.ts';
import { countdown } from '../utils/countdown.ts';
import type { Listing } from '../types/listing.ts';
import logoFullSvg from '../../assets/images/logo-full-x256.svg';
import creditsSvg from '../../assets/icons/coins-solid-full.svg?raw';
import countDownSvg from '../../assets/icons/hourglass-half-solid-full.svg?raw';
import { logError } from '../utils/logger.ts';
import { navigateTo } from '../utils/navigation.ts';
import arrLeftSvg from '../../assets/icons/chevron-left-solid-full.svg?raw';
import arrRightSvg from '../../assets/icons/chevron-right-solid-full.svg?raw';
import historySvg from '../../assets/icons/clock-rotate-left-solid-full.svg?raw';
import trashSvg from '../../assets/icons/trash-can-solid-full.svg?raw';
import editSvg from '../../assets/icons/pen-to-square-solid-full.svg?raw';
import { openModal, openConfirmModal } from '../components/modal.ts';

function listingMain() {
  window.addEventListener('pageshow', () => {
    const id = new URLSearchParams(window.location.search).get('id');

    if (!id) {
      navigateTo('index.html');
      return;
    }

    displayListing();
    initListing(id);
  });
}

function displayListing() {
  const app = appContainer as HTMLElement;

  app.innerHTML = `
        <div class="container-1000 listing-container">

            <div class="listing-left">

                <div class="listing-gallery">
                    <img class="first-img">
                </div>
                <div class="gallery-thumbnails"></div>
                <p class="listing-description"></p>
                <div class="tags-container">
                    <span class="tags-title">Tags:</span>
                </div>


            </div>

            <div class="listing-right">
                <div class="single-listing-title-container">
                    <h1 class="single-listing-title"></h1>
                </div>

                <div class="listing-numbers-container">
                    <div class="numbers-left">
                        <span>Current bid</span>
                        <div class="icon-numbers">
                            <span class="single-listing-icon" aria-hidden="true">${creditsSvg}</span>
                            <span id="highest-bid" class="number-1"></span>
                        </div>
                    </div>

                    <div class="numbers-right">
                        <span>Expires in</span>
                        <div class="icon-numbers">
                            <span class="single-listing-icon" aria-hidden="true">${countDownSvg}</span>
                            <span id="time" class="number-2"></span>
                        </div>
                    </div>
                </div>

                <div class="bid-btn-container">
                    <button id="bid-btn-1" class="btn btn-primary">CLICK TO PLACE BID</button>
                    <div class="owner-btns" hidden>
                      <button id="edit-btn" class="btn btn-primary"><span class="btn-icon">${editSvg}</span>EDIT LISTING</button>
                      <button id="del-btn" class="btn btn-primary"><span class="btn-icon">${trashSvg}</span>DELETE LISTING</button> 
                    </div>
                </div>
                
                <div class="seller-container">
                    <a class="seller-img-container">
                        <img class="seller-img">
                    </a>
                    <span class="seller-name"></span>
                </div>

                <div class="history-container">
                    <div class="history-title">
                        <span class="single-listing-icon" aria-hidden="true">${historySvg}</span>
                        <span class="history-span">Bid history</span>
                    </div>
                    <ol class="history-list">
                    </ol>
                </div>
            </div>
        </div>
    `;
}

async function initListing(id: string) {
  try {
    const response = await getListing(id);
    if (!response) {
      displayToast(
        'Error!',
        'Failed to load listing, please try again',
        'error',
      );
      return;
    }

    const listing = response.data;
    renderListingInfo(listing);
    renderGallery(listing);
    renderBidHistory(listing);
    initBtns(listing);
  } catch (error) {
    displayToast('Error!', 'Failed to load listing, please try again', 'error');
    logError(error);
  }
}

function getHighestBid(listing: Listing): number {
  let highestBid = 0;
  const bids = listing.bids ?? [];

  for (let i = 0; i < bids.length; i++) {
    if (bids[i].amount > highestBid) {
      highestBid = bids[i].amount;
    }
  }

  return highestBid;
}

function renderListingInfo(listing: Listing) {
  const title = document.querySelector('.single-listing-title') as HTMLElement;
  title.textContent = listing.title;

  const description = document.querySelector(
    '.listing-description',
  ) as HTMLParagraphElement;
  description.textContent =
    listing.description || 'No description for this listing';

  const highestBid = document.getElementById('highest-bid') as HTMLSpanElement;
  highestBid.textContent = String(getHighestBid(listing));

  const time = document.getElementById('time') as HTMLSpanElement;
  time.textContent = countdown(listing.endsAt, 'sec');

  setInterval(() => {
    time.textContent = countdown(listing.endsAt, 'sec');
  }, 1000);

  if (listing.seller?.name === state.currentUser?.name) {
    const bidBtn = document.getElementById('bid-btn-1') as HTMLButtonElement;
    bidBtn.hidden = true;
    const ownerBtns = document.querySelector('.owner-btns') as HTMLElement;
    ownerBtns.hidden = false;
  }

  if (listing.seller?.name !== state.currentUser?.name) {
    const sellerA = document.querySelector(
      '.seller-img-container',
    ) as HTMLAnchorElement;
    sellerA.href = `/sp2/pages/profile/index.html?id=${listing.seller?.name}`;

    const seller = document.querySelector('.seller-name') as HTMLElement;
    seller.textContent = listing.seller?.name ?? 'Unknown';

    const sellerImg = document.querySelector('.seller-img') as HTMLImageElement;
    sellerImg.src = listing.seller?.avatar.url ?? logoFullSvg;
    sellerImg.alt = listing.seller?.avatar.alt ?? 'Seller avatar';
  } else {
    const imgContainer = document.querySelector(
      '.seller-container',
    ) as HTMLAnchorElement;
    imgContainer.hidden = true;
  }

  const tags = listing.tags;

  tags.forEach((tag) => {
    const tagContainer = document.querySelector(
      '.tags-container',
    ) as HTMLElement;
    const tagSpan = document.createElement('span');
    tagSpan.textContent = tag;
    tagSpan.classList.add('tag-span');
    tagContainer.appendChild(tagSpan);
  });
}

let currentImage: number = 0;

function renderImage(listing: Listing) {
  if (currentImage > listing.media.length - 1) {
    currentImage = 0;
  }

  if (currentImage < 0) {
    currentImage = listing.media.length - 1;
  }

  const firstImg = document.querySelector('.first-img') as HTMLImageElement;
  firstImg.src = listing.media[currentImage].url;
  firstImg.alt = listing.media[currentImage].alt;
}

function renderGallery(listing: Listing) {
  const gallery = document.querySelector('.listing-gallery') as HTMLElement;
  const firstImg = document.querySelector('.first-img') as HTMLImageElement;
  const thumbnails = document.querySelector(
    '.gallery-thumbnails',
  ) as HTMLElement;

  firstImg?.addEventListener('error', () => {
    firstImg.src = logoFullSvg;
    firstImg.alt = 'Logo placeholder';
  });

  if (listing.media.length === 0) {
    firstImg.src = logoFullSvg;
    firstImg.alt = 'Logo placeholder';
    return;
  }

  currentImage = 0;
  renderImage(listing);

  if (listing.media.length === 1) {
    return;
  }

  const btnLeft = document.createElement('button');
  btnLeft.classList.add(
    'btn',
    'btn-primary',
    'gallery-btns',
    'gallery-btn-left',
  );

  const btnLeftIcon = document.createElement('span');
  btnLeftIcon.classList.add('gallery-btn-icon');
  btnLeftIcon.innerHTML = arrLeftSvg;
  btnLeft.appendChild(btnLeftIcon);

  const btnRight = document.createElement('button');
  btnRight.classList.add(
    'btn',
    'btn-primary',
    'gallery-btns',
    'gallery-btn-right',
  );

  const btnRightIcon = document.createElement('span');
  btnRightIcon.classList.add('gallery-btn-icon');
  btnRightIcon.innerHTML = arrRightSvg;
  btnRight.appendChild(btnRightIcon);

  gallery.append(btnLeft, btnRight);

  btnLeft.addEventListener('click', () => {
    currentImage--;
    renderImage(listing);
  });

  btnRight.addEventListener('click', () => {
    currentImage++;
    renderImage(listing);
  });

  for (let i = 0; i < listing.media.length; i++) {
    const media = listing.media[i];

    const thumbnailBtn = document.createElement('button');
    thumbnailBtn.classList.add('thumbnail');
    thumbnailBtn.ariaLabel = `Show image ${i + 1}`;

    const thumbnailImg = document.createElement('img');
    thumbnailImg.src = media.url;
    thumbnailImg.alt = media.alt ?? `${listing.title}`;
    thumbnailBtn.appendChild(thumbnailImg);

    thumbnailImg.addEventListener('error', () => {
      thumbnailImg.src = logoFullSvg;
      thumbnailImg.alt = 'Placeholder logo';
    });

    thumbnailBtn.addEventListener('click', () => {
      currentImage = i;
      renderImage(listing);
    });

    thumbnails.appendChild(thumbnailBtn);
  }
}

function renderBidHistory(listing: Listing) {
  const historyList = document.querySelector('.history-list') as HTMLElement;
  const bids = listing.bids ?? [];

  if (bids.length === 0) {
    const noBids = document.createElement('li');
    noBids.classList.add('bid-entry');
    noBids.textContent = 'No bids yet...';
    historyList.appendChild(noBids);
    return;
  }

  const sortedArray = [...bids].sort((a, b) => b.amount - a.amount);

  for (let i = 0; i < sortedArray.length; i++) {
    const bidEntry = document.createElement('li');
    bidEntry.classList.add('bid-entry');

    const date = document.createElement('span');
    date.classList.add('bid-entry-date');
    date.textContent = new Date(sortedArray[i].created).toLocaleString();

    const icon = document.createElement('span');
    icon.classList.add('entry-icon');
    icon.innerHTML = creditsSvg;
    icon.ariaHidden = 'true';

    const amount = document.createElement('span');
    amount.classList.add('bid-entry-amount');
    amount.textContent = String(sortedArray[i].amount);

    bidEntry.append(date, icon, amount);
    historyList.appendChild(bidEntry);
  }
}

function initBtns(listing: Listing) {
  const bidBtn1 = document.getElementById('bid-btn-1') as HTMLButtonElement;

  bidBtn1.addEventListener('click', () => {
    if (!state.currentUser) {
      displayToast(
        'Attention!',
        'You must be logged in to place bids!',
        'info',
      );
      return;
    }

    openBidModal(listing);
  });

  const editBtn = document.getElementById('edit-btn') as HTMLButtonElement;
  editBtn.addEventListener('click', () => {
    //openEditModal(listing);
  });

  const delBtn = document.getElementById('del-btn') as HTMLButtonElement;
  delBtn.addEventListener('click', () => {
    openConfirmModal(
      'CONFIRM DELETION',
      `Are you sure you want to delete ${listing.title}?`,
      async () => {
        try {
          await deleteListing(listing.id);
          displayToast('Success!', 'Your listing has been deleted', 'success');
          setTimeout(() => {
            navigateTo('pages/profile/index.html');
          }, 2000);
        } catch (error) {
          displayToast(
            'Error!',
            'Failed to delete listing, please try again',
            'error',
          );
          logError(error);
        }
      },
    );
  });
}

function openBidModal(listing: Listing) {
  const highestBid = getHighestBid(listing);

  const bidForm = document.createElement('form');
  bidForm.classList.add('bid-form');
  bidForm.innerHTML = `
        <div class="bid-form-title-container">
            <h2 class="bid-form-title">SELECT BID AMOUNT</h2>
        </div>

        <div class="label-input">
          <label class="form-label" for="bid-amount">Credits</label>
          <input id="bid-amount" class="form-control" name="bid" type="number" required="true">
        </div>

        <button class="btn btn-primary">PLACE BID</button>
    `;

  const bidInput = bidForm.querySelector('#bid-amount') as HTMLInputElement;
  bidInput.min = String(highestBid + 1);
  bidInput.placeholder = `Minimum ${highestBid + 1} credits`;

  const modal = openModal(bidForm);

  bidForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const bidNumber = Number(bidInput.value);
    if (bidNumber <= highestBid) {
      displayToast('Error!', `You must bid higher than ${highestBid}`, 'error');
      return;
    }

    try {
      await placeBid(listing.id, bidNumber);
      modal.close();
      displayToast('Success!', 'Your bid has been placed!', 'success');
      setTimeout(() => {
        navigateTo(`pages/listing/index.html?id=${listing.id}`);
      }, 2000);
    } catch (error) {
      const errMsg =
        error instanceof Error
          ? error.message
          : 'Failed to place bid, please try again';
      displayToast('Error!', errMsg, 'error');
    }
  });
}

listingMain();

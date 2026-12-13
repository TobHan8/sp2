import '../main.ts';
import { displayToast } from '../components/toast.ts';
import { state } from '../state/manageState.ts';
import {
  deleteListing,
  getListing,
  placeBid,
  updateListing,
} from '../services/listingService.ts';
import { appContainer } from '../constants.ts';
import { countdown } from '../utils/countdown.ts';
import type { Listing, UpdateListing, Media } from '../types/listing.ts';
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
import plusSvg from '../../assets/icons/plus-solid-full.svg?raw';
import imageSvg from '../../assets/icons/image-solid-full.svg?raw';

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
                    <img class="first-img" fetchpriority="high">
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

  if (new Date(listing.endsAt).getTime() < Date.now()) {
    const bidBtn = document.getElementById('bid-btn-1') as HTMLButtonElement;
    bidBtn.hidden = true;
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
    ) as HTMLElement;
    imgContainer.remove();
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
  btnLeft.ariaLabel = 'Previous image';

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
  btnRight.ariaLabel = 'Next image';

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
    thumbnailImg.fetchPriority = 'high';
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
    openEdit(listing);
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

let imageCount = 1;

function openEdit(listing: Listing) {
  imageCount = 1;

  const content = document.createElement('div');
  content.innerHTML = `
    <div class="create-title-container">
        <h2 class="create-title">EDIT LISTING</h2>
        <span class="title-icon">${editSvg}</span>
    </div>
  `;
  content.classList.add('edit-listing-content');

  const form = document.createElement('form');
  form.classList.add('create-listing-form');
  content.appendChild(form);

  form.innerHTML = `
      <div class="create-form-left">
          <div class="label-input">
              <label class="form-label" for="title">Title</label>
              <input id="title" class="form-control" name="title" placeholder="Describe name of item" maxlength="30">
          </div>

          <div class="label-input">
              <label class="form-label" for="desc">Description</label>
              <textarea id="desc" class="form-control bio-input" name="desc" rows="5" placeholder="Describe the item" maxlength="120"></textarea>
          </div>

          <div class="label-input">
              <label class="form-label" for="tag">Category tag (separate with commas ,)</label>
              <input id="tag" class="form-control" name="tag" placeholder="clothing, toy, electronics..." maxlength="150">
          </div>

      </div>

      <div class="create-form-right">

          <div class="add-img-container">
              <div class="label-input">
                  <label class="form-label" for="image-url">Image URL</label>
                  <input id="image-url" class="form-control" name="image-url" type="url" placeholder="http://www.example.com/image.jpeg" maxlength="300">
              </div>

              <div class="label-input">
                  <label class="form-label" for="image-desc">Image description</label>
                  <textarea id="image-desc" class="form-control bio-input" name="image-desc" rows="5" placeholder="Describe the image" maxlength="120"></textarea>
              </div>
          </div>
          
          <div class="add-img-btn-container">
              <button id="add-img-btn" type="button" class="btn btn-primary" aria-label="Add another image"><span class="add-img-icon">${plusSvg}</span><span class="add-img-icon">${imageSvg}</span></button>
          </div>

          <button id="submit-btn" class="btn btn-primary mb-4">CONFIRM</button>
      </div>
  `;

  (form.querySelector('#title') as HTMLInputElement).value = listing.title;
  (form.querySelector('#desc') as HTMLTextAreaElement).value =
    listing.description ?? '';
  (form.querySelector('#tag') as HTMLInputElement).value =
    listing.tags.join(', ');
  (form.querySelector('#image-url') as HTMLInputElement).value =
    listing.media[0]?.url ?? '';
  (form.querySelector('#image-desc') as HTMLTextAreaElement).value =
    listing.media[0]?.alt ?? '';

  const addImgBtn = form.querySelector('#add-img-btn') as HTMLButtonElement;
  addImgBtn.addEventListener('click', () => {
    addImage();
  });

  const modal = openModal(content);

  for (let i = 1; i < listing.media.length; i++) {
    addImage();
    (
      document.getElementById(`image-url-${imageCount}`) as HTMLInputElement
    ).value = listing.media[i].url;

    (
      document.getElementById(`image-desc-${imageCount}`) as HTMLTextAreaElement
    ).value = listing.media[i].alt ?? '';
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const title = formData.get('title') as string;
    const desc = formData.get('desc') as string;
    const tagRaw = formData.get('tag') as string;
    const tags = tagRaw
      .toLowerCase()
      .replaceAll(' ', '')
      .split(',') as string[];

    if (tags.length > 8) {
      displayToast('Error!', 'You can only add up to 8 tags', 'error');
      return;
    }

    const urls = formData.getAll('image-url') as string[];
    const alts = formData.getAll('image-desc') as string[];
    const mediaArray: Media[] = [];

    for (let i = 0; i < urls.length; i++) {
      if (urls[i]) {
        mediaArray.push({ url: urls[i], alt: alts[i] || title });
      }
    }

    const formObject: UpdateListing = {};

    if (title) {
      formObject.title = title;
    }

    if (desc) {
      formObject.description = desc;
    }

    if (tagRaw) {
      formObject.tags = tags;
    }

    if (mediaArray.length > 0) {
      formObject.media = mediaArray;
    }

    openConfirmModal(
      'CONFIRM CHANGES',
      'Are you sure you want to make these changes?',
      async () => {
        try {
          await updateListing(listing.id, formObject);
          modal.close();
          displayToast('Success!', 'Listing updated successfully', 'success');
          setTimeout(() => {
            navigateTo(`pages/listing/index.html?id=${listing.id}`);
          }, 2000);
        } catch (error) {
          displayToast(
            'Error!',
            'Failed to update listing, please try again',
            'error',
          );
          logError(error);
        }
      },
    );
  });
}

function addImage() {
  if (imageCount === 5) {
    displayToast('Sorry!', 'You can only add 5 images', 'error');
    return;
  }

  imageCount++;

  const container = document.querySelector('.add-img-container') as HTMLElement;

  const labelInput1 = document.createElement('div');
  labelInput1.classList.add('label-input');

  const label1 = document.createElement('label');
  label1.classList.add('form-label');
  label1.setAttribute('for', `image-url-${imageCount}`);
  label1.textContent = 'Image URL';
  labelInput1.appendChild(label1);

  const input1 = document.createElement('input');
  input1.classList.add('form-control');
  input1.id = `image-url-${imageCount}`;
  input1.setAttribute('name', 'image-url');
  input1.setAttribute('type', 'url');
  input1.setAttribute('placeholder', 'http://www.example.com/image.jpeg');
  input1.setAttribute('maxlength', '300');
  labelInput1.appendChild(input1);

  const labelInput2 = document.createElement('div');
  labelInput2.classList.add('label-input');

  const label2 = document.createElement('label');
  label2.classList.add('form-label');
  label2.setAttribute('for', `image-desc-${imageCount}`);
  label2.textContent = 'Image description';
  labelInput2.appendChild(label2);

  const input2 = document.createElement('textarea');
  input2.classList.add('form-control', 'bio-input');
  input2.id = `image-desc-${imageCount}`;
  input2.setAttribute('name', 'image-desc');
  input2.setAttribute('rows', '5');
  input2.setAttribute('maxlength', '120');
  input2.setAttribute('placeholder', 'Describe the image');
  labelInput2.appendChild(input2);

  container.append(labelInput1, labelInput2);
}

listingMain();

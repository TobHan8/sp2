import '../main.ts';
import { appContainer } from '../constants.ts';
import { getAllListings } from '../services/listingService.ts';
import type { Listing } from '../types/listing.ts';
import { displayToast } from '../components/toast.ts';
import { logError } from '../utils/logger.ts';
import logoFull256 from '../../assets/images/logo-full-x256.svg';
import howDoesSvg from '../../assets/images/how-does-it-work-desktop.svg';
import howDoesSvgMobile from '../../assets/images/how-does-it-work-mobile.svg';
import creditsIcon from '../../assets/icons/coins-solid-full.svg?raw';
import countdownIcon from '../../assets/icons/hourglass-half-solid-full.svg?raw';
import { countdown } from '../utils/countdown.ts';
import { navigateTo } from '../utils/navigation.ts';
import { initCarousel } from '../components/carousel.ts';
import { searchListings } from '../services/listingService.ts';
import searchSvg from '../../assets/icons/magnifying-glass-solid-full.svg?raw';
import { initSearch } from '../utils/search.ts';
import { categories } from '../components/header.ts';

function indexMain() {
  window.addEventListener('pageshow', () => {
    displayIndex();
    initCarousel();
    initIndex();
  });
}

let currentPage: number;
let currentTag: string | undefined;

async function initIndex() {
  currentPage = 1;

  const params = new URLSearchParams(window.location.search);
  currentTag = params.get('tag') ?? undefined;
  const searchQuery = params.get('q');

  const heading = document.querySelector('.index-title-container h1');
  if (heading && currentTag) {
    heading.textContent = currentTag.toUpperCase();
  }
  if (heading && searchQuery) {
    heading.textContent = `RESULTS FOR ${searchQuery}`;
  }

  const searchInput = document.getElementById(
    'index-search-input',
  ) as HTMLInputElement;

  if (searchQuery) {
    searchInput.value = searchQuery;
  }
  initSearch(searchInput);
  renderIndexCatBtns();

  await fetchListings(currentPage);

  document.getElementById('load-btn')?.addEventListener('click', () => {
    if (!isFetching) {
      currentPage++;
      fetchListings(currentPage);
    }
  });
}

function displayIndex() {
  const app = appContainer as HTMLElement;
  app.classList.add('mx-auto');
  app.innerHTML = `
        <div id="carousel-container" class="carousel-container"></div>
        <div class="index-search-bar-container mx-auto">
          <form class="search-form" role="search">
            <label for="index-search-input" class="visually-hidden">Search listings</label>
            <div class="index-search-bar">
              <span class="search-icon" aria-hidden="true">${searchSvg}</span>
              <input id="index-search-input" class="search-input index-search-input" type="search" name="index-search-input" placeholder="Search for anything...">
            </div>
            <button class="btn btn-primary" type="submit">SEARCH</button>
          </form>
        </div>
        <div id="index-cat-btns" class="index-cat-btns">

        </div>
        <div class="index-title-container mx-auto p-2 mb-4">
            <h1>ALL LISTINGS</h1>
        </div>
        <div id="index-listings-container" class="mx-auto index-listings-container"></div>
        <div class="load-btn-container d-flex justify-content-center align-items-center m-4 mt-5">
            <button id="load-btn" class="btn btn-primary-l">LOAD MORE</button>
        </div>
        <div class="how-does-container mx-auto">
            <img src="${howDoesSvg}" alt="Illustrations of information about auction process" fetchpriority="high">
        </div>
        <div class="how-does-container-mobile mx-auto p-4">
            <img src="${howDoesSvgMobile}" alt="Illustrations of information about auction process" fetchpriority="high">
        </div>
    `;
}

function renderIndexCatBtns(): void {
  const container = document.getElementById('index-cat-btns') as HTMLElement;

  for (let i = 0; i < categories.length; i++) {
    const category = categories[i];

    const btn = document.createElement('button');
    btn.classList.add('index-cat-btn');
    btn.ariaLabel = `View ${category.label} listings`;

    const icon = document.createElement('span');
    icon.ariaHidden = 'true';
    icon.innerHTML = category.icon;
    icon.classList.add('index-cat-icon');

    btn.append(icon);
    container.appendChild(btn);

    btn.addEventListener('click', () => {
      navigateTo(`index.html?tag=${category.tag}`);
    });
  }
}

function renderListings(listing: Listing, container: HTMLElement): void {
  const listingContainer = document.createElement('div');
  listingContainer.classList.add('index-listing-container');
  container.appendChild(listingContainer);

  const top = document.createElement('div');
  top.classList.add('index-listing-container-top');
  listingContainer.appendChild(top);

  const topLeft = document.createElement('a');
  topLeft.classList.add('index-listing-top-left');
  topLeft.href = `${import.meta.env.BASE_URL}pages/listing/index.html?id=${listing.id}`;
  top.appendChild(topLeft);
  topLeft.ariaLabel = `Click for more details on ${listing.title}`;

  const isImage = listing.media[0];
  if (!isImage) {
    const defaultImg = document.createElement('img');
    defaultImg.fetchPriority = 'high';
    defaultImg.src = logoFull256;
    defaultImg.alt = 'Logo placeholder';
    topLeft.appendChild(defaultImg);
  } else {
    const img = document.createElement('img');
    img.fetchPriority = 'high';
    img.src = listing.media[0].url;
    img.alt = listing.media[0].alt || listing.title;
    topLeft.appendChild(img);

    img.addEventListener('error', () => {
      img.src = logoFull256;
      img.alt = 'Logo placeholder';
    });
  }

  const topRight = document.createElement('div');
  topRight.classList.add('index-listing-top-right');
  top.appendChild(topRight);

  const bidContainer = document.createElement('div');
  bidContainer.classList.add('index-bid-container');
  topRight.appendChild(bidContainer);

  const bidIcon = document.createElement('span');
  bidIcon.classList.add('index-listing-bid-icon');
  bidIcon.innerHTML = creditsIcon;
  bidContainer.appendChild(bidIcon);

  let highestBid = 0;
  const bids = listing.bids ?? [];

  for (let i = 0; i < bids.length; i++) {
    const bid = bids[i];
    if (bid.amount > highestBid) {
      highestBid = bid.amount;
    }
  }

  const bidAmount = document.createElement('span');
  bidAmount.classList.add('index-bid-amount');
  bidAmount.textContent = `${highestBid}`;
  bidContainer.appendChild(bidAmount);

  const countContainer = document.createElement('div');
  countContainer.classList.add('index-count-container');
  topRight.appendChild(countContainer);

  const countIcon = document.createElement('span');
  countIcon.classList.add('index-count-icon');
  countIcon.innerHTML = countdownIcon;
  countContainer.appendChild(countIcon);

  const countText = document.createElement('span');
  countContainer.appendChild(countText);

  setInterval(() => {
    countText.innerHTML = countdown(listing.endsAt, 'nosec');
  }, 1000);

  const bottom = document.createElement('div');
  bottom.classList.add('listing-container-bottom');
  listingContainer.appendChild(bottom);

  const title = document.createElement('h2');
  if (listing.title.length > 25) {
    title.textContent = listing.title.slice(0, 25) + '...';
  } else {
    title.textContent = listing.title;
  }
  title.classList.add('index-listing-title');
  bottom.appendChild(title);

  const bidBtn = document.createElement('button');
  bidBtn.ariaLabel = 'Click to bid on this item';
  bidBtn.textContent = 'BID NOW';
  bidBtn.classList.add('btn', 'btn-primary-s');
  bidBtn.style.width = '100%';
  bottom.appendChild(bidBtn);

  bidBtn.addEventListener('click', () => {
    navigateTo(`pages/listing/index.html?id=${listing.id}`);
  });
}

let isFetching: boolean = false;

async function fetchListings(page: number): Promise<void> {
  if (isFetching) {
    return;
  }

  isFetching = true;

  const loadBtn = document.getElementById('load-btn') as HTMLButtonElement;
  loadBtn.textContent = 'LOADING...';
  loadBtn.disabled = true;

  try {
    const searchQuery = new URLSearchParams(window.location.search).get('q');
    const response = searchQuery
      ? await searchListings(searchQuery)
      : await getAllListings(page, 16, currentTag);
    if (!response) {
      displayToast(
        'Error!',
        'Failed to load listings. Please try again.',
        'error',
      );
      return;
    }

    const listings = response.data;
    const meta = response.meta;

    const container = document.getElementById('index-listings-container');

    if (!container) {
      return;
    }

    if (listings.length === 0) {
      const noContainer = document.createElement('div');
      noContainer.classList.add('no-listing-container', 'd-flex');
      container.appendChild(noContainer);

      const msg = document.createElement('p');
      msg.classList.add('no-listings-msg', 'mb-0');
      msg.textContent = 'No listings in this category :(';
      const msg2 = document.createElement('p');
      msg2.classList.add('no-listings-msg', 'mb-0');
      msg2.textContent = 'Click below to see all listings...';
      msg.append(msg2);
      noContainer.append(msg);

      const allBtn = document.createElement('button');
      allBtn.classList.add('btn', 'btn-primary-l');
      allBtn.textContent = 'ALL LISTINGS';
      noContainer.appendChild(allBtn);

      allBtn.addEventListener('click', () => {
        navigateTo('index.html');
      });
    }

    listings.forEach((listing) => renderListings(listing, container));

    if (meta.isLastPage) {
      loadBtn.style.display = 'none';
    } else {
      loadBtn.textContent = 'LOAD MORE';
      loadBtn.disabled = false;
    }
  } catch (error) {
    loadBtn.textContent = 'TRY AGAIN';
    loadBtn.disabled = false;
    displayToast(
      'Error!',
      'Something went wrong when loading listings. Please try again.',
      'error',
    );
    logError(error);
  } finally {
    isFetching = false;
  }
}

indexMain();

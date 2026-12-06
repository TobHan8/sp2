import type { Listing } from '../types/listing.ts';
import logoFull256 from '../../assets/images/logo-full-x256.svg';
import arrowLeftSvg from '../../assets/icons/chevron-left-solid-full.svg?raw';
import arrowRightSvg from '../../assets/icons/chevron-right-solid-full.svg?raw';
import { getCarouselListings } from '../services/listingService.ts';
import { displayToast } from './toast.ts';
import countdownIcon from '../../assets/icons/hourglass-half-solid-full.svg?raw';
import { countdown } from '../utils/countdown.ts';
import { navigateTo } from '../utils/navigation.ts';
import { logError } from '../utils/logger.ts';

export async function initCarousel() {
  displayCarousel();
  await fetchCarouselListings();
}

function displayCarousel() {
  const carouselContainer = document.getElementById('carousel-container');
  if (!carouselContainer) {
    return;
  }
  carouselContainer.classList.add('carousel-container', 'mx-auto', 'm-4');

  const carouselLeftBtn = document.createElement('button');
  carouselLeftBtn.id = 'left-btn';
  carouselLeftBtn.ariaLabel = 'View previous listings about to expire';
  carouselLeftBtn.classList.add('carousel-left-btn');
  carouselContainer.appendChild(carouselLeftBtn);

  const leftArrow = document.createElement('span');
  leftArrow.innerHTML = arrowLeftSvg;
  leftArrow.classList.add('carousel-arrow-icon');
  carouselLeftBtn.appendChild(leftArrow);
  leftArrow.ariaHidden = 'true';

  const listingsContainer = document.createElement('div');
  listingsContainer.id = 'carousel-listings-container';
  listingsContainer.classList.add('carousel-listings-container');
  carouselContainer.appendChild(listingsContainer);

  const carouselRightBtn = document.createElement('button');
  carouselRightBtn.id = 'right-btn';
  carouselRightBtn.ariaLabel = 'View next listings about to expire';
  carouselRightBtn.classList.add('carousel-right-btn');
  carouselContainer.appendChild(carouselRightBtn);

  const rightArrow = document.createElement('span');
  rightArrow.innerHTML = arrowRightSvg;
  rightArrow.classList.add('carousel-arrow-icon');
  carouselRightBtn.appendChild(rightArrow);
  rightArrow.ariaHidden = 'true';

  carouselLeftBtn.addEventListener('click', () => {
    currentIndex--;
    carouselNavigation();
  });

  carouselRightBtn.addEventListener('click', () => {
    currentIndex++;
    carouselNavigation();
  });
}

function renderListings(listing: Listing, container: HTMLElement): void {
  const listingContainer = document.createElement('div');
  listingContainer.classList.add('carousel-listing-container');
  container.appendChild(listingContainer);

  const imageLink = document.createElement('a');
  imageLink.href = `${import.meta.env.BASE_URL}pages/listing/index.html?id=${listing.id}`;
  imageLink.ariaLabel = `More details on ${listing.title}`;
  imageLink.classList.add('carousel-image-container');
  listingContainer.appendChild(imageLink);

  const isImage = listing.media[0];
  if (!isImage) {
    const defaultImg = document.createElement('img');
    defaultImg.fetchPriority = 'high';
    defaultImg.src = logoFull256;
    defaultImg.alt = 'Logo placeholder';
    imageLink.appendChild(defaultImg);
  } else {
    const img = document.createElement('img');
    img.fetchPriority = 'high';
    img.src = listing.media[0].url;
    img.alt = listing.media[0].alt || listing.title;
    imageLink.appendChild(img);

    img.addEventListener('error', () => {
      img.src = logoFull256;
      img.alt = 'Logo placeholder';
    });
  }

  const countContainer = document.createElement('div');
  countContainer.classList.add('carousel-count-container');
  listingContainer.appendChild(countContainer);

  const countIcon = document.createElement('span');
  countIcon.classList.add('carousel-count-icon');
  countIcon.innerHTML = countdownIcon;
  countContainer.appendChild(countIcon);

  const countText = document.createElement('span');
  countText.textContent = listing.endsAt;
  countText.classList.add('carousel-count-text');
  countContainer.appendChild(countText);

  setInterval(() => {
    countText.innerHTML = countdown(listing.endsAt, 'sec');
  }, 1000);

  const bidBtn = document.createElement('btn');
  bidBtn.ariaLabel = 'Bid on this item';
  bidBtn.textContent = 'BID NOW';
  bidBtn.classList.add('btn', 'btn-primary-s');
  bidBtn.style.width = '100%';
  listingContainer.appendChild(bidBtn);

  bidBtn.addEventListener('click', () => {
    navigateTo(
      `${import.meta.env.BASE_URL}pages/listing/index.html?id=${listing.id}`,
    );
  });
}

let currentIndex = 0;
const listingsAtATime = 4;

function carouselNavigation(): void {
  const listings = document.querySelectorAll<HTMLElement>(
    '.carousel-listing-container',
  );
  const lastIndex = Math.max(0, listings.length - listingsAtATime);

  if (currentIndex > lastIndex) {
    currentIndex = 0;
  }
  if (currentIndex < 0) {
    currentIndex = lastIndex;
  }

  listings.forEach((listing, i) => {
    listing.hidden = i < currentIndex || i >= currentIndex + listingsAtATime;
  });
}

async function fetchCarouselListings(): Promise<void> {
  try {
    const response = await getCarouselListings(16);
    if (!response) {
      return;
    }

    const listings = response.data;

    const container = document.getElementById('carousel-listings-container');

    if (!container) {
      return;
    }

    listings.forEach((listing) => renderListings(listing, container));
    carouselNavigation();
  } catch (error) {
    displayToast(
      'Error!',
      'Failed to load carousel. Please refresh the page.',
      'error',
    );
    logError(error);
  }
}

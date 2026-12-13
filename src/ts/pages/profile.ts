import '../main.ts';
import { state, logOut } from '../state/manageState.ts';
import { appContainer } from '../constants.ts';
import {
  getProfile,
  getProfileListings,
  getProfileWins,
  getProfileBids,
} from '../services/profileService.ts';
import { displayToast } from '../components/toast.ts';
import { countdown } from '../utils/countdown.ts';
import { logError } from '../utils/logger.ts';
import { navigateTo } from '../utils/navigation.ts';
import logoFull256 from '../../assets/images/logo-full-x256.svg';
import defaultAvatar from '../../assets/images/default-avatar.svg';
import type { Listing } from '../types/listing.ts';
import type { ProfileBid } from '../types/profile.ts';
import countdownIcon from '../../assets/icons/hourglass-half-solid-full.svg?raw';
import creditsSvg from '../../assets/icons/coins-solid-full.svg?raw';
import listingsSvg from '../../assets/icons/list-solid-full.svg?raw';
import wonSvg from '../../assets/icons/ranking-star-solid-full.svg?raw';
import historySvg from '../../assets/icons/clock-rotate-left-solid-full.svg?raw';
import editSvg from '../../assets/icons/pen-to-square-solid-full.svg?raw';
import logOutSvg from '../../assets/icons/right-from-bracket-solid-full.svg?raw';
import { openModal } from '../../ts/components/modal.ts';
import { updateProfile } from '../services/profileService.ts';
import type { Profile, UpdateProfileBody } from '../types/profile.ts';
import { writeCurrentUser } from '../storage/store.ts';

function profileMain() {
  window.addEventListener('pageshow', () => {
    if (!state.currentUser) {
      displayToast(
        'Attention!',
        'You must be logged in to view profiles. Taking you to login page...',
        'info',
      );
      setTimeout(() => {
        navigateTo('pages/login/index.html');
      }, 2000);
      return;
    }
    const name =
      new URLSearchParams(window.location.search).get('id') ??
      state.currentUser.name;
    displayProfile();
    initProfile(name);
  });
}

let isFetching: boolean = false;
let profileData: Profile | null = null;

async function initProfile(name: string) {
  const targetContainer = document.getElementById(
    'profile-listings-container',
  ) as HTMLElement;

  if (name !== state.currentUser?.name) {
    const profileOwner = document.querySelector(
      '.profile-top-right',
    ) as HTMLElement;
    profileOwner.hidden = true;
  }

  document.getElementById('listings-btn')?.addEventListener('click', () => {
    window.location.hash = 'listings';
    targetContainer.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('bids-btn')?.addEventListener('click', () => {
    window.location.hash = 'bids';
    targetContainer.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('won-btn')?.addEventListener('click', () => {
    window.location.hash = 'won';
    targetContainer.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('history-btn')?.addEventListener('click', () => {
    window.location.hash = 'history';
    targetContainer.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('edit-btn')?.addEventListener('click', () => {
    openEdit(name);
  });

  document
    .getElementById('profile-logout-btn')
    ?.addEventListener('click', () => {
      logOut();
      setTimeout(() => {
        navigateTo('pages/login/index.html');
      }, 2000);
    });

  window.addEventListener('hashchange', () => {
    fetchProfileListings(name);
  });

  await fetchProfile(name);
  await fetchProfileListings(name);
}

function displayProfile() {
  const app = appContainer as HTMLElement;
  app.innerHTML = `
        <div class="container-1000 p-3">
            <div class="profile-top">
                <div class="profile-top-left">
                    <div class="profile-banner">
                        <img class="profile-banner-img" fetchpriority="high">
                        <div class="profile-avatar">
                            <img class="profile-avatar-img" fetchpriority="high">
                        </div>
                    </div>
                    <h1 class="profile-title"></h1>
                </div>
                <div class="profile-top-right">
                    <button id="listings-btn" class="btn btn-primary"><span class="profile-btns-icon" aria-hidden="true">${listingsSvg}</span>YOUR LISTINGS</button>
                    <button id="bids-btn" class="btn btn-primary"><span class="profile-btns-icon" aria-hidden="true">${creditsSvg}</span>ACTIVE BIDS</button>
                    <button id="won-btn" class="btn btn-primary"><span class="profile-btns-icon" aria-hidden="true">${wonSvg}</span>AUCTIONS WON</button>
                    <button id="history-btn" class="btn btn-primary"><span class="profile-btns-icon" aria-hidden="true">${historySvg}</span>BID HISTORY</button>
                    <div class="bot-btns">
                        <button id="edit-btn" class="btn btn-primary"><span class="profile-btns-icon" aria-hidden="true">${editSvg}</span>EDIT PROFILE</button>
                        <button id="profile-logout-btn" class="btn btn-primary"><span class="profile-btns-icon" aria-hidden="true">${logOutSvg}</span>LOG OUT</button>
                    </div>
                    <div class="profile-credits-container">
                        <span class="profile-credits-text">Available credits</span>
                        <div class="profile-credits-amount-container">
                            <span class="profile-credits-icon" aria-hidden="true">${creditsSvg}</span>
                            <span class="profile-credits-amount"></span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="profile-bot">
                <p class="profile-bio"></p>
            </div>
        </div>

        <div class="title-container mx-auto p-2 mb-4 mt-5">
            <h2 class="profile-grid-title"></h2>
        </div>

        <div id="profile-listings-container" class="profile-listings-container mx-auto"></div>
    `;
}

async function fetchProfile(name: string): Promise<void> {
  try {
    const response = await getProfile(name);
    if (!response) {
      displayToast('Error!', 'Failed to load profile', 'error');
      return;
    }

    const profile = response.data;
    profileData = profile;

    const banner = document.querySelector<HTMLImageElement>(
      '.profile-banner-img',
    );
    if (banner) {
      banner.src = profile.banner.url || logoFull256;
      banner.alt = profile.banner.alt || 'Profile banner';
      banner.addEventListener('error', () => {
        banner.src = logoFull256;
      });
    }

    const avatar = document.querySelector<HTMLImageElement>(
      '.profile-avatar-img',
    );
    if (avatar) {
      avatar.src = profile.avatar.url || defaultAvatar;
      avatar.alt = profile.avatar.alt || 'Profile avatar';
      avatar.addEventListener('error', () => {
        avatar.src = defaultAvatar;
      });
    }

    const title = document.querySelector('.profile-title');
    if (title) {
      title.textContent = profile.name;
    }

    const bio = document.querySelector('.profile-bio');
    if (bio) {
      bio.textContent = profile.bio ?? '';
    }

    const credits = document.querySelector('.profile-credits-amount');
    if (credits) {
      credits.textContent = String(profile.credits);
    }
  } catch (error) {
    displayToast('Error!', 'Failed to load profile', 'error');
    logError(error);
  }
}

async function fetchProfileListings(name: string): Promise<void> {
  if (isFetching) {
    return;
  }

  isFetching = true;

  try {
    const hash = window.location.hash.replace('#', '') || 'listings';
    let listings: Listing[] = [];
    let title = '';

    if (hash === 'bids') {
      const response = await getProfileBids(name);
      listings = filterListingTypes(response?.data ?? [], true);
      title = 'ACTIVE BIDS';
    } else if (hash === 'won') {
      const response = await getProfileWins(name);
      listings = response?.data ?? [];
      title = 'AUCTIONS WON';
    } else if (hash === 'history') {
      const response = await getProfileBids(name);
      listings = filterListingTypes(response?.data ?? [], false);
      title = 'BID HISTORY';
    } else {
      const response = await getProfileListings(name);
      listings = response?.data ?? [];
      title = 'YOUR LISTINGS';
    }

    const gridTitle = document.querySelector(
      '.profile-grid-title',
    ) as HTMLElement;
    if (name === state.currentUser?.name) {
      gridTitle.textContent = title;
    } else {
      gridTitle.textContent = 'LISTINGS BY PROFILE';
    }

    const gridContainer = document.querySelector<HTMLElement>(
      '.profile-listings-container',
    );
    if (!gridContainer) {
      return;
    }

    gridContainer.innerHTML = '';

    if (listings.length === 0) {
      const noContainer = document.createElement('div');
      noContainer.classList.add('no-listing-container', 'd-flex');
      gridContainer.appendChild(noContainer);

      const msg = document.createElement('p');
      msg.classList.add('no-listings-msg', 'mb-0');
      msg.textContent = 'Nothing here yet :(';
      noContainer.appendChild(msg);
    }

    listings.forEach((listing) =>
      renderProfileListings(listing, gridContainer),
    );
  } catch (error) {
    displayToast(
      'Error!',
      'Failed to load profile listings. Please try again.',
      'error',
    );
    logError(error);
  } finally {
    isFetching = false;
  }
}

function filterListingTypes(bids: ProfileBid[], active: boolean): Listing[] {
  const listings: Listing[] = [];
  const listingIdsToAdd: string[] = [];

  for (let i = 0; i < bids.length; i++) {
    const bid = bids[i];

    if (bid.listing && !listingIdsToAdd.includes(bid.listing.id)) {
      if (!active || new Date(bid.listing.endsAt) > new Date()) {
        listingIdsToAdd.push(bid.listing.id);
        listings.push(bid.listing);
      }
    }
  }

  return listings;
}

function renderProfileListings(listing: Listing, container: HTMLElement): void {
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
  bidIcon.innerHTML = creditsSvg;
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

  const title = document.createElement('h3');
  if (listing.title.length > 20) {
    title.textContent = listing.title.slice(0, 20) + '...';
  } else {
    title.textContent = listing.title;
  }
  title.classList.add('profile-listing-title');
  bottom.appendChild(title);

  const viewBtn = document.createElement('button');
  viewBtn.ariaLabel = 'View this listing';
  viewBtn.textContent = 'VIEW LISTING';
  viewBtn.classList.add('btn', 'btn-primary-s');
  viewBtn.style.width = '100%';
  bottom.appendChild(viewBtn);

  viewBtn.addEventListener('click', () => {
    navigateTo(`pages/listing/index.html?id=${listing.id}`);
  });
}

function openEdit(name: string): void {
  if (!profileData) {
    return;
  }

  const form = document.createElement('form');
  form.classList.add('edit-profile-form');

  form.innerHTML = `
    <div class="edit-profile-title-container">
      <h2 id="edit-profile-title" class="edit-profile-title">EDIT PROFILE</h2>
      <span class="edit-profile-icon" aria-hidden="true">${editSvg}</span>
    </div>

    <div class="edit-form-right">
      <div class="label-input">
          <label class="form-label" for="bio">Your bio</label>
          <textarea id="bio" class="form-control bio-input" name="bio" rows="5" placeholder="Your new bio..." maxlength="120"></textarea>
      </div>
      <button id="submit-btn" class="btn btn-primary">CONFIRM</button>
    </div>

    <div class="edit-form-left">
      <div class="label-input">
          <label class="form-label" for="avatar-url">Avatar URL</label>
          <input id="avatar-url" class="form-control" name="avatar-url" type="url" placeholder="http://www.example.com/image.jpeg" maxlength="300">
      </div>

      <div class="label-input">
          <label class="form-label" for="avatar-alt">Avatar description</label>
          <input id="avatar-alt" class="form-control" name="avatar-alt" type="text" placeholder="Describe your avatar image" maxlength="120">
      </div>

      <div class="label-input">
          <label class="form-label" for="banner-url">Banner URL</label>
          <input id="banner-url" class="form-control" name="banner-url" type="url" placeholder="http://www.example.com/image.jpeg" maxlength="300">
      </div>

      <div class="label-input">
          <label class="form-label" for="banner-alt">Banner description</label>
          <input id="banner-alt" class="form-control" name="banner-alt" type="text" placeholder="Describe the banner image" maxlength="120">
      </div>
    </div>
      
  `;

  (form.querySelector('#bio') as HTMLTextAreaElement).value =
    profileData.bio ?? '';
  (form.querySelector('#avatar-url') as HTMLInputElement).value =
    profileData.avatar.url ?? '';
  (form.querySelector('#avatar-alt') as HTMLInputElement).value =
    profileData.avatar.alt ?? '';
  (form.querySelector('#banner-url') as HTMLInputElement).value =
    profileData.banner.url ?? '';
  (form.querySelector('#banner-alt') as HTMLInputElement).value =
    profileData.banner.alt ?? '';

  const modal = openModal(form);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(form);

    const bio = formData.get('bio') as string;
    const avatarUrl = formData.get('avatar-url') as string;
    const avatarAlt = formData.get('avatar-alt') as string;
    const bannerUrl = formData.get('banner-url') as string;
    const bannerAlt = formData.get('banner-alt') as string;

    const formObject: UpdateProfileBody = {};

    if (bio) {
      formObject.bio = bio;
    }

    if (avatarUrl) {
      formObject.avatar = { url: avatarUrl, alt: avatarAlt };
    }

    if (bannerUrl) {
      formObject.banner = { url: bannerUrl, alt: bannerAlt };
    }

    try {
      const response = await updateProfile(name, formObject);

      if (response && state.currentUser) {
        state.currentUser.avatar = response.data.avatar;
        state.currentUser.banner = response.data.banner;
        writeCurrentUser(state.currentUser);
      }
      modal.close();
      displayToast('Success!', 'Your profile has been updated.', 'success');
      setTimeout(() => {
        navigateTo('pages/profile/index.html');
      }, 2000);
    } catch (error) {
      displayToast(
        'Error!',
        'Failed to update profile. Please try again',
        'error',
      );
      logError(error);
    }
  });
}

profileMain();

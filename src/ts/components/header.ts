import allSvg from '../../assets/icons/list-solid-full.svg?raw';
import clothingSvg from '../../assets/icons/shirt-solid-full.svg?raw';
import booksSvg from '../../assets/icons/book-solid-full.svg?raw';
import moviesSvg from '../../assets/icons/clapperboard-solid-full.svg?raw';
import musicSvg from '../../assets/icons/compact-disc-solid-full.svg?raw';
import electronicsSvg from '../../assets/icons/charging-station-solid-full.svg?raw';
import gamingSvg from '../../assets/icons/gamepad-solid-full.svg?raw';
import bicyclesSvg from '../../assets/icons/bicycle-solid-full.svg?raw';
import petsSvg from '../../assets/icons/cat-solid-full.svg?raw';
import babySvg from '../../assets/icons/baby-carriage-solid-full.svg?raw';
import faqSvg from '../../assets/icons/circle-question-solid-full.svg?raw';
import logoSvg from '../../assets/images/logo-full-x256.svg?raw';
import arrDownSvg from '../../assets/icons/chevron-down-solid-full.svg?raw';
import arrUpSvg from '../../assets/icons/chevron-up-solid-full.svg?raw';
import searchSvg from '../../assets/icons/magnifying-glass-solid-full.svg?raw';
import barsSvg from '../../assets/icons/bars-solid-full.svg?raw';
import xmarkSvg from '../../assets/icons/xmark-solid-full.svg?raw';
import homeSvg from '../../assets/icons/house-solid-full.svg?raw';
import listingsSvg from '../../assets/icons/list-solid-full.svg?raw';
import loginSvg from '../../assets/icons/right-to-bracket-solid-full.svg?raw';
import regSvg from '../../assets/icons/user-plus-solid-full.svg?raw';
import profileSvg from '../../assets/icons/user-solid-full.svg?raw';
import creditsSvg from '../../assets/icons/coins-solid-full.svg?raw';
import wonSvg from '../../assets/icons/ranking-star-solid-full.svg?raw';
import historySvg from '../../assets/icons/clock-rotate-left-solid-full.svg?raw';
import plusSvg from '../../assets/icons/plus-solid-full.svg?raw';
import logoutSvg from '../../assets/icons/right-from-bracket-solid-full.svg?raw';
import { state, logOut } from '../state/manageState.ts';
import type { Category } from '../types/category';
import { navigateTo } from '../utils/navigation';
import { initSearch } from '../utils/search.ts';
import defaultAvatar from '../../assets/images/default-avatar.svg';

export const categories: Category[] = [
  { label: 'ALL', tag: '', icon: allSvg },
  {
    label: 'CLOTHING',
    tag: 'clothing',
    icon: clothingSvg,
    subcategories: [
      { label: 'Men', tag: 'clothing-men' },
      { label: 'Women', tag: 'clothing-women' },
      { label: 'Kids', tag: 'clothing-kids' },
      { label: 'Accessories', tag: 'clothing-accessories' },
    ],
  },
  {
    label: 'BOOKS',
    tag: 'books',
    icon: booksSvg,
    subcategories: [
      { label: 'Novels', tag: 'books-novels' },
      { label: 'Fiction', tag: 'books-fiction' },
      { label: 'Biographies', tag: 'books-biographies' },
      { label: 'Learning', tag: 'books-learning' },
    ],
  },
  {
    label: 'MOVIES',
    tag: 'movies',
    icon: moviesSvg,
    subcategories: [
      { label: 'Documentaries', tag: 'movies-documentaries' },
      { label: 'Fiction', tag: 'movies-fiction' },
      { label: 'Crime', tag: 'movies-crime' },
      { label: 'Comedy', tag: 'movies-comedy' },
    ],
  },
  {
    label: 'MUSIC',
    tag: 'music',
    icon: musicSvg,
    subcategories: [
      { label: 'CD', tag: 'music-cd' },
      { label: 'LP', tag: 'music-lp' },
      { label: 'Rock', tag: 'music-rock' },
      { label: 'Pop', tag: 'music-pop' },
    ],
  },
  {
    label: 'ELECTRONICS',
    tag: 'electronics',
    icon: electronicsSvg,
    subcategories: [
      { label: 'Phones', tag: 'electronics-phones' },
      { label: 'Chargers', tag: 'electronics-chargers' },
      { label: 'Kitchen', tag: 'electronics-kitchen' },
      { label: 'Tools', tag: 'electronics-tools' },
    ],
  },
  {
    label: 'GAMING',
    tag: 'gaming',
    icon: gamingSvg,
    subcategories: [
      { label: 'Console', tag: 'gaming-console' },
      { label: 'PC', tag: 'gaming-pc' },
      { label: 'Games', tag: 'gaming-games' },
      { label: 'Accessories', tag: 'gaming-accessories' },
    ],
  },
  {
    label: 'BICYCLES',
    tag: 'bicycles',
    icon: bicyclesSvg,
    subcategories: [
      { label: 'Men', tag: 'bicycles-men' },
      { label: 'Women', tag: 'bicycles-women' },
      { label: 'Kids', tag: 'bicycles-kids' },
      { label: 'Electric', tag: 'bicycles-electric' },
    ],
  },
  {
    label: 'PETS',
    tag: 'pets',
    icon: petsSvg,
    subcategories: [
      { label: 'Cats', tag: 'pets-cats' },
      { label: 'Dogs', tag: 'pets-dogs' },
      { label: 'Food', tag: 'pets-food' },
      { label: 'Accessories', tag: 'pets-accessories' },
    ],
  },
  {
    label: 'BABY',
    tag: 'baby',
    icon: babySvg,
    subcategories: [
      { label: 'Strollers', tag: 'baby-strollers' },
      { label: 'Clothes', tag: 'baby-clothes' },
      { label: 'Toys', tag: 'baby-toys' },
      { label: 'Accessories', tag: 'baby-accessories' },
    ],
  },
];

function renderSubCatBtns(container: HTMLElement): void {
  categories.forEach((category) => {
    const btn = document.createElement('button');
    btn.classList.add('btn-sub-cat');
    btn.ariaLabel = `View ${category.label} listings`;

    const icon = document.createElement('span');
    icon.classList.add('sub-cat-icon');
    icon.ariaHidden = 'true';
    icon.innerHTML = category.icon;

    btn.append(icon, category.label);
    container.appendChild(btn);

    btn.addEventListener('click', () => {
      const path = `index.html?tag=${category.tag}`;
      navigateTo(path);
    });
  });

  const faqContainer = document.createElement('div');
  faqContainer.classList.add('sub-faq-container');

  const faqBtn = document.createElement('button');
  faqBtn.classList.add('sub-faq-btn');
  faqBtn.textContent = 'FAQ';

  const faqIcon = document.createElement('span');
  faqIcon.classList.add('sub-faq-icon');
  faqIcon.ariaHidden = 'true';
  faqIcon.innerHTML = faqSvg;
  faqBtn.append(faqIcon);
  faqContainer.appendChild(faqBtn);
  container.appendChild(faqContainer);

  faqBtn.addEventListener('click', () => {
    const path = 'pages/faq/index.html';
    navigateTo(path);
  });
}

function renderCatDropdown(container: HTMLElement): void {
  categories.forEach((category) => {
    if (!category.subcategories) {
      return;
    }

    const group = document.createElement('div');
    group.classList.add('cat-dropdown-group');

    const mainCatBtn = document.createElement('button');
    mainCatBtn.classList.add('main-cat-btn');
    mainCatBtn.textContent = category.label;
    mainCatBtn.addEventListener('click', () => {
      navigateTo(`index.html?tag=${category.tag}`);
    });
    group.appendChild(mainCatBtn);

    const list = document.createElement('ul');
    list.classList.add('cat-dropdown-list');

    category.subcategories.forEach((sub) => {
      const itemFrame = document.createElement('li');
      const subCatBtn = document.createElement('button');
      subCatBtn.classList.add('sub-cat-btn');
      subCatBtn.textContent = sub.label;
      subCatBtn.addEventListener('click', () => {
        navigateTo(`index.html?tag=${sub.tag}`);
      });

      itemFrame.appendChild(subCatBtn);
      list.appendChild(itemFrame);
    });
    group.appendChild(list);
    container.appendChild(group);
  });
}

function renderTopHeader(container: HTMLElement): void {
  const BASE_URL = import.meta.env.BASE_URL;

  let userHTML: string;
  let menuHTML: string;

  if (state.isLoggedIn) {
    userHTML = `
            <div class="header-user">
                <div class="header-user-details">
                    <span class="header-credits">
                        <span class="header-credits-icon" aria-hidden="true">${creditsSvg}</span>
                        <span class="visually-hidden">Credits:</span>
                        <span class="header-credits-amount"></span>
                    </span>
                    <span class="header-username"></span>
                </div>
                <a class="header-profile" href="${BASE_URL}pages/profile/index.html"></a>
            </div>
            <a class="btn btn-primary header-new-listing"  href="${BASE_URL}pages/create-listing/index.html">
                <span class="plus-icon" aria-hidden="true">${plusSvg}</span>
                NEW LISTING
            </a>
        `;

    menuHTML = `
            <li class="list-btn-container-top dropdown-new-listing"><a class="btn btn-primary" href="${BASE_URL}pages/create-listing/index.html">
                <span class="plus-icon" aria-hidden="true">${plusSvg}</span>
                NEW LISTING
            </a></li>
            <li><a href="${BASE_URL}"><span aria-hidden="true">${homeSvg}</span>HOME</a></li>
            <li><a href="${BASE_URL}"><span aria-hidden="true">${listingsSvg}</span>ALL LISTINGS</a></li>
            <li><a href="${BASE_URL}pages/profile/index.html"><span aria-hidden="true">${profileSvg}</span>PROFILE</a></li>
            <li><a href="${BASE_URL}pages/profile/index.html#bids"><span aria-hidden="true">${creditsSvg}</span>ACTIVE BIDS</a></li>
            <li><a href="${BASE_URL}pages/profile/index.html#listings"><span aria-hidden="true">${listingsSvg}</span>MY LISTINGS</a></li>
            <li><a href="${BASE_URL}pages/profile/index.html#won"><span aria-hidden="true">${wonSvg}</span>AUCTIONS WON</a></li>
            <li><a href="${BASE_URL}pages/profile/index.html#history"><span aria-hidden="true">${historySvg}</span>BID HISTORY</a></li>
            <li><a href="${BASE_URL}pages/faq/index.html"><span aria-hidden="true">${faqSvg}</span>FAQ</a></li>
            <li class="list-btn-container"><button id="logout-btn" class="btn btn-primary log-out-btn"><span aria-hidden="true">${logoutSvg}</span>LOG OUT</button></li>
        `;
  } else {
    userHTML = `
            <div class="header-reg-log">
                <a class="btn btn-outline-primary header-reg-btn" href="${BASE_URL}pages/register/index.html">REGISTER</a>
                <a class="btn btn-primary header-log-btn" href="${BASE_URL}pages/login/index.html">LOG IN</a>
            </div>
        `;

    menuHTML = `
            <li><a href="${BASE_URL}"><span aria-hidden="true">${homeSvg}</span>HOME</a></li>
            <li><a href="${BASE_URL}"><span aria-hidden="true">${listingsSvg}</span>ALL LISTINGS</a></li>
            <li><a href="${BASE_URL}pages/login/index.html"><span aria-hidden="true">${loginSvg}</span>LOG IN</a></li>
            <li><a href="${BASE_URL}pages/register/index.html"><span aria-hidden="true">${regSvg}</span>REGISTER</a></li>
            <li><a href="${BASE_URL}pages/faq/index.html"><span aria-hidden="true">${faqSvg}</span>FAQ</a></li>
        `;
  }
  container.innerHTML = `
        <a class="header-logo" href="${BASE_URL}" aria-label="Home">${logoSvg}</a>
        <div class="search-container">
            <button id="select-cat-btn" class="select-cat-btn" aria-expanded="false" aria-controls="cat-dropdown">
                SELECT BY CATEGORY
                <span id="select-cat-icon" class="select-cat-icon" aria-hidden="true">${arrDownSvg}</span>
            </button>
            <div id="cat-dropdown" class="cat-dropdown" hidden></div>
            <form class="search-form" role="search">
                <label for="search-input" class="visually-hidden">Search listings</label>
                <div class="search-bar">
                    <span class="search-icon" aria-hidden="true">${searchSvg}</span>
                    <input id="search-input" class="search-input" type="search" name="header-search-bar" placeholder="Search for anything...">
                </div>
                <button class="btn btn-primary" type="submit">SEARCH</button>
            </form>
        </div>

        ${userHTML}

        <div class="menu-dropdown-container">
            <button class="menu-toggle-btn" aria-expanded="false" aria-controls="header-menu" aria-label="Menu">
                <span class="menu-toggle-icon" aria-hidden="true">${barsSvg}</span>
            </button>
            <nav id="header-menu" class="header-menu" aria-label="Main menu" hidden>
                <ul>
                ${menuHTML}
                </ul>
            </nav>
        </div>
    `;

  const catDropdown = document.getElementById('cat-dropdown');
  if (catDropdown) {
    renderCatDropdown(catDropdown);
  }

  if (state.isLoggedIn && state.currentUser) {
    const profileLink = container.querySelector('.header-profile');
    if (profileLink && state.currentUser) {
      const profileImg = document.createElement('img');
      profileImg.src = state.currentUser.avatar.url;
      if (
        state.currentUser.avatar.url ===
        'https://images.unsplash.com/photo-1579547945413-497e1b99dac0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&h=400&w=400'
      ) {
        profileImg.src = defaultAvatar;
      }
      profileImg.alt = state.currentUser.avatar.alt || 'Profile avatar';
      profileLink.appendChild(profileImg);

      profileImg.addEventListener('error', () => {
        profileImg.src = defaultAvatar;
      });
    }

    const username = container.querySelector('.header-username');
    if (username) {
      username.textContent = state.currentUser.name;
    }

    const creditsContainer = container.querySelector('.header-credits-amount');
    if (creditsContainer) {
      if (state.credits === null) {
        creditsContainer.textContent = '0';
      } else {
        creditsContainer.textContent = String(state.credits);
      }
    }

    const logOutBtn = document.getElementById(
      'logout-btn',
    ) as HTMLButtonElement;
    if (logOutBtn) {
      logOutBtn.addEventListener('click', () => {
        logOut();
        setTimeout(() => {
          navigateTo('pages/login/index.html');
        }, 2000);
      });
    }
  }

  togglers(container, '.menu-toggle-btn', '#header-menu');
  togglers(container, '.select-cat-btn', '#cat-dropdown');

  initSearch(container.querySelector('.search-input') as HTMLInputElement);

  const selectCatBtn = document.getElementById('select-cat-btn');
  const selectCatIcon = document.getElementById('select-cat-icon');

  if (selectCatBtn && selectCatIcon) {
    selectCatBtn.addEventListener('click', () => {
      const isOpen = selectCatBtn.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        selectCatIcon.innerHTML = arrUpSvg;
      } else {
        selectCatIcon.innerHTML = arrDownSvg;
      }
    });
  }

  const menuBtn = container.querySelector('.menu-toggle-btn');
  const menuIcon = container.querySelector('.menu-toggle-icon');

  if (menuBtn && menuIcon) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        menuIcon.innerHTML = xmarkSvg;
      } else {
        menuIcon.innerHTML = barsSvg;
      }
    });
  }
}

function togglers(container: HTMLElement, button: string, menu: string): void {
  const btns = container.querySelector<HTMLButtonElement>(button);
  const menus = container.querySelector<HTMLElement>(menu);
  if (!btns || !menus) {
    return;
  }

  btns.addEventListener('click', () => {
    const isOpen = btns.getAttribute('aria-expanded') === 'true';
    btns.setAttribute('aria-expanded', String(!isOpen));
    menus.hidden = isOpen;
  });
}

export function displayHeader() {
  const header = document.getElementById('header') as HTMLElement;
  const topHeader = document.createElement('div');
  topHeader.classList.add('top-header');
  header.appendChild(topHeader);
  renderTopHeader(topHeader);

  const subheader = document.createElement('div');
  subheader.classList.add('sub-header');
  header.appendChild(subheader);
  renderSubCatBtns(subheader);
}

export function hydrateHeaderCredits(): void {
  const creditsElement = document.querySelector('.header-credits-amount');
  if (creditsElement) {
    creditsElement.textContent = String(state.credits ?? 0);
  }
}

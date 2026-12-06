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
import type { Category } from '../types/category';
import { navigateTo } from '../utils/navigation';

const categories: Category[] = [
  { label: 'ALL', tag: '', icon: allSvg },
  { label: 'CLOTHING', tag: 'clothing', icon: clothingSvg },
  { label: 'BOOKS', tag: 'books', icon: booksSvg },
  { label: 'MOVIES', tag: 'movies', icon: moviesSvg },
  { label: 'MUSIC', tag: 'music', icon: musicSvg },
  { label: 'ELECTRONICS', tag: 'electronics', icon: electronicsSvg },
  { label: 'GAMING', tag: 'gaming', icon: gamingSvg },
  { label: 'BICYCLES', tag: 'bicycles', icon: bicyclesSvg },
  { label: 'PETS', tag: 'pets', icon: petsSvg },
  { label: 'BABY', tag: 'baby', icon: babySvg },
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

function displayHeader() {
  const header = document.getElementById('header') as HTMLElement;
  const topHeader = document.createElement('div');
  topHeader.classList.add('top-header');
  header.appendChild(topHeader);

  const subheader = document.createElement('div');
  subheader.classList.add('sub-header');
  header.appendChild(subheader);
  renderSubCatBtns(subheader);
}

displayHeader();

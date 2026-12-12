import '../main.ts';
import { state } from '../state/manageState.ts';
import { appContainer } from '../constants.ts';
import { displayToast } from '../components/toast.ts';
import { navigateTo } from '../utils/navigation.ts';
import plusSvg from '../../assets/icons/plus-solid-full.svg?raw';
import imageSvg from '../../assets/icons/image-solid-full.svg?raw';
import type { CreateListing, Media } from '../types/listing.ts';
import { createListing } from '../services/listingService.ts';

function createListingMain() {
  window.addEventListener('pageshow', () => {
    if (!state.currentUser) {
      navigateTo('pages/login/index.html');
      return;
    }
    displayCreateListing();
    initCreateListing();
  });
}

let imageCount = 1;

function displayCreateListing() {
  const app = appContainer as HTMLElement;

  app.innerHTML = `
        <div class="container-1000 p-4">
            <div class="create-title-container">
                <h1 class="create-title">CREATE NEW LISTING</h1>
                <span class="title-icon">${plusSvg}</span>
            </div>

            <form id="create-listing-form" class="create-listing-form">

                <div class="create-form-left">
                    <div class="label-input">
                        <label class="form-label" for="title">Title</label>
                        <input id="title" class="form-control" name="title" placeholder="Describe name of item" maxlength="30" required>
                    </div>

                    <div class="label-input">
                        <label class="form-label" for="desc">Description</label>
                        <textarea id="desc" class="form-control bio-input" name="desc" rows="5" placeholder="Describe the item" maxlength="120"></textarea>
                    </div>

                    <div class="create-left-right">
                        <div class="label-input">
                            <label class="form-label" for="date">End date</label>
                            <input id="date" class="form-control" name="date" type="date" required>
                        </div>

                        <div class="label-input">
                            <label class="form-label" for="time">End time</label>
                            <input id="time" class="form-control" name="time" type="time" required>
                        </div>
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
                            <label class="form-label" for="img-desc">Image description</label>
                            <textarea id="img-desc" class="form-control bio-input" name="img-desc" rows="5" placeholder="Describe the image" maxlength="120"></textarea>
                        </div>
                    </div>
                    
                    <div class="add-img-btn-container">
                        <button id="add-img-btn" type="button" class="btn btn-primary" aria-label="Add another image"><span class="add-img-icon">${plusSvg}</span><span class="add-img-icon">${imageSvg}</span></button>
                    </div>

                    <button id="submit-btn" class="btn btn-primary">CONFIRM</button>
                </div>

            </form>
        </div>
    `;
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
  label2.setAttribute('for', `img-desc-${imageCount}`);
  label2.textContent = 'Image description';
  labelInput2.appendChild(label2);

  const input2 = document.createElement('textarea');
  input2.classList.add('form-control', 'bio-input');
  input2.id = `img-desc-${imageCount}`;
  input2.setAttribute('name', 'img-desc');
  input2.setAttribute('rows', '5');
  input2.setAttribute('maxlength', '120');
  input2.setAttribute('placeholder', 'Describe the image');
  labelInput2.appendChild(input2);

  container.append(labelInput1, labelInput2);
}

async function initCreateListing() {
  imageCount = 1;

  const addImgBtn = document.getElementById('add-img-btn');

  addImgBtn?.addEventListener('click', () => {
    addImage();
  });

  const createForm = document.getElementById(
    'create-listing-form',
  ) as HTMLFormElement;

  if (!createForm) {
    return;
  }

  createForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(createForm);

    const endsAt = new Date(`${formData.get('date')}T${formData.get('time')}`);
    const now = new Date();
    const maxDate = new Date();
    maxDate.setDate(now.getDate() + 30);

    if (endsAt <= now || endsAt > maxDate) {
      displayToast('Sorry!', 'End date must be within 30 days', 'error');
      return;
    }

    const endsAtString = endsAt.toISOString();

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

    const formObject: CreateListing = {
      title: title,
      description: desc,
      tags: tags,
      media: mediaArray,
      endsAt: endsAtString,
    };

    try {
      await createListing(formObject);
      displayToast('Success!', 'Listing created successfully!', 'success');
      setTimeout(() => {
        navigateTo(`pages/profile/index.html`);
      }, 2000);
    } catch (error) {
      const errMsg =
        error instanceof Error
          ? error.message
          : 'Failed to create listing, please try again';
      displayToast('Error!', errMsg, 'error');
    }
  });
}

createListingMain();

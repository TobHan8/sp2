import '../main.ts';
import { state } from '../state/manageState.ts';
import { appContainer } from '../constants.ts';
import { displayToast } from '../components/toast.ts';
import { navigateTo } from '../utils/navigation.ts';
import plusSvg from '../../assets/icons/plus-solid-full.svg?raw';
import imageSvg from '../../assets/icons/image-solid-full.svg?raw';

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
        <div class="container-1000 mt-4 p-4 mb-4">
            <div class="create-title-container">
                <h1 class="create-title">CREATE NEW LISTING</h1>
                <span class="title-icon">${plusSvg}</span>
            </div>

            <form id="create-listing-form" class="create-listing-form">

                <div class="create-form-left">
                    <div class="label-input">
                        <label class="form-label" for="title">Title</label>
                        <input id="title" class="form-control" name="title" placeholder="Describe name of item" maxlength="30">
                    </div>

                    <div class="label-input">
                        <label class="form-label" for="desc">Description</label>
                        <textarea id="desc" class="form-control bio-input" name="desc" rows="5" placeholder="Describe the item" maxlength="150"></textarea>
                    </div>

                    <div class="create-left-right">
                        <div class="label-input">
                            <label class="form-label" for="date">End date</label>
                            <input id="date" class="form-control" name="date" type="date">
                        </div>

                        <div class="label-input">
                            <label class="form-label" for="time">End time</label>
                            <input id="time" class="form-control" name="time" type="time">
                        </div>
                    </div>

                    <div class="label-input">
                        <label class="form-label" for="tag">Category tag</label>
                        <input id="tag" class="form-control" name="tag" placeholder="clothing" maxlength="30">
                    </div>

                </div>

                <div class="create-form-right">

                    <div class="add-img-container">
                        <div class="label-input">
                            <label class="form-label" for="image-url">Image URL</label>
                            <input id="image-url" class="form-control" name="image-url" type="url" placeholder="http://www.example.com/image.jpeg">
                        </div>

                        <div class="label-input">
                            <label class="form-label" for="img-desc">Image description</label>
                            <textarea id="img-desc" class="form-control bio-input" name="img-desc" rows="5" placeholder="Describe the image" maxlength="150"></textarea>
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
  input2.setAttribute('maxlength', '150');
  input2.setAttribute('placeholder', 'Describe the image');
  labelInput2.appendChild(input2);

  container.append(labelInput1, labelInput2);
}

function initCreateListing() {
  imageCount = 1;

  const addImgBtn = document.getElementById('add-img-btn');

  addImgBtn?.addEventListener('click', () => {
    addImage();
  });
}

createListingMain();

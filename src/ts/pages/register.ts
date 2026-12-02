import '../main.ts';
import { state, register } from '../state/manageState.ts';
import { appContainer } from '../constants.ts';
import type { RegisterBody } from '../types/auth.ts';
import { navigateTo } from '../utils/navigation.ts';
import { displayToast } from '../components/toast.ts';
import { displayLoading } from '../utils/loadingIndicator.ts';
import registerIcon from '../../assets/icons/user-plus-solid-full.svg?raw';

const app = appContainer as HTMLElement;

function registerMain() {
  window.addEventListener('pageshow', () => {
    displayRegister();
    initRegister();
  });
}

export function displayRegister() {
  if (state.isLoggedIn) {
    app.innerHTML = '';
    displayToast('Attention!', 'You are already logged in!', 'info');
    setTimeout(() => {
      navigateTo('index.html');
    }, 2000);
  } else {
    app.innerHTML = `
      <div class="container-800 d-flex justify-content-center align-items-center flex-column">
        <div class=" title-container d-flex justify-content-center align-items-center flex-column">
            <h1>REGISTER ACCOUNT</h1>
            <span class="title-icon">${registerIcon}</span>
        </div>
            <form id="register-form" name="register-form" class="reg-log-form d-flex flex-column p-0 gap-2">
                <div class="label-input">
                  <label class="form-label" for="name">Username</label>
                  <input id="name" class="form-control" name="name" type="text" placeholder="Select your username" maxlength="20" pattern="[\\w_]+" required="true">
                </div>

                <div class="label-input">
                  <label class="form-label" for="email">Email @stud.noroff.no</label>
                  <input id="email" class="form-control" name="email" type="email" placeholder="example@stud.noroff.no" maxlength="30" pattern="[\\w@.]+" required="true">
                </div>

                <div class="label-input">
                  <label class="form-label" for="password">Password</label>
                  <input id="password" class="form-control" name="password" type="password" placeholder="Choose a password" minlength="8" required="true">
                </div>

                <div class="label-input">
                  <label class="form-label" for="password2">Confirm password</label>
                  <input id="password2" class="form-control" name="password2" type="password" placeholder="Repeat password" minlength="8" required="true">
                </div>
                <button id="submit-btn" class="btn btn-primary">REGISTER</button>

            </form>

            <a href="../login/index.html" class="reg-log-link d-flex justify-content-center text-center p-2">
                <span>Already have an account? <br> Click here to log in</span>
            </a>

      
      </div>
        `;
  }
}

function validateEmail(email: string) {
  if (email.endsWith('@stud.noroff.no')) {
    return true;
  } else {
    displayToast(
      'Error!',
      'Invalid email address! Must end with ' +
        `@stud.noroff.no` +
        ' Please try again.',
      'error',
    );
    return false;
  }
}

function validatePassword(password: string, password2: string) {
  if (password !== password2) {
    displayToast(
      'Error!',
      'Passwords do not match. Please try again.',
      'error',
    );
    return false;
  } else {
    return true;
  }
}

export function initRegister() {
  const registerForm = document.getElementById('register-form');

  if (!(registerForm instanceof HTMLFormElement)) {
    return;
  }

  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(registerForm);

    const formObject: RegisterBody = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    };

    if (
      !validatePassword(
        formData.get('password') as string,
        formData.get('password2') as string,
      ) ||
      !validateEmail(formData.get('email') as string)
    ) {
      return;
    }

    try {
      displayLoading('on');
      await register(formObject);
      displayToast(
        'Success!',
        'Account registered! Taking you to login page...',
        'success',
      );
      setTimeout(() => {
        navigateTo('pages/login/index.html');
      }, 3000);
    } catch (error) {
      const errMsg =
        error instanceof Error
          ? error.message
          : 'Failed to register, please try again';
      displayToast('Error!', errMsg, 'error');
    } finally {
      displayLoading('off');
    }
  });
}

registerMain();

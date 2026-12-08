import '../main.ts';
import type { LoginBody } from '../types/auth.ts';
import { state, logIn } from '../state/manageState.ts';
import { appContainer } from '../constants.ts';
import { navigateTo } from '../utils/navigation.ts';
import { displayToast } from '../components/toast.ts';
import { displayLoading } from '../utils/loadingIndicator.ts';
import loginIcon from '../../assets/icons/right-to-bracket-solid-full.svg?raw';

const app = appContainer as HTMLElement;

function loginMain() {
  window.addEventListener('pageshow', () => {
    displayLogin();
    initLogin();
  });
}

export function displayLogin() {
  if (state.isLoggedIn) {
    app.innerHTML = '';
    displayToast('Attention!', 'You are already logged in!', 'info');
    setTimeout(() => {
      navigateTo('index.html');
    }, 2000);
  } else {
    app.innerHTML = `
      <div class="container-800 d-flex justify-content-center align-items-center flex-column mt-4">

        <div class=" title-container d-flex justify-content-center align-items-center flex-column">
            <h1>LOG IN</h1>
            <span class="title-icon">${loginIcon}</span>
        </div>

          <form id="login-form" name="login-form" class="reg-log-form d-flex flex-column p-0 gap-2">
            <div class="label-input">
              <label class="form-label" for="email">Email @stud.noroff.no</label>
              <input id="email" name="email" type="email" class="form-control" placeholder="example@stud.noroff.no" maxlength="30" pattern="[\\w@.]+" required="true">
            </div>
            <div class="label-input">
              <label class="form-label" for="password">Password</label>
              <input id="password" class="form-control" name="password" type="password" placeholder="Enter your password" minlength="8" required="true">
            </div>
              <button id="submit-btn" class="btn btn-primary">LOG IN</button>

          </form>

          <a id="register-link" href="../register/index.html" class="reg-log-link d-flex justify-content-center text-center p-2">
              <span>Don't have an account? <br> Click here to register</span>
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
      'Invalid email address! Must end with @stud.noroff.no Please try again.',
      'error',
    );
    return false;
  }
}

export function initLogin() {
  const loginForm = document.getElementById('login-form');

  if (!(loginForm instanceof HTMLFormElement)) {
    return;
  }

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(loginForm);
    const formObject: LoginBody = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    };

    if (!validateEmail(formData.get('email') as string)) {
      return;
    }

    try {
      displayLoading('on');
      await logIn(formObject);
      displayToast('Success!', 'You have been logged in', 'success');
      setTimeout(() => {
        navigateTo('index.html');
      }, 2000);
    } catch (error) {
      const errMsg =
        error instanceof Error
          ? error.message
          : 'Failed to log in, please try again';
      displayToast('Error!', errMsg, 'error');
    } finally {
      displayLoading('off');
    }
  });
}

loginMain();

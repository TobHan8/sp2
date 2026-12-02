import '../main.ts';
import type { LoginBody } from '../types/auth.ts';
import { state, logIn } from '../state/manageState.ts';
import { appContainer } from '../constants.ts';
import { navigateTo } from '../utils/navigation.ts';
import { displayToast } from '../components/toast.ts';
import { displayLoading } from '../utils/loadingIndicator.ts';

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

        <div id="title-container" class="d-flex justify-content-center my-5">
            <h1>Log in to your account</h1>
        </div>

        <div id="login-container" class="reg-log-container mx-auto">

            <form id="login-form" name="login-form" class="login-form d-flex flex-column gap-4">

                <label class="fw-bold" for="email">Email (must end with @stud.noroff.no)</label>
                <input id="email" name="email" type="email" class="form-control form-control-lg" placeholder="example@stud.noroff.no" maxlength="30" pattern="[\\w@.]+" required="true">

                <label class="fw-bold" for="password">Password</label>
                <input id="password" class="form-control form-control-lg" name="password" type="password" placeholder="Enter your password" minlength="8" required="true">

                <button id="submit-btn" class="reg-log-btn">LOG IN</button>

            </form>

            <a id="register-link" href="../register/index.html" class="reg-log-link d-flex justify-content-center text-center">
                <span>Don't have an account? Click here to register</span>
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
      'Invalid email address! Must be a valid @stud.noroff.no address. Please try again.',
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

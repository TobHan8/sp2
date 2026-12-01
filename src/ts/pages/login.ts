import '../main.ts';
import type { LoginBody } from '../types/auth.ts';
import { state, logIn } from '../state/manageState.ts';
import { appContainer } from '../constants.ts';

const app = appContainer as HTMLElement;

function loginMain() {
  displayLogin();
  initLogin();
}

export function displayLogin() {
  if (state.isLoggedIn) {
    app.innerHTML = `

        <div id="title-container" class="class="d-flex justify-content-center my-5">
            <h1>You are already logged in!</h1>
        </div>
        `;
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

            <a id="register-link" class="reg-log-link d-flex justify-content-center text-center">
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
    // Console error to bypass linting for now
    console.error(
      'Error!',
      'Invalid email address! Must be a valid @stud.noroff.no address. Please try again.',
      'error',
    );
    return false;
  }
}

export async function initLogin() {
  // Add isLoggedIn check and navigation later

  const registerLink = document.getElementById('register-link');

  if (!(registerLink instanceof HTMLAnchorElement)) {
    return;
  }

  registerLink.addEventListener('click', () => {
    // Add navigation function later
    console.log('/register');
  });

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
    } else {
      const apiReq = await logIn(formObject);

      if (apiReq) {
        console.log('Successfully logged in!');
        // Header display and state rehydration
        // Navigation
      } else {
        return;
      }
    }
  });
}

loginMain();

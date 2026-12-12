import '../main.ts';
import { appContainer } from '../constants.ts';
import howDoesSvg from '../../assets/images/how-does-it-work-desktop.svg';
import howDoesSvgMobile from '../../assets/images/how-does-it-work-mobile.svg';

function displayFaq() {
  const app = appContainer as HTMLElement;

  app.innerHTML = `

        <div class="how-does-container mx-auto">
            <img src="${howDoesSvg}" alt="Illustrations of information about auction process" fetchpriority="high">
        </div>
        <div class="how-does-container-mobile mx-auto p-4">
            <img src="${howDoesSvgMobile}" alt="Illustrations of information about auction process" fetchpriority="high">
        </div>

    `;
}

displayFaq();

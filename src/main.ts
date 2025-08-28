import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)

type Article = {
    title_a: string
    image_cdn: string
    summary: string
    url: string
}

// Define the shape of the response for fetching multiple users
type SlideshowResponse = {
    data: Article[];
    count: number;
}

async function fetchSlideshow(): Promise<SlideshowResponse>  {
    const url = 'https://s.yimg.com/cv/apiv2/default/20200528/test.json';
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


function validateEmail(sample: string): boolean {
    return emailRegex.test(sample);
}

const emails = [
    'rob@rob.com',
    'rob@',
    '@',
    '@google',
    '@google.com',
    'rob@g',
    'rob@g.ie'
]
emails.forEach(email => {
    console.log(`${email} - ${validateEmail(email)}`);
})


const response = await fetchSlideshow();
console.log("SLIDESHOW");
console.log(response.count);

const articles: Article[] = response.data;
for (let i = 0; i < 3; i++) {
    const article: Article = articles[i];
    console.log(article.title_a);
    console.log(article.image_cdn);
    console.log(article.summary);
    console.log(article.url);

}

console.log(navigator)

if (CSS.supports("display", "grid")) {
    console.log("supports-grid");
}
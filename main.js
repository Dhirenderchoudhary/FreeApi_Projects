import './style.css';

// importing all the pages
import { renderHome } from './pages/home.js';
import { renderAuth, initAuth } from './pages/auth.js';
import { renderYoutube, initYoutube } from './pages/youtube.js';
import { renderProducts, initProducts } from './pages/products.js';
import { renderQuotes, initQuotes } from './pages/quotes.js';
import { renderJokes, initJokes } from './pages/jokes.js';
import { renderCats, initCats } from './pages/cats.js';
import { renderMeals, initMeals } from './pages/meals.js';
import { renderUsers, initUsers } from './pages/users.js';

var content = document.getElementById('content');

// mapping pages
var pages = {
  home: { render: renderHome },
  auth: { render: renderAuth, init: initAuth },
  youtube: { render: renderYoutube, init: initYoutube },
  products: { render: renderProducts, init: initProducts },
  quotes: { render: renderQuotes, init: initQuotes },
  jokes: { render: renderJokes, init: initJokes },
  cats: { render: renderCats, init: initCats },
  meals: { render: renderMeals, init: initMeals },
  users: { render: renderUsers, init: initUsers },
};

// simple hash router
function navigate() {
  var hash = location.hash.replace('#', '') || 'home';

  if (!pages[hash]) {
    content.innerHTML = '<h2>404 - Not found</h2>';
    return;
  }

  content.innerHTML = pages[hash].render();
  if (pages[hash].init) pages[hash].init();

  // highlight current link
  var links = document.querySelectorAll('.nav-link');
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute('href') === '#' + hash) {
      links[i].classList.add('active');
    } else {
      links[i].classList.remove('active');
    }
  }
}

window.addEventListener('hashchange', navigate);
navigate();

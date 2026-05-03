export function renderJokes() {
  return `
    <div class="jokes-page">
      <h2>😂 Random Joke</h2>
      <div class="joke-box">
        <div id="joke-loader" class="loader"></div>
        <p id="joke-text" hidden></p>
      </div>
      <button id="joke-btn" class="btn-primary" disabled>Next Joke</button>
    </div>
  `;
}

export async function initJokes() {
  var text = document.getElementById('joke-text');
  var btn = document.getElementById('joke-btn');
  var loader = document.getElementById('joke-loader');

  async function getJoke() {
    text.hidden = true;
    loader.hidden = false;
    btn.disabled = true;
    var res = await fetch('https://api.freeapi.app/api/v1/public/randomjokes/joke/random');
    var joke = (await res.json()).data;
    text.textContent = joke.content;
    text.hidden = false;
    loader.hidden = true;
    btn.disabled = false;
  }

  btn.onclick = getJoke;
  getJoke();
}

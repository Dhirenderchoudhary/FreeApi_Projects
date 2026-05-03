export function renderCats() {
  return `
    <div class="cats-page">
      <h2>🐱 Random Cat</h2>
      <div class="cat-frame">
        <div id="cat-loader" class="loader"></div>
        <img id="cat-img" hidden>
      </div>
      <button id="cat-btn" class="btn-primary" disabled>Show Another Cat</button>
    </div>
  `;
}

export async function initCats() {
  var img = document.getElementById('cat-img');
  var btn = document.getElementById('cat-btn');
  var loader = document.getElementById('cat-loader');

  async function getCat() {
    btn.disabled = true;
    img.hidden = true;
    loader.hidden = false;
    var res = await fetch('https://api.freeapi.app/api/v1/public/cats/cat/random');
    var url = (await res.json()).data.image;
    img.src = url;
    img.onload = function() {
      img.hidden = false;
      loader.hidden = true;
      btn.disabled = false;
    };
  }

  btn.onclick = getCat;
  getCat();
}

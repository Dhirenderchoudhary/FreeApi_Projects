export function renderQuotes() {
  return `
    <h2>Quotes</h2>
    <div id="q-loader" class="loader"></div>
    <div id="q-grid" class="quote-grid" hidden></div>
  `;
}

export async function initQuotes() {
  var res = await fetch('https://api.freeapi.app/api/v1/public/quotes?limit=12');
  var quotes = (await res.json()).data.data;

  var grid = document.getElementById('q-grid');
  var html = '';
  for (var i = 0; i < quotes.length; i++) {
    html += '<div class="quote-card">';
    html += '<div class="q-mark">"</div>';
    html += '<p class="q-text">' + quotes[i].content + '</p>';
    html += '<p class="q-author">— ' + quotes[i].author + '</p>';
    html += '</div>';
  }
  grid.innerHTML = html;
  document.getElementById('q-loader').hidden = true;
  grid.hidden = false;
}

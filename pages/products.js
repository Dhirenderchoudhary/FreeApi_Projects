export function renderProducts() {
  return `
    <h2>Products</h2>
    <div id="prod-loader" class="loader"></div>
    <div id="prod-grid" class="product-grid" hidden></div>
  `;
}

export async function initProducts() {
  var res = await fetch('https://api.freeapi.app/api/v1/public/randomproducts');
  var products = (await res.json()).data.data;

  var grid = document.getElementById('prod-grid');
  var html = '';
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    html += '<div class="product-card">';
    html += '<div class="prod-img"><img src="' + p.thumbnail + '"></div>';
    html += '<div class="prod-info">';
    html += '<div class="prod-brand">' + (p.brand || 'No Brand') + '</div>';
    html += '<div class="prod-title">' + p.title + '</div>';
    html += '<div class="prod-rating">⭐ ' + p.rating + '/5</div>';
    html += '<div class="prod-bottom">';
    html += '<span class="prod-price">$' + p.price + '</span>';
    html += '<button class="btn-small">Add to Cart</button>';
    html += '</div></div></div>';
  }
  grid.innerHTML = html;
  document.getElementById('prod-loader').hidden = true;
  grid.hidden = false;
}

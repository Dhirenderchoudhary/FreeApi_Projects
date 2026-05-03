export function renderUsers() {
  return `
    <h2>User Directory</h2>
    <div id="user-loader" class="loader"></div>
    <div id="user-grid" class="user-grid" hidden></div>
  `;
}

export async function initUsers() {
  var res = await fetch('https://api.freeapi.app/api/v1/public/randomusers');
  var users = (await res.json()).data.data;
  console.log(users);

  var grid = document.getElementById('user-grid');
  var html = '';
  for (var i = 0; i < users.length; i++) {
    var u = users[i];
    html += '<div class="user-card">';
    html += '<img src="' + u.picture.large + '">';
    html += '<h3>' + u.name.first + ' ' + u.name.last + '</h3>';
    html += '<p class="user-email">' + u.email + '</p>';
    html += '<span class="user-loc">' + u.location.city + ', ' + u.location.country + '</span>';
    html += '</div>';
  }
  grid.innerHTML = html;
  document.getElementById('user-loader').hidden = true;
  grid.hidden = false;
}
